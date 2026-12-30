import { useEffect, useState } from "react";

/** A round glass button that brings the reader back to the top once the hero is gone. */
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
      className={`group fixed right-4 bottom-4 z-20 size-11 rounded-full border border-white/80 bg-linear-to-br from-white/75 to-sky/55 text-ink shadow-lg inset-shadow-sm shadow-ink/25 inset-shadow-white/80 backdrop-blur-md backdrop-saturate-150 transition-all duration-300 sm:right-7 sm:bottom-7 sm:size-12 ${shown ? "" : "invisible translate-y-6 opacity-0"}`}
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="size-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M13 27 24 15l11 12"
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
        <path d="M14 34.5q2.5-2.5 5 0t5 0 5 0 5 0" strokeWidth="2.5" />
      </svg>
    </button>
  );
}
