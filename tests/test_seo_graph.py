import runpy
import unittest
from pathlib import Path

audit = runpy.run_path(str(Path(__file__).resolve().parents[1] / "scripts/audit-built-site.py"))


class GraphTests(unittest.TestCase):
    def test_main_anchors(self):
        page = audit["Document"](
            '<header><a href="/header">A</a></header><main>'
            '<a href="/article">B</a><a href="/hidden" rel="NOFOLLOW">C</a>'
            '<a href="/article">D</a></main><footer><a href="/footer">E</a></footer>')
        self.assertEqual(page.main_links, {"/article"})

    def test_cycles_self_links_and_depth(self):
        service = "/services/contracts"
        graph = {"/": {service}, service: {service}, "/faq/a": {"/faq/b"},
                 "/faq/b": {"/faq/a"}, "/solo": {"/solo"}, "/insights/a": {service}}
        main = {k: set(v) - {k} for k, v in graph.items()}
        main["/"] = set()
        rows = audit["link_metrics"](graph, main, {"/": 0, service: 1, "/insights/a": 4})
        self.assertIn("orphan", rows["/solo"]["review"])
        self.assertNotIn("orphan", rows["/faq/a"]["review"])
        self.assertIn("unreachable", rows["/faq/a"]["review"])
        self.assertIn("review_service_link", rows["/faq/a"]["review"])
        self.assertEqual(rows[service]["main_sources"], ["/insights/a"])
        self.assertEqual(rows[service]["inbound_count"], 2)
        self.assertIn("deeper_than_three_clicks", rows["/insights/a"]["review"])
        self.assertEqual(rows["/insights/a"]["main_services"], [service])
