import { useRef, useState } from "react";
import { INTERNAL_PROJECTS, TECH_STACK } from "../constants/data";

// Black outlines like the hero objects; line-only marks use currentColor to follow the tile's text color.
// The tech-* classes animate only on hover, focus, or while selected (see index.css).
const ICONS = {
  flutter: (
    <>
      <path className="tech-slide" d="M38 5 8 35l9 9L56 5z" fill="#61DAFB" />
      <path className="tech-slide [animation-delay:-0.2s]" d="M38 30 21 46l17 14h18L39 46l17-16z" fill="#fff" />
    </>
  ),
  react: (
    <>
      <g className="tech-spin" fill="none">
        <ellipse cx="32" cy="32" rx="28" ry="11" />
        <ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)" />
      </g>
      <circle cx="32" cy="32" r="4" fill="currentColor" />
    </>
  ),
  node: (
    <>
      <path className="tech-turn" d="M32 4 56 18v28L32 60 8 46V18z" fill="#fff" />
      <text x="32" y="40" textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor" stroke="none" className="font-headline">
        JS
      </text>
    </>
  ),
  spring: (
    <g className="tech-sway">
      <path d="M12 50C6 24 26 8 57 7c3 32-14 50-37 46" fill="#fff" />
      <path d="M7 59c9-18 20-28 34-35" fill="none" />
    </g>
  ),
  dotnet: (
    <>
      <path d="M3 10h58v44H3z" fill="#fff" />
      <path d="M3 21h58" />
      <text x="8" y="45" fontSize="20" fontWeight="700" fill="#000" stroke="none" className="font-headline">
        C#
      </text>
      <path className="tech-blink" d="M38 45h14" stroke="#512BD4" strokeWidth="5" />
    </>
  ),
  cloud: (
    <>
      <path className="tech-slide" d="M17 48a12 12 0 0 1-1-24 17 17 0 0 1 32-3 14 14 0 0 1-1 27z" fill="#fff" />
      <path className="fill-primary-container tech-flicker" d="M31 24c10 9 11 17 7 23-3 5-12 5-15 0-3-6 6-10 8-23z" />
    </>
  ),
  ble: (
    <>
      <path d="m20 21 23 22-12 11V10l12 11-23 22" fill="none" stroke="currentColor" strokeWidth="5" />
      <path className="tech-blink" stroke="currentColor" d="M52 21q8 11 0 22" fill="none" />
      <path className="tech-blink [animation-delay:-0.4s]" stroke="currentColor" d="M11 21q-8 11 0 22" fill="none" />
    </>
  ),
  payment: (
    <>
      <g className="tech-swipe">
        <path d="M4 14h44v30H4z" className="fill-primary-container" />
        <path d="M4 24h44" strokeWidth="7" />
        <path d="M11 36h12" />
      </g>
      <path d="M58 6v52" strokeWidth="7" />
    </>
  ),
  database: (
    <>
      <path className="tech-hop [animation-delay:-0.4s]" d="M8 46v8c0 9 48 9 48 0v-8c0 8-48 8-48 0z" fill="#fff" />
      <path className="tech-hop [animation-delay:-0.2s]" d="M8 30v8c0 9 48 9 48 0v-8c0 8-48 8-48 0z" fill="#61DAFB" />
      <g className="tech-hop">
        <path d="M8 12v10c0 9 48 9 48 0V12z" fill="#fff" />
        <ellipse cx="32" cy="12" rx="24" ry="7" fill="#61DAFB" />
      </g>
    </>
  ),
  docker: (
    <>
      <path className="fill-primary-container tech-hop [animation-delay:-0.4s]" d="M9 25h12v12H9z" />
      <path className="tech-hop [animation-delay:-0.2s]" d="M21 25h12v12H21zM21 13h12v12H21z" fill="#fff" />
      <path className="tech-hop" d="M33 25h12v12H33zM33 13h12v12H33z" fill="#61DAFB" />
      <path d="M3 37h58c-2 14-12 22-29 22C15 59 5 51 3 37z" fill="#fff" />
    </>
  ),
};

const projectsFor = (tech) =>
  INTERNAL_PROJECTS.map((project, index) => ({ ...project, index })).filter((project) =>
    project.tech.some((tag) => tech.tags.includes(tag))
  );

export default function TechStack() {
  const [selectedId, setSelectedId] = useState(TECH_STACK[0].id);
  const panelRef = useRef(null);
  const selected = TECH_STACK.find((tech) => tech.id === selectedId);
  const projects = projectsFor(selected);

  const handleSelect = (id) => {
    setSelectedId(id);
    // On phones the panel can sit below the fold: bring its top into view
    const hiddenBy = panelRef.current.getBoundingClientRect().top - (window.innerHeight - 240);
    if (hiddenBy > 0) window.scrollBy({ top: hiddenBy });
  };

  return (
    <section id="tech-stack" className="py-20">
      {/* Section Header */}
      <div className="flex items-center gap-6 mb-6">
        <h2 className="font-headline font-bold text-[clamp(2.25rem,11.25vw,3rem)] leading-none md:text-7xl uppercase tracking-tighter bg-black dark:bg-[#ffffff] text-white dark:text-black px-4 py-2 transition-colors">
          Tech_Stack
        </h2>
        <div className="h-1 bg-black dark:bg-[#ffffff] grow transition-colors" aria-hidden="true" />
      </div>
      <p className="font-body text-lg md:text-xl text-on-surface-variant dark:text-gray-400 mb-10">
        Pick a technology to see what I built with it.
      </p>

      {/* Technology tiles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
        {TECH_STACK.map((tech) => {
          const isSelected = tech.id === selectedId;
          return (
            <button
              key={tech.id}
              type="button"
              aria-pressed={isSelected}
              aria-controls="tech-panel"
              onClick={() => handleSelect(tech.id)}
              className={`tech-tile press [--press:6px] ${tech.colorClass} brutalist-border min-w-0 p-2 min-[360px]:p-3 md:p-4 lg:p-5 flex md:flex-col items-center md:items-start gap-2 min-[360px]:gap-3 md:gap-6 text-left`}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-9 h-9 md:w-12 md:h-12 lg:w-16 lg:h-16 shrink-0 overflow-visible"
                stroke="#000"
                strokeWidth="4"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[tech.id]}
              </svg>
              <span className="font-headline font-black uppercase leading-[1.15] text-[clamp(0.8125rem,3.7vw,1.25rem)] md:text-base lg:text-xl xl:text-2xl md:mt-auto">
                {tech.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* What was built with the selected technology */}
      <div
        id="tech-panel"
        ref={panelRef}
        aria-live="polite"
        className="mt-8 lg:mt-10 brutalist-border brutalist-shadow bg-background dark:bg-[#181818] lg:grid lg:grid-cols-[20rem_1fr] lg:min-h-[21rem]"
      >
        <div className={`${selected.colorClass} p-6 border-b-4 lg:border-b-0 lg:border-r-4 border-black dark:border-white transition-colors duration-200`}>
          <h3 key={selected.id} className="tech-item font-headline font-black text-3xl lg:text-4xl leading-none uppercase tracking-tighter">
            {selected.name}
          </h3>
          <p className="font-body text-lg leading-snug mt-4">{selected.note}</p>
        </div>
        <ul key={selected.id} className="p-4 md:p-6 grid gap-3 md:grid-cols-2 content-start">
          {projects.map((project, order) => {
            const [title, ...rest] = project.project.split(" - ");
            return (
              <li key={project.index} className="tech-item min-w-0" style={{ animationDelay: `${order * 45}ms` }}>
                <a
                  href={`#project-${project.index}`}
                  className="press [--press:4px] flex items-center gap-3 border-[3px] border-black dark:border-white bg-background dark:bg-[#181818] px-3 py-2"
                >
                  <span className="font-mono font-bold">{project.year}</span>
                  <span className="min-w-0 grow">
                    <span className="block font-headline font-bold text-lg leading-tight">{title}</span>
                    <span className="block font-body text-sm leading-snug truncate">{rest.join(" - ") || project.client}</span>
                  </span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
