"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { projectsData, type Project } from "@/lib/projectsData";
import ProjectVideo from "@/components/ProjectVideo";

// Must match the stacking media query in showcase.css
const STACK_QUERY = "(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const LAST = projectsData.length - 1;

function ProjectPanel({
  project,
  index,
  progress,
  stacked,
  covered,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  stacked: boolean;
  covered: boolean;
}) {
  const { showcase } = project;
  // While the next panel slides over this one, it settles back and dims.
  // The last panel has nothing above it; scroll offsets outside 0–1 throw in the browser.
  const isLast = index === LAST;
  const range = isLast ? [0, 1] : [index / LAST, (index + 1) / LAST];
  const scale = useTransform(progress, range, [1, isLast ? 1 : 0.92]);
  const shade = useTransform(progress, range, [0, isLast ? 0 : 0.6]);

  return (
    <article
      className="show-panel"
      style={{ "--panel-bg": showcase.theme.bg, "--panel-fg": showcase.theme.fg } as CSSProperties}
      aria-labelledby={`work-${project.slug}`}
    >
      <motion.div className="show-card" style={stacked ? { scale } : undefined}>
        <div className="show-copy">
          <p className="show-meta">
            <span>
              {project.number} / {String(projectsData.length).padStart(2, "0")}
            </span>
            <span className="show-status">{showcase.status}</span>
          </p>
          <h3 id={`work-${project.slug}`} className="show-title">
            {showcase.title}
          </h3>
          <p className="show-line">{showcase.line}</p>
          <ul className="show-stack-list" aria-label="Main technologies">
            {showcase.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="show-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="show-btn show-btn-solid" data-cursor="OPEN">
                Open live site <span aria-hidden="true">↗</span>
                <span className="sr-only"> for {showcase.title}, opens in a new tab</span>
              </a>
            )}
            <Link
              href={`/work/${project.slug}`}
              className={`show-btn ${project.liveUrl ? "" : "show-btn-solid"}`}
              data-cursor="READ"
            >
              Case study <span aria-hidden="true">→</span>
              <span className="sr-only"> for {showcase.title}</span>
            </Link>
          </div>
        </div>

        <div className="show-media">
          <div className="show-frame">
            <div className="show-bar">
              <span className="show-dots" aria-hidden="true" />
              <span className="show-address">{showcase.address}</span>
              {showcase.note && <span className="show-note">{showcase.note}</span>}
            </div>
            <div className="show-screen">
              <ProjectVideo
                src={showcase.video}
                poster={showcase.poster}
                label={`screen recording of ${showcase.title}`}
                active={!covered}
              />
            </div>
          </div>
          {showcase.phone && (
            <div className="show-phone">
              <Image src={showcase.phone} alt={`${showcase.title} on a phone`} width={468} height={1013} sizes="200px" />
            </div>
          )}
        </div>
        {stacked && <motion.div className="show-shade" style={{ opacity: shade }} aria-hidden="true" />}
      </motion.div>
    </article>
  );
}

export default function SelectedWork() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const query = window.matchMedia(STACK_QUERY);
    const update = () => setStacked(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => setCurrent(Math.floor(value * LAST + 0.02)));

  // Stacked panels can sit behind one another, so bring a panel forward when it gets keyboard focus.
  const revealOnFocus = (index: number, target: EventTarget) => {
    const stack = stackRef.current;
    if (!stacked || !stack || !(target as HTMLElement).matches(":focus-visible")) return;
    const top = stack.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + index * (stack.offsetHeight / projectsData.length), behavior: "instant" });
  };

  return (
    <section className="show" id="work" aria-labelledby="work-heading">
      <div className="show-head">
        <h2 id="work-heading">
          Selected <em>work.</em>
        </h2>
        <p>Five real products. Open them, click around, judge for yourself.</p>
      </div>

      <div className="show-stack" ref={stackRef}>
        {projectsData.map((project, index) => (
          <div key={project.slug} className="show-slot" onFocusCapture={(event) => revealOnFocus(index, event.target)}>
            <ProjectPanel
              project={project}
              index={index}
              progress={scrollYProgress}
              stacked={stacked}
              covered={stacked && index < current}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
