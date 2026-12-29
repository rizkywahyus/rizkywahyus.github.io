import { useEffect, useRef } from "react";

// Depth 0 = far (barely moves), 1 = near (moves the most, longest shadow).
const POINTER_RANGE = 26;
const SCROLL_RANGE = { phone: 70, desktop: 170 };
const EASE_MS = 140;

// Outlines and shadows use currentColor so they flip with the theme, like the rest of the site.
const OBJECTS = [
  {
    name: "code",
    depth: 0.25,
    place: "hidden lg:block w-28 xl:w-40 -top-6 right-[25%] xl:right-[23%]",
    tilt: "rotate-[5deg]",
    float: "7s",
    art: (
      <svg viewBox="0 0 166 122">
        <rect x="8" y="8" width="156" height="112" fill="currentColor" />
        <rect x="2" y="2" width="156" height="112" className="fill-white dark:fill-[#181818]" stroke="currentColor" strokeWidth="4" />
        <rect x="2" y="2" width="156" height="24" fill="currentColor" />
        <path d="M12 10h8v8h-8zM26 10h8v8h-8zM40 10h8v8h-8z" className="fill-primary-container" stroke="#000" strokeWidth="1" />
        <path d="M54 50 34 70l20 20M106 50l20 20-20 20M90 44 70 96" fill="none" stroke="currentColor" strokeWidth="9" />
      </svg>
    ),
  },
  {
    name: "cube",
    depth: 0.4,
    place: "md:hidden xl:block w-20 xl:w-28 left-0 bottom-0 xl:left-auto xl:right-[73%] xl:bottom-[5%]",
    tilt: "-rotate-[4deg]",
    float: "8s",
    art: (
      <svg viewBox="0 0 124 134" strokeLinejoin="round">
        <path d="m68 10 52 30v60l-52 30-52-30V40z" fill="currentColor" />
        <path d="M60 4 8 34l52 30 52-30z" className="fill-primary-container" stroke="#000" strokeWidth="4" />
        <path d="M8 34v60l52 30V64z" fill="#FF9100" stroke="#000" strokeWidth="4" />
        <path d="M112 34v60l-52 30V64z" fill="#FFCA28" stroke="#000" strokeWidth="4" />
        <path d="m8 49 52 30 52-30M8 64l52 30 52-30M8 79l52 30 52-30" fill="none" stroke="#000" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "ble",
    depth: 0.55,
    place: "md:hidden lg:block w-16 lg:w-20 xl:w-24 right-[2%] top-0 lg:top-[38%] lg:right-[42%] xl:top-[45%] xl:right-[66%]",
    tilt: "rotate-[8deg]",
    float: "6s",
    art: (
      <svg viewBox="0 0 108 108">
        <circle cx="58" cy="58" r="46" fill="currentColor" />
        <circle cx="50" cy="50" r="46" fill="#0082FC" stroke="currentColor" strokeWidth="4" />
        <path d="m34 36 32 28-16 14V22l16 14-32 28" fill="none" stroke="#fff" strokeWidth="6" />
      </svg>
    ),
  },
  {
    name: "phone",
    depth: 0.7,
    place: "w-[5.5rem] md:w-28 lg:w-40 xl:w-44 left-[34%] -bottom-10 md:left-auto md:bottom-auto md:top-[14%] md:right-[22%] lg:top-auto lg:right-[24%] lg:-bottom-6",
    tilt: "-rotate-[7deg]",
    float: "9s",
    art: (
      <svg viewBox="0 0 166 310">
        <rect x="14" y="14" width="150" height="294" rx="18" fill="currentColor" />
        <rect x="2" y="2" width="150" height="294" rx="18" className="fill-primary-container" stroke="currentColor" strokeWidth="4" />
        <rect x="13" y="24" width="128" height="250" fill="#fff" stroke="#000" strokeWidth="4" />
        <path d="M62 13h30" stroke="#000" strokeWidth="5" />
        <rect x="15" y="26" width="124" height="46" fill="#02569B" />
        <path d="M26 42h48" stroke="#fff" strokeWidth="7" />
        <path d="M26 57h28" stroke="#61DAFB" strokeWidth="5" />
        <rect x="112" y="40" width="16" height="16" className="fill-primary-container" stroke="#000" strokeWidth="3" />
        <path d="M26 158h102" stroke="#000" strokeWidth="4" />
        <g stroke="#000" strokeWidth="3">
          <rect className="hero-bar" x="30" y="118" width="16" height="40" fill="#00C853" />
          <rect className="hero-bar" x="54" y="96" width="16" height="62" fill="#61DAFB" />
          <rect className="hero-bar" x="78" y="108" width="16" height="50" fill="#FF9100" />
          <rect className="hero-bar" x="102" y="86" width="16" height="72" fill="#0082FC" />
        </g>
        <path d="M28 176h16v16H28zM28 202h16v16H28z" fill="#FFCA28" stroke="#000" strokeWidth="3" />
        <path d="M54 180h70M54 206h52" stroke="#000" strokeWidth="6" />
        <path d="M54 190h40M54 216h30" stroke="#acadad" strokeWidth="4" />
        <rect x="26" y="236" width="102" height="26" fill="#000" />
        <path d="M58 249h38" className="stroke-primary-container" strokeWidth="6" />
        <path d="M60 285h34" stroke="#000" strokeWidth="5" />
      </svg>
    ),
  },
  {
    name: "card",
    depth: 1,
    place: "w-28 md:w-28 lg:w-40 xl:w-48 -right-3 bottom-2 md:bottom-auto md:top-[62%] md:-right-3 lg:top-[52%] lg:-right-4",
    tilt: "rotate-[9deg]",
    float: "6.5s",
    art: (
      <svg viewBox="0 0 196 134">
        <rect x="16" y="16" width="178" height="116" rx="6" fill="currentColor" />
        <rect x="2" y="2" width="178" height="116" rx="6" fill="#00C853" stroke="currentColor" strokeWidth="4" />
        <rect x="18" y="38" width="34" height="26" className="fill-primary-container" stroke="#000" strokeWidth="3" />
        <path d="M18 51h34M35 38v26" stroke="#000" strokeWidth="2" />
        <path d="M136 18q12 12 0 26M148 12q18 18 0 38" fill="none" stroke="#000" strokeWidth="5" />
        <path d="M18 84h26M54 84h26M90 84h26M126 84h26" stroke="#000" strokeWidth="7" />
        <path d="M18 102h56" stroke="#000" strokeWidth="5" />
      </svg>
    ),
  },
];

export default function HeroObjects() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const wide = window.matchMedia("(min-width: 768px)");
    const layers = [...stage.querySelectorAll("[data-depth]")].map((el) => ({
      el,
      depth: Number(el.dataset.depth),
    }));
    const target = { x: 0, y: 0, scroll: 0 };
    const current = { x: 0, y: 0, scroll: 0 };
    let frame = 0;
    let last = 0;
    let visible = false;

    const tick = (time) => {
      const step = 1 - Math.exp(-Math.min(time - last, 50) / EASE_MS);
      last = time;
      let moving = false;
      Object.keys(target).forEach((key) => {
        const gap = target[key] - current[key];
        if (Math.abs(gap) > 0.0005) moving = true;
        current[key] += moving ? gap * step : gap;
      });

      const scrollRange = wide.matches ? SCROLL_RANGE.desktop : SCROLL_RANGE.phone;
      layers.forEach(({ el, depth }) => {
        const x = -current.x * POINTER_RANGE * depth;
        const y = -current.y * POINTER_RANGE * depth + current.scroll * scrollRange * depth;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });
      frame = moving && visible ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const handlePointer = (event) => {
      if (event.pointerType !== "mouse") return;
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
      wake();
    };
    const handleLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    // 0 when the stage is centred in the viewport, negative once it scrolls up.
    const handleScroll = () => {
      const { top, height } = stage.getBoundingClientRect();
      const offset = (top + height / 2) / window.innerHeight - 0.5;
      target.scroll = Math.max(-1, Math.min(1, offset));
      wake();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        stage.dataset.paused = String(!visible);
        if (visible) handleScroll();
      },
      { rootMargin: "120px" }
    );
    observer.observe(stage);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="hero-stage relative h-44 mt-12 md:mt-0 md:absolute md:top-0 md:right-0 md:h-[54%] md:w-[36%] lg:h-full lg:w-[42%] text-black dark:text-white pointer-events-none select-none"
    >
      {OBJECTS.map(({ name, depth, place, tilt, float, art }, idx) => (
        <div key={name} data-depth={depth} className={`absolute will-change-transform ${place}`}>
          <div className="hero-float" style={{ animationDuration: float, animationDelay: `${idx * -1.7}s` }}>
            <div className={`${tilt} [&>svg]:block [&>svg]:w-full [&>svg]:h-auto`}>{art}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
