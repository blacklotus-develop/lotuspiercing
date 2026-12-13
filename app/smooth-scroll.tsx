"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/*
 * Jemné plynulé posouvání kolečkem myši (Lenis) — jen na počítači s myší/touchpadem.
 * Na dotykových zařízeních zůstává nativní posouvání prohlížeče (iPhone, Android, tablety).
 * Při „omezeném pohybu“ v systému se Lenis nespouští vůbec.
 * Odkazy na kotvy na stejné stránce (#team, #minors…) se posunou plynule a respektují scroll-margin pod hlavičkou.
 */

// Prvky, kde má posouvání zůstat nativní: dialogy, okno rezervace Altegio, vložené mapy.
const NATIVE_SCROLL = "dialog, .yWidgetCover, .yWidgetBlock-altegio, iframe, [data-lenis-prevent]";

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: Lenis | null = null;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.12, // mírná setrvačnost: plynulé, ale bez dlouhého dojezdu
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true, // vodorovné pásy (recenze) se posouvají nativně
        stopInertiaOnNavigate: true,
        autoRaf: true,
        prevent: node => Boolean(node.closest?.(NATIVE_SCROLL)),
      });
    };
    const stop = () => { lenis?.destroy(); lenis = null; };
    const sync = () => (reduce.matches || !desktop.matches ? stop() : start());
    sync();
    reduce.addEventListener("change", sync);
    desktop.addEventListener("change", sync);

    // Kotvy na stejné stránce: plynulý posun přes Lenis, adresa s #kotvou zůstává (funguje i Zpět/Vpřed).
    const onClick = (event: MouseEvent) => {
      if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, window.location.href);
      if (!url.hash || url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      if (url.hash !== window.location.hash) window.history.pushState(null, "", url.hash);
      lenis.scrollTo(target, { duration: 1 });
    };
    document.addEventListener("click", onClick);

    // Přímý odkaz s kotvou (např. /care#minors): po načtení stránky skočit na sekci okamžitě,
    // ledaže už mezitím uživatel začal posouvat sám.
    let userMoved = false;
    const markMoved = () => { userMoved = true; };
    const jumpToHash = () => {
      if (userMoved || !window.location.hash) return;
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else target.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const firstJump = window.setTimeout(jumpToHash, 60);
    if (document.readyState !== "complete") window.addEventListener("load", jumpToHash, { once: true });
    for (const type of ["wheel", "touchstart", "keydown"]) window.addEventListener(type, markMoved, { once: true, passive: true });

    return () => {
      window.clearTimeout(firstJump);
      window.removeEventListener("load", jumpToHash);
      for (const type of ["wheel", "touchstart", "keydown"]) window.removeEventListener(type, markMoved);
      document.removeEventListener("click", onClick);
      reduce.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
      stop();
    };
  }, []);
  return null;
}
