import { useEffect, useState } from "react";

/**
 * A round button that brings the reader back to the top once the hero is gone.
 * It sits a little high because Netlify puts its own badge in the corner below.
 */
export function ToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([hero]) => setShown(!hero!.isIntersecting));
    observer.observe(document.querySelector("header")!);
    return () => observer.disconnect();
  }, []);

  const goUp = () => {
    history.replaceState(null, "", location.pathname);
    window.scrollTo({ top: 0 });
    // Keyboard readers should continue from the top too, not from down here.
    document.querySelector("h1")!.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={goUp}
      aria-label="Go to top"
      title="Go to top"
      className={`group fixed right-4 bottom-18 z-20 size-14 overflow-hidden rounded-full bg-sky shadow-lg ring-3 shadow-ink/25 ring-white transition-all duration-300 sm:right-7 sm:size-16 ${shown ? "" : "invisible translate-y-6 opacity-0"}`}
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-full">
        <g className="transition-transform duration-300 group-hover:-translate-y-1.5">
          <path d="M-4 72V54L32 20l36 34v18z" fill="var(--color-hill)" />
          <path
            d="M20 32.5 32 20l12 12.5"
            fill="none"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path d="M-2 53q8.5-5 17 0t17 0 17 0 17 0v14H-2z" fill="var(--color-sea)" />
      </svg>
    </button>
  );
}
