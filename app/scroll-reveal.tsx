"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * Jemné objevení vybraných bloků při posouvání (IntersectionObserver, bez knihoven).
 * Animuje se jen opacity a posun o 16 px, jednou, při prvním zobrazení.
 * Bloky, které jsou při načtení už vidět (první obrazovka, HERO), se neanimují.
 * Bez JavaScriptu nebo při „omezeném pohybu“ je vše vidět normálně.
 */

const TARGETS = [
  // Úvodní stránka
  ".section-title-row", ".studio-visual-copy", ".studio-links > a", ".materials-photo",
  ".team-card", ".knowledge-links", ".gift-banner-copy", ".article-grid > a", ".reviews-layout",
  // Vnitřní stránky
  ".studio-anchor h2", ".studio-team-grid > article", ".care-guide-section > h2",
  ".archive figure", ".sub-section > h2", ".sub-visual", ".article-figure", ".article-body > section",
].join(",");

// Uvnitř těchto míst se nic neanimuje (menu, dialogy, rozbalovací obsah, HERO).
const SKIP = "dialog, details, .hero, .mobile-navigation, [data-no-reveal]";
const STEP_MS = 80;
const MAX_STEPS = 3;
const DURATION_MS = 600;

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const pending = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(el =>
      !el.closest(SKIP) && !el.dataset.revealed && el.getBoundingClientRect().top > window.innerHeight * 0.9);
    if (!pending.length) return;

    const timers: number[] = [];
    const finish = (el: HTMLElement) => {
      el.classList.remove("reveal", "reveal-in");
      el.style.removeProperty("--reveal-delay");
      el.dataset.revealed = "1";
    };

    // Malé postupné zpoždění jen mezi sourozenci ve stejné skupině (karty, odkazy), max. 3 kroky.
    for (const el of pending) {
      const group = Array.from(el.parentElement?.children ?? []).filter(s => pending.includes(s as HTMLElement));
      el.style.setProperty("--reveal-delay", `${Math.min(group.indexOf(el), MAX_STEPS) * STEP_MS}ms`);
      el.classList.add("reveal");
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        el.classList.add("reveal-in");
        const delay = Number.parseInt(el.style.getPropertyValue("--reveal-delay")) || 0;
        timers.push(window.setTimeout(() => finish(el), DURATION_MS + delay + 100));
      }
    // Horní okraj je rozšířený: blok, který při rychlém posunu „přeskočí“ obrazovku, se objeví taky.
    }, { rootMargin: "100000px 0px -6% 0px" });
    pending.forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      pending.forEach(finish);
    };
  }, [pathname]);

  return null;
}
