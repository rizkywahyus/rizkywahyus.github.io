import { useState, useEffect } from "react";
import { glide } from "../glide";

function glideToTop() {
  const startY = window.scrollY;
  glide(Math.min(700 + startY * 0.2, 1900), (progress) => {
    window.scrollTo({ top: startY * (1 - progress), behavior: "instant" });
  });
}

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show button when user has scrolled past half the page
      const scrolled = window.scrollY;
      const halfPage = document.body.scrollHeight / 2;
      setVisible(scrolled > halfPage);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={glideToTop}
      aria-label="Scroll to top"
      className={`
        press brutalist-border fixed bottom-8 right-8 z-50
        bg-primary-container text-black
        size-12 flex items-center justify-center
        ${visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
        }
      `}
      style={{ transition: "opacity 0.35s ease, transform 0.35s ease, translate 0.15s ease, box-shadow 0.15s ease" }}
    >
      <span className="material-symbols-outlined text-2xl" aria-hidden="true">
        arrow_upward
      </span>
    </button>
  );
}
