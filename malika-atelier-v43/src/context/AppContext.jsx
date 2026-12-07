import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DICTIONARIES } from "../i18n";
import { flushSync } from "react-dom";

/**
 * Source unique de vérité pour le thème et la langue.
 *  - Thème : appliqué via `data-theme` sur <html>. Tout le CSS (tokens) et les
 *    canvas (ville, sphère) s'y réfèrent : aucun composant ne gère son propre thème.
 *  - Langue : dictionnaire complet (fr / en) exposé par `useApp().t`.
 */
const AppContext = createContext(null);

const THEME_KEY = "mz-theme";
const LANG_KEY = "mz-lang";

function readStored(key, allowed, fallback) {
  try {
    const v = window.localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );
  const [lang, setLang] = useState(() => readStored(LANG_KEY, ["fr", "en"], "fr"));
  const transitioning = useRef(false);

  // useLayoutEffect : l'attribut est posé avant tout effet enfant (les canvas relisent les tokens CSS).
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#151219" : "#fbf9f6");
    try { window.localStorage.setItem(THEME_KEY, theme); } catch { /* stockage indisponible */ }
  }, [theme]);

  useEffect(() => {
    const dict = DICTIONARIES[lang];
    document.documentElement.lang = lang;
    document.title = dict.meta.title;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", dict.meta.description);
    try { window.localStorage.setItem(LANG_KEY, lang); } catch { /* stockage indisponible */ }
  }, [lang]);

  // Le nouveau thème est capturé en une seule transaction ; pas de cascade de
  // transitions CSS qui casse les mouvements des fenêtres ou des boutons.
  const toggleTheme = useCallback((event) => {
    if (transitioning.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }
    transitioning.current = true;
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    try {
      const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.2,.75,.2,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(() => {});
      transition.finished.finally(() => { transitioning.current = false; });
    } catch {
      transitioning.current = false;
      setTheme(next);
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, isDark: theme === "dark", toggleTheme, lang, setLang, t: DICTIONARIES[lang] }),
    [theme, lang, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp doit être utilisé dans <AppProvider>");
  return ctx;
}
