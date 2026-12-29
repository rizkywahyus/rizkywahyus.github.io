import { Fragment, useState, useRef, useEffect, useLayoutEffect } from "react";
import { INTERNAL_PROJECTS } from "../constants/data";
import { glide } from "../glide";

const COLLAPSED_COUNT = 3;

const LAYER_KINDS = {
  sensor: { label: "Sensors", colorClass: "bg-[#FF9100] text-black" },
  mobile: { label: "Mobile", colorClass: "bg-[#61DAFB] text-black" },
  web: { label: "Web", colorClass: "bg-[#61DAFB] text-black" },
  proxy: { label: "Proxy", colorClass: "bg-[#FF9100] text-black" },
  backend: { label: "Backend", colorClass: "bg-[#6DB33F] text-black" },
  data: { label: "Data", colorClass: "bg-primary-container text-black" },
  database: { label: "Database", colorClass: "bg-primary-container text-black" },
};

// Layers read left to right from lg up, and top to bottom on phones and tablets
const renderArchitecture = (proj, isOpen) => (
  <figure className="border-[3px] border-black dark:border-white">
    <figcaption className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 flex justify-between gap-4 font-label text-xs font-bold uppercase tracking-wider">
      <span>System architecture</span>
      <span className="hidden sm:inline">Private system</span>
    </figcaption>
    <ol className="p-4 lg:p-6 flex flex-col lg:flex-row lg:items-center">
      {proj.architecture.map((layer, idx) => (
        <li key={idx} className="contents">
          <div className="lg:flex-1 min-w-0 flex flex-col gap-3">
            {layer.nodes.map(({ kind, name, note }) => (
              <div key={name} className="border-[3px] border-black dark:border-white bg-background dark:bg-[#181818]">
                <div className={`${LAYER_KINDS[kind].colorClass} border-b-[3px] border-black dark:border-white px-3 py-0.5 font-label text-xs font-bold uppercase tracking-wider`}>
                  {LAYER_KINDS[kind].label}
                </div>
                <div className="px-3 py-2">
                  <div className="font-headline font-bold text-lg leading-tight">{name}</div>
                  {note && <div className="font-body text-sm leading-snug mt-1">{note}</div>}
                </div>
              </div>
            ))}
          </div>
          {idx < proj.architecture.length - 1 && (
            <div className="flex lg:flex-col items-center gap-2 lg:gap-1 pl-6 lg:pl-0 lg:px-2 lg:w-24 shrink-0">
              <span className={`arch-link ${isOpen ? "arch-link-on" : ""}`} aria-hidden="true" />
              <span className="lg:order-first lg:h-4 font-label text-xs font-bold leading-4 whitespace-nowrap">{layer.link}</span>
              <span className="hidden lg:block h-4" aria-hidden="true" />
            </div>
          )}
        </li>
      ))}
    </ol>
  </figure>
);

export default function InternalProjects() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibleCount, setVisibleCount] = useState(COLLAPSED_COUNT);
  // Open previews by row index; the first starts open so visitors see that previews exist
  const [openPreviews, setOpenPreviews] = useState({ 0: true });
  const [jump, setJump] = useState(null);
  const pinRef = useRef(null);
  const isGlidingRef = useRef(false);
  const listRef = useRef(null);
  const buttonRef = useRef(null);
  const tbodyRef = useRef(null);

  // Animate the extra rows stepping in (staggered) when expanding
  useEffect(() => {
    if (!tbodyRef.current) return;
    const rows = tbodyRef.current.querySelectorAll("tr[data-project]");
    rows.forEach((row, i) => {
      if (i < COLLAPSED_COUNT) return; // always visible, so they must not blink
      row.style.opacity = "0";
      row.style.transform = "translateY(12px)";
      row.style.transition = "none";
      setTimeout(() => {
        row.style.transition = "opacity 0.35s ease, transform 0.35s ease";
        row.style.opacity = "1";
        row.style.transform = "translateY(0)";
      }, (i - COLLAPSED_COUNT) * 60);
    });
  }, [visibleCount]);

  // Links like #project-4 (used by the tech stack) open that row, even while it is still collapsed
  useEffect(() => {
    const openFromHash = () => {
      const index = Number(/^#project-(\d+)$/.exec(window.location.hash)?.[1] ?? -1);
      if (!INTERNAL_PROJECTS[index]) return;
      if (index >= COLLAPSED_COUNT) {
        setVisibleCount(INTERNAL_PROJECTS.length);
        setIsExpanded(true);
      }
      setOpenPreviews((open) => ({ ...open, [index]: true }));
      setJump({ index });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (!jump) return;
    const row = document.getElementById(`project-${jump.index}`);
    row.scrollIntoView();
    // Restart the flash even when the same row is opened twice
    row.style.animation = "none";
    void row.offsetWidth;
    row.style.animation = "row-flash 1.8s";
  }, [jump]);

  const togglePreview = (idx) =>
    setOpenPreviews((open) => ({ ...open, [idx]: !open[idx] }));

  const loadMore = () => {
    pinRef.current = { scrollY: window.scrollY };
    setIsExpanded(true);
    setVisibleCount(INTERNAL_PROJECTS.length);
  };

  // Rolls the list up behind the button: the list gets shorter while the page scrolls up by the
  // same amount, so the button stays at one spot on screen. The extra rows are removed at the end.
  const showLess = () => {
    const list = listRef.current;
    const startY = window.scrollY;
    const startHeight = list.offsetHeight;
    const endHeight =
      document.getElementById(`project-${COLLAPSED_COUNT}`).getBoundingClientRect().top -
      list.getBoundingClientRect().top +
      parseFloat(getComputedStyle(list).borderBottomWidth);
    const distance = startHeight - endHeight;

    // Drop a #project-N hash so the same link works again later
    if (window.location.hash.startsWith("#project-")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    isGlidingRef.current = true;
    setIsExpanded(false);
    glide(
      Math.min(600 + distance * 0.2, 1500),
      (progress) => {
        const cut = Math.round(distance * progress);
        list.style.height = `${startHeight - cut}px`;
        window.scrollTo({ top: startY - cut, behavior: "instant" });
      },
      () => {
        isGlidingRef.current = false;
        pinRef.current = { buttonTop: buttonRef.current.getBoundingClientRect().top };
        setVisibleCount(COLLAPSED_COUNT);
      }
    );
  };

  const handleToggle = () => {
    if (isGlidingRef.current) return;
    // Browsers may shift the page on their own when rows appear or disappear; the code here decides instead
    document.documentElement.style.overflowAnchor = "none";
    if (isExpanded) showLess();
    else loadMore();
  };

  // Load More: the page stays where it is and the list opens downward.
  // Show Less: keep the button in place once the extra rows are gone.
  useLayoutEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    pinRef.current = null;
    listRef.current.style.height = "";
    const top =
      "scrollY" in pin
        ? pin.scrollY
        : window.scrollY + buttonRef.current.getBoundingClientRect().top - pin.buttonTop;
    window.scrollTo({ top, behavior: "instant" });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.documentElement.style.overflowAnchor = "";
      })
    );
  }, [visibleCount]);

  const displayedProjects = INTERNAL_PROJECTS.slice(0, visibleCount);

  return (
    <section id="internal-projects" className="py-20">
      <h2 className="font-headline font-bold text-[clamp(1.75rem,8.8vw,2.25rem)] leading-[1.1] lg:text-6xl uppercase tracking-tighter mb-12 underline decoration-[6px] lg:decoration-[8px] decoration-primary-container underline-offset-8">
        Relevant_Projects
      </h2>
      {/* overflow-y-hidden: rows sliding in must not make this box scrollable, or it traps the page scroll */}
      <div ref={listRef} className="brutalist-border bg-background dark:bg-[#181818] overflow-x-auto overflow-y-hidden">
        <table className="block lg:table w-full text-left border-collapse lg:min-w-[800px]">
          <thead className="hidden lg:table-header-group">
            <tr className="bg-black text-white dark:bg-white dark:text-black border-b-[3px] border-black dark:border-white">
              <th className="py-4 px-6 font-headline font-bold uppercase tracking-wider text-xl w-24">Year</th>
              <th className="py-4 px-6 font-headline font-bold uppercase tracking-wider text-xl w-64">Client</th>
              <th className="py-4 px-6 font-headline font-bold uppercase tracking-wider text-xl">Project Details</th>
              <th className="py-4 px-6 font-headline font-bold uppercase tracking-wider text-xl w-48">Role</th>
            </tr>
          </thead>
          <tbody ref={tbodyRef} className="block lg:table-row-group">
            {displayedProjects.map((proj, idx) => {
              const hasPanel = Boolean(proj.image || proj.architecture);
              const isOpen = hasPanel && Boolean(openPreviews[idx]);
              const divider = "border-b-2 border-dashed border-black dark:border-white";
              return (
                <Fragment key={idx}>
                  <tr
                    id={`project-${idx}`}
                    data-project
                    onClick={hasPanel ? () => togglePreview(idx) : undefined}
                    className={`block py-6 lg:py-0 lg:table-row hover:bg-primary-container hover:text-black transition-colors group ${hasPanel ? "cursor-pointer" : `cursor-default ${divider}`}`}
                  >
                    <td className="block lg:table-cell px-6 lg:py-6 font-mono font-bold text-xl">{proj.year}</td>
                    <td className="block lg:table-cell px-6 pt-1 lg:py-6 font-headline font-bold text-lg leading-tight lg:w-64">
                      {proj.client}
                    </td>
                    <td className="block lg:table-cell px-6 py-4 lg:py-6">
                      <div className="flex flex-col gap-3">
                        <span className="font-body text-xl font-medium tracking-tight leading-snug">
                          {proj.project}
                        </span>
                        <p className="font-body leading-relaxed max-w-2xl text-on-surface-variant dark:text-gray-400 group-hover:text-black">
                          {proj.summary}
                        </p>
                        {proj.tech.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {proj.tech.map(t => (
                              <span key={t} className="font-label text-xs font-bold border-2 border-black dark:border-white group-hover:border-black px-2 py-0.5 uppercase tracking-wider">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                        {(hasPanel || proj.storeLinks || proj.websiteUrl) && (
                          <div className="flex gap-3 flex-wrap">
                            {hasPanel && (
                              // The click bubbles to the row, which toggles the preview
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`preview-${idx}`}
                                className="press [--press:4px] group-hover:[--press-color:#000] font-label text-xs font-bold border-2 border-black dark:border-white group-hover:border-black pl-2 pr-1 py-0.5 uppercase tracking-wider bg-primary-container text-black inline-flex items-center gap-1"
                              >
                                {proj.image ? "Preview" : "Architecture"}
                                <span
                                  className={`material-symbols-outlined !text-base !leading-none transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                                  aria-hidden="true"
                                >
                                  expand_more
                                </span>
                              </button>
                            )}
                            {proj.websiteUrl && (
                              <a
                                href={proj.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="press [--press:4px] group-hover:[--press-color:#000] font-label text-xs font-bold border-2 border-black dark:border-white group-hover:border-black px-2 py-0.5 uppercase tracking-wider bg-background dark:bg-[#181818] text-black dark:text-white"
                                onClick={e => e.stopPropagation()}
                              >
                                ↗ Website
                              </a>
                            )}
                            {proj.storeLinks && (
                              <>
                                <a
                                  href={proj.storeLinks.android}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="press [--press:4px] group-hover:[--press-color:#000] font-label text-xs font-bold border-2 border-black dark:border-white group-hover:border-black px-2 py-0.5 uppercase tracking-wider bg-background dark:bg-[#181818] text-black dark:text-white"
                                  onClick={e => e.stopPropagation()}
                                >
                                  ▶ Google Play
                                </a>
                                <a
                                  href={proj.storeLinks.ios}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="press [--press:4px] group-hover:[--press-color:#000] font-label text-xs font-bold border-2 border-black dark:border-white group-hover:border-black px-2 py-0.5 uppercase tracking-wider bg-background dark:bg-[#181818] text-black dark:text-white"
                                  onClick={e => e.stopPropagation()}
                                >
                                   App Store
                                </a>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="block lg:table-cell px-6 lg:py-6 font-body font-bold align-top lg:w-48">
                      <span className="border-[3px] border-black dark:border-white text-black dark:text-white group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black px-3 py-1 text-sm inline-block text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] group-hover:shadow-none translate-x-0 translate-y-0 group-hover:translate-x-[4px] group-hover:translate-y-[4px] transition-all">
                        {proj.role}
                      </span>
                    </td>
                  </tr>
                  {hasPanel && (
                    <tr id={`preview-${idx}`} className={`block lg:table-row ${divider}`}>
                      {proj.image && <td colSpan={2} className="hidden lg:table-cell p-0" />}
                      <td colSpan={proj.image ? 2 : 4} className="block lg:table-cell p-0">
                        <div
                          className={`grid transition-all duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"}`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-6 pb-6 lg:pt-2">
                              {proj.image ? (
                                <img
                                  src={proj.image}
                                  alt={proj.imageAlt}
                                  width="1280"
                                  height="800"
                                  loading="lazy"
                                  decoding="async"
                                  className="block w-full h-auto border-[3px] border-black dark:border-white"
                                />
                              ) : (
                                renderArchitecture(proj, isOpen)
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {INTERNAL_PROJECTS.length > COLLAPSED_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            ref={buttonRef}
            onClick={handleToggle}
            className="bg-primary-container text-black font-headline font-bold text-lg uppercase px-8 py-4 press brutalist-border flex items-center gap-2"
          >
            {isExpanded ? "Show Less" : "Load More Projects"}
            <span className="material-symbols-outlined" aria-hidden="true">
              {isExpanded ? "expand_less" : "expand_more"}
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
