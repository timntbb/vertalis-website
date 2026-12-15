"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { useEffect, useId, useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import Layers from "./Layers";
import styles from "@/app/home.module.css";

export type HomePractice = {
  slug: string;
  title: string;
  description: string;
  examples: string[];
};

const practiceChangeEvent = "vertalis:practice-change";
const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const serverPractice = () => null;

function subscribeToPractice(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(practiceChangeEvent, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(practiceChangeEvent, callback);
  };
}

function currentPractice() {
  return new URLSearchParams(window.location.search).get("practice");
}

function selectPractice(slug: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("practice", slug);
  url.hash = "services";
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(practiceChangeEvent));
}

function PracticeDetail({ practice, index, showArtwork }: { practice: HomePractice; index: number; showArtwork: boolean }) {
  return (
    <div className={styles.detail}>
      {showArtwork && <Layers active={index} />}
      <div className={styles.detailCopy}>
        <h3>{practice.title}</h3>
        <p>{practice.description}</p>
        <ul>
          {practice.examples.map((example) => <li key={example}>{example}</li>)}
        </ul>
        <Link href={`/services/${practice.slug}`} className={`${styles.book} ${styles.practiceButton}`} aria-label={`Explore practice: ${practice.title}`}>
          Explore practice <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function PracticeExplorer({ practices }: { practices: HomePractice[] }) {
  const instance = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const summaries = useRef<Array<HTMLElement | null>>([]);
  const desktopExplorer = useRef<HTMLDivElement>(null);
  const mobileExplorer = useRef<HTMLDivElement>(null);
  const enhanced = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const selectedSlug = useSyncExternalStore(subscribeToPractice, currentPractice, serverPractice);
  const selectedIndex = Math.max(0, practices.findIndex((practice) => practice.slug === selectedSlug));

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 801px)");
    const preserveFocus = (event: MediaQueryListEvent) => {
      const focused = document.activeElement;
      if (event.matches) {
        if (mobileExplorer.current?.contains(focused)) {
          tabs.current[selectedIndex]?.focus({ preventScroll: true });
        }
      } else if (desktopExplorer.current?.contains(focused)) {
        summaries.current[selectedIndex]?.focus({ preventScroll: true });
      }
    };
    breakpoint.addEventListener("change", preserveFocus);
    return () => breakpoint.removeEventListener("change", preserveFocus);
  }, [selectedIndex]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown") next = (index + 1) % practices.length;
    else if (event.key === "ArrowUp") next = (index - 1 + practices.length) % practices.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = practices.length - 1;
    else return;

    event.preventDefault();
    selectPractice(practices[next].slug);
    tabs.current[next]?.focus();
  }

  return (
    <div data-reveal className={styles.practiceExplorer} data-enhanced={enhanced}>
      <div data-markdown="omit" ref={desktopExplorer} className={styles.desktopExplorer}>
        <div className={styles.tabList} role="tablist" aria-label="Practice areas" aria-orientation="vertical">
          {practices.map((practice, index) => (
            <button
              key={practice.slug}
              ref={(element) => { tabs.current[index] = element; }}
              id={`${instance}-tab-${practice.slug}`}
              type="button"
              role="tab"
              aria-selected={selectedIndex === index}
              aria-controls={`${instance}-panel-${practice.slug}`}
              tabIndex={selectedIndex === index ? 0 : -1}
              className={styles.practiceTab}
              onClick={() => selectPractice(practice.slug)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className={styles.practiceNumber} aria-hidden="true">0{index + 1}</span>
              <span>{practice.title}</span>
              <ArrowRight aria-hidden="true" />
            </button>
          ))}
        </div>
        {practices.map((practice, index) => (
          <div
            key={practice.slug}
            id={`${instance}-panel-${practice.slug}`}
            role="tabpanel"
            aria-labelledby={`${instance}-tab-${practice.slug}`}
            tabIndex={0}
            hidden={selectedIndex !== index}
            className={styles.tabPanel}
          >
            <PracticeDetail practice={practice} index={index} showArtwork={selectedIndex === index} />
          </div>
        ))}
      </div>

      {/* Native disclosures keep every practice usable before hydration and without JavaScript. */}
      <div ref={mobileExplorer} className={styles.mobileExplorer}>
        {practices.map((practice, index) => {
          const expanded = selectedSlug !== "" && selectedIndex === index;
          return (
            <details key={practice.slug} className={styles.disclosure} open={expanded}>
              <summary data-markdown="omit"
                ref={(element) => { summaries.current[index] = element; }}
                className={styles.practiceSummary}
                onClick={(event) => {
                  if (!enhanced) return;
                  event.preventDefault();
                  selectPractice(expanded ? "" : practice.slug);
                }}
              >
                <span className={styles.practiceNumber} aria-hidden="true">0{index + 1}</span>
                <span>{practice.title}</span>
                <Plus aria-hidden="true" />
              </summary>
              <PracticeDetail practice={practice} index={index} showArtwork={expanded} />
            </details>
          );
        })}
      </div>
    </div>
  );
}
