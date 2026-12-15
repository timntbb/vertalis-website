"""Offline regression fixtures for ordinary Next and native Vercel builds."""
import contextlib
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch


SCRIPT = Path(__file__).resolve().parents[1] / "scripts/generate-ai-content.py"
SPEC = importlib.util.spec_from_file_location("generate_ai_content", SCRIPT)
GEN = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = GEN
SPEC.loader.exec_module(GEN)

ROUTES = ["/", "/services", "/insights/example"]
MANAGED = ["index.md", "services.md", "insights/example.md", "llms.txt", "llms-full.txt", "indexnow-manifest.json"]


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(value, encoding="utf-8")


def html(route):
    return (f'<html><head><link rel="canonical" href="{GEN.SITE}{route}"></head>'
            f'<body><nav>Navigation to omit</nav><main><h1>Page {route}</h1>'
            '<p>Published business guidance with enough content for the existing validation.</p>'
            '<a href="/services">Legal services</a></main></body></html>')


def fixture(root, adapter=False):
    sitemap = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(
        f'<url><loc>{GEN.SITE}{route}</loc></url>' for route in ROUTES) + '</urlset>'
    if not adapter:
        build = root / ".next/server/app"
        write(build / "sitemap.xml.body", sitemap)
        for route in ROUTES:
            relative = "index" if route == "/" else route.lstrip("/")
            write(build / f"{relative}.html", html(route))
        return

    output = root / ".next/output"
    write(output / "config.json", json.dumps({"version": 3, "routes": [{"handle": "filesystem"}]}))
    write(output / "static/sitemap.xml", sitemap)
    write(output / "static/robots.txt", "User-agent: *\nDisallow: /\n")
    # Static HTML and nested prerenders both appear in the native adapter layout.
    write(output / "static/services.html", html("/services"))
    for route in ["/", "/insights/example"]:
        relative = "index" if route == "/" else route.lstrip("/")
        config = output / "functions" / f"{relative}.prerender-config.json"
        # Read the actual fallback property, rather than guessing its filename.
        fallback = "root.prerender-fallback.html" if route == "/" else "published-response.html"
        write(config, json.dumps({"fallback": fallback, "initialStatus": 200}))
        write(config.parent / fallback, html(route))


def generate(root):
    with patch.object(GEN, "ROOT", root), patch.object(GEN, "BUILD", root / ".next/server/app"), \
         patch.object(GEN, "PUBLIC", root / "public"), contextlib.redirect_stdout(io.StringIO()):
        GEN.generate()


class PublishedCopyTest(unittest.TestCase):
    def export(self, fragment):
        page = html("/").replace("</main>", fragment + "</main>")
        return GEN.parse_page(page, GEN.SITE + "/")[1]

    def test_visible_answers_survive_control_and_duplicate_removal(self):
        copy = self.export(
            '<div data-markdown="omit">Repeated presentation</div>'
            '<details><summary data-markdown="heading">Who can sign?</summary>'
            '<p>Read the agreement.</p><a data-markdown="omit" href="/consultation">Contact us</a></details>'
            '<blockquote>Opening.<details><summary data-markdown="omit">Show less</summary>Closing.</details></blockquote>')
        self.assertIn("### Who can sign?\n\nRead the agreement.", copy)
        self.assertIn("> Opening.", copy)
        self.assertIn("> Closing.", copy)
        self.assertNotRegex(copy, "Show less|Repeated presentation|Contact us")

    def test_article_card_keeps_title_and_separates_dates(self):
        copy = self.export(
            '<a href="/insights/example"><h3>An article</h3><p>Summary.</p>'
            '<time>June 2026</time><span aria-hidden="true">·</span><span>6 min read</span></a>')
        self.assertIn(f"[An article]({GEN.SITE}/insights/example)", copy)
        self.assertIn("June 2026 · 6 min read", copy)
        self.assertNotIn("20266", copy)

    def test_public_links_and_private_controls(self):
        copy = self.export(
            '<p><a href="/glossary">Glossary</a><a href="/insights">Insights</a></p>'
            '<form><label>Secret</label><input value="Secret"></form>'
            '<a href="javascript:void(0)">Unsafe destination</a>')
        self.assertIn(f"[Glossary]({GEN.SITE}/glossary)\n\n[Insights]({GEN.SITE}/insights)", copy)
        self.assertNotRegex(copy, "Secret|javascript:")


class GeneratorLayoutsTest(unittest.TestCase):
    def test_local_and_adapter_outputs_and_fingerprints_are_identical(self):
        with tempfile.TemporaryDirectory() as directory:
            local, hosted = Path(directory) / "local", Path(directory) / "hosted"
            fixture(local)
            fixture(hosted, adapter=True)
            config = hosted / ".next/output/config.json"
            original_config = config.read_bytes()
            generate(local)
            generate(hosted)
            for name in MANAGED:
                expected = (local / "public" / name).read_bytes()
                self.assertEqual((hosted / "public" / name).read_bytes(), expected)
                self.assertEqual((hosted / ".next/output/static" / name).read_bytes(), expected)
            manifest = json.loads((hosted / "public/indexnow-manifest.json").read_text())
            self.assertEqual(set(manifest["pages"]), {GEN.SITE + route for route in ROUTES})
            for route in ROUTES:
                _, content = GEN.parse_page(html(route), GEN.SITE + route)
                self.assertEqual(manifest["pages"][GEN.SITE + route], hashlib.sha256(content.encode()).hexdigest())
            self.assertEqual(config.read_bytes(), original_config)
            self.assertEqual((hosted / ".next/output/static/robots.txt").read_text(), "User-agent: *\nDisallow: /\n")
            self.assertFalse((hosted / ".next/output/static/functions").exists())
            self.assertFalse((local / ".next/output").exists())

    def test_root_static_html_uses_index_filename(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            fixture(root, adapter=True)
            (root / ".next/output/functions/index.prerender-config.json").unlink()
            write(root / ".next/output/static/index.html", html("/"))
            generate(root)
            self.assertIn(f"Canonical source: {GEN.SITE}/", (root / "public/index.md").read_text())

    def test_stale_managed_files_are_cleaned_and_authored_assets_preserved(self):
        for adapter in [False, True]:
            with self.subTest(adapter=adapter), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                fixture(root, adapter)
                destinations = [root / "public"]
                if adapter:
                    destinations.append(root / ".next/output/static")
                for destination in destinations:
                    write(destination / "insights/retired.md", GEN.MARKER + "\n# Retired\n")
                    write(destination / "index.md", GEN.MARKER + "\n# Stale cached output\n")
                    write(destination / "manual.md", "# Authored notes\n")
                    write(destination / "asset.svg", "<svg>Existing asset</svg>")
                write(root / "public/unrelated.txt", "Do not mirror extra files")
                generate(root)
                for destination in destinations:
                    self.assertFalse((destination / "insights/retired.md").exists())
                    self.assertNotIn("Stale cached output", (destination / "index.md").read_text())
                    self.assertEqual((destination / "manual.md").read_text(), "# Authored notes\n")
                    self.assertEqual((destination / "asset.svg").read_text(), "<svg>Existing asset</svg>")
                if adapter:
                    self.assertFalse((root / ".next/output/static/unrelated.txt").exists())

    def test_manually_authored_generated_destinations_are_not_overwritten(self):
        for folder in ["public", ".next/output/static"]:
            for name in ["index.md", "llms.txt"]:
                with self.subTest(folder=folder, name=name), tempfile.TemporaryDirectory() as directory:
                    root = Path(directory)
                    fixture(root, adapter=True)
                    authored = root / folder / name
                    write(authored, "Handwritten content\n")
                    with self.assertRaisesRegex(ValueError, "manually maintained"):
                        generate(root)
                    self.assertEqual(authored.read_text(), "Handwritten content\n")

    def test_missing_sources_fail_without_falling_back_to_stale_local_files(self):
        cases = [
            (False, ".next/server/app/index.html"),
            (False, ".next/server/app/sitemap.xml.body"),
            (True, ".next/output/static/sitemap.xml"),
            (True, ".next/output/functions/root.prerender-fallback.html"),
            (True, ".next/output/functions/insights/example.prerender-config.json"),
        ]
        for adapter, missing in cases:
            with self.subTest(missing=missing), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                fixture(root)
                if adapter:
                    fixture(root, adapter=True)
                (root / missing).unlink()
                with self.assertRaises(FileNotFoundError):
                    generate(root)
                self.assertFalse((root / "public/index.md").exists())

    def test_adapter_fallback_must_reference_html_within_functions(self):
        for fallback in [None, "example.rsc", "../../../outside.html"]:
            with self.subTest(fallback=fallback), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                fixture(root, adapter=True)
                write(root / ".next/output/functions/index.prerender-config.json", json.dumps({"fallback": fallback}))
                with self.assertRaises(ValueError):
                    generate(root)
                self.assertFalse((root / "public/index.md").exists())

    def test_canonical_validation_still_rejects_wrong_adapter_content(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            fixture(root, adapter=True)
            write(root / ".next/output/static/services.html", html("/insights/example"))
            with self.assertRaisesRegex(ValueError, "Canonical mismatch"):
                generate(root)
            self.assertFalse((root / "public/index.md").exists())


if __name__ == "__main__":
    unittest.main()
