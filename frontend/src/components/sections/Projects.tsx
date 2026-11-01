"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Star, X, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types/api";
import { cloudinaryImageLoader, resolveMediaUrl } from "@/lib/api";

function CyclingTechChips({ techs }: { techs: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [visibleCount, setVisibleCount] = useState(techs.length);
  const [shownChips, setShownChips] = useState<number[]>([]);
  const [leavingChips, setLeavingChips] = useState<number[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = Array.from(container.children) as HTMLElement[];
    const rowTops = [...new Set(
      children.map((child) => Math.round(child.getBoundingClientRect().top)),
    )].sort((a, b) => a - b);

    if (rowTops.length <= 4) return;

    const fifthRowTop = rowTops[4];
    const firstOverflow = children.find(
      (child) => Math.round(child.getBoundingClientRect().top) >= fifthRowTop,
    );
    if (!firstOverflow) return;

    const overflowIndex = firstOverflow.dataset.techIndex;
    const nextCount =
      overflowIndex === undefined
        ? Math.max(0, visibleCount - 1)
        : Number(overflowIndex);

    if (nextCount < visibleCount) setVisibleCount(nextCount);
  }, [shownChips, techs, visibleCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => setVisibleCount(techs.length));
    observer.observe(container);
    return () => observer.disconnect();
  }, [techs]);

  useEffect(() => {
    const visibleTechs = techs.slice(0, visibleCount);
    const timers = timersRef.current;
    const enterDelay = 320;
    const holdTime = 5000;
    const exitDelay = 260;
    const exitAnimation = 420;
    const pause = 700;

    function schedule(callback: () => void, delay: number) {
      timers.push(setTimeout(callback, delay));
    }

    function runCycle() {
      setShownChips([]);
      setLeavingChips([]);

      visibleTechs.forEach((_, index) => {
        schedule(
          () => setShownChips((current) => [...current, index]),
          index * enterDelay,
        );
      });

      const allVisible = visibleTechs.length * enterDelay;
      visibleTechs.forEach((_, index) => {
        const exitAt = allVisible + holdTime + index * exitDelay;
        schedule(
          () => setLeavingChips((current) => [...current, index]),
          exitAt,
        );
        schedule(() => {
          setShownChips((current) => current.filter((item) => item !== index));
          setLeavingChips((current) => current.filter((item) => item !== index));
        }, exitAt + exitAnimation);
      });

      schedule(
        runCycle,
        allVisible +
          holdTime +
          visibleTechs.length * exitDelay +
          exitAnimation +
          pause,
      );
    }

    timersRef.current = [];
    runCycle();
    return () => {
      timers.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [techs, visibleCount]);

  return (
    <div
      ref={containerRef}
      className="flex h-[124px] flex-wrap content-start gap-1.5 overflow-hidden"
    >
      {techs.slice(0, visibleCount).map((tech, index) => {
        if (!shownChips.includes(index)) return null;
        const isLeaving = leavingChips.includes(index);

        return (
          <motion.span
            key={`${tech}-${index}`}
            data-tech-index={index}
            layout
            initial={{ opacity: 0, x: 45, scale: 0.85 }}
            animate={
              isLeaving
                ? {
                    opacity: 0,
                    x: -35,
                    scale: 0.82,
                    transition: { duration: 0.42, ease: "easeInOut" },
                  }
                : {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                  }
            }
            className="whitespace-nowrap rounded-full border border-violet-600/30 bg-violet-600/15 px-2.5 py-1 text-xs text-violet-300"
          >
            {tech}
          </motion.span>
        );
      })}
    </div>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    // Skip the tilt effect on touch devices and for reduced-motion users.
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale3d(1.02,1.02,1.02)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transition: "transform .15s ease",
        transformStyle: "preserve-3d",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const sections = [
    {
      icon: "🎯",
      title: "Problem Statement",
      content: project.case_study_problem,
    },
    { icon: "🛠️", title: "My Approach", content: project.case_study_approach },
    {
      icon: "⚡",
      title: "Challenges Faced",
      content: project.case_study_challenges,
    },
    {
      icon: "✅",
      title: "Outcome & Results",
      content: project.case_study_outcome,
    },
  ].filter((s) => s.content);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto pt-20 pb-8 px-4"
      style={{ background: "rgba(5,8,20,0.92)", backdropFilter: "blur(12px)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative mt-10  w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-violet-600/30 bg-[#0a0f1e]"
        style={{ scrollbarWidth: "thin", scrollbarColor: "#7c3aed #0a0f1e" }}
      >
        <div className="relative h-52 bg-gradient-to-br from-violet-900/50 to-slate-900 overflow-hidden">
          {project.thumbnail && (
            <Image
              loader={cloudinaryImageLoader}
              src={resolveMediaUrl(project.thumbnail) ?? project.thumbnail}
              alt={project.title}
              fill
              sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
              className="object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/40 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close case study"
            autoFocus
            className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-violet-600/40 bg-[#0a0f1e]/80 text-slate-300 transition-colors hover:bg-violet-600/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <X size={18} />
          </button>
          {project.is_featured && (
            <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-600/90 text-white text-xs">
              <Star size={10} fill="white" /> Featured
            </div>
          )}
          <div className="absolute bottom-5 left-6 right-6">
            <h2 className="text-2xl font-bold text-white mb-1">
              {project.title}
            </h2>
            <p className="text-slate-400 text-sm">{project.description}</p>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <p className="text-xs font-mono text-violet-400 tracking-widest uppercase mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs bg-violet-600/15 border border-violet-600/30 text-violet-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-5 rounded-xl border border-slate-800 bg-slate-900/50"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{s.icon}</span>
                <h3 className="text-sm font-semibold text-white">{s.title}</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                {s.content}
              </p>
            </motion.div>
          ))}
          <div className="flex gap-4 pt-2">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-violet-600/40 text-violet-400 hover:bg-violet-600/20 transition-all text-sm"
              >
                <FaGithub size={15} /> View Code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-white transition-all text-sm"
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function getEntrance(col: number) {
  if (col === 0) return { opacity: 0, x: -80, y: 0 };
  if (col === 1) return { opacity: 0, x: 0, y: 80 };
  return { opacity: 0, x: 80, y: 0 };
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const { ref, inView } = useInView({ threshold: 0.15 });
  const col = index % 3;
  const entrance = getEntrance(col);
  const hasCaseStudy = !!(
    project.case_study_problem ||
    project.case_study_approach ||
    project.case_study_challenges ||
    project.case_study_outcome
  );

  return (
    <motion.div
      ref={ref}
      style={{ height: "100%" }}
      className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
      initial={entrance}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : entrance}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: col * 0.1 }}
    >
      <TiltCard>
        <div className="rounded-2xl border border-violet-600/20 bg-[#0d1428]/90 overflow-hidden flex flex-col h-full">
          <div className="relative h-48 bg-gradient-to-br from-violet-900/40 to-slate-900 overflow-hidden flex-shrink-0">
            {project.thumbnail ? (
              <Image
                loader={cloudinaryImageLoader}
                src={resolveMediaUrl(project.thumbnail) ?? project.thumbnail}
                alt={project.title}
                fill
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold gradient-text opacity-20">
                  {project.title[0]}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1428] to-transparent" />
            {project.is_featured && (
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-600/90 text-white text-xs">
                <Star size={10} fill="white" /> Featured
              </div>
            )}
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="h-[3.5rem] line-clamp-2 text-lg font-bold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-3 flex-1 line-clamp-3">
              {project.description}
            </p>
            <div className="mb-4 h-[160px]">
              <p className="text-slate-500 text-xs font-mono mb-2">
                Tech used:
              </p>
              <CyclingTechChips techs={project.technologies ?? []} />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div className="flex items-center gap-4">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-violet-400 transition-colors text-sm"
                  >
                    <FaGithub size={15} /> Code
                  </a>
                )}
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors text-sm"
                  >
                    <ExternalLink size={15} /> Live
                  </a>
                )}
              </div>
              {hasCaseStudy && (
                <button
                  onClick={() => onOpen(project)}
                  className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 border border-violet-600/30 hover:border-violet-400/60 px-3 py-1.5 rounded-full transition-all hover:bg-violet-600/10"
                >
                  Case Study <ChevronRight size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Projects({ data }: { data: Project[] }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const allTechs = [
    "All",
    ...Array.from(new Set(data.flatMap((p) => p.technologies ?? []))),
  ];
  const [filter, setFilter] = useState("All");
  const [openProject, setOpen] = useState<Project | null>(null);
  const filtered =
    filter === "All"
      ? data
      : data.filter((p) => (p.technologies ?? []).includes(filter));

  return (
    <section id="projects" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">{`04.`}</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 section-heading">
            Things I&apos;ve Built
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {allTechs.slice(0, 12).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              aria-pressed={filter === t}
              aria-label={`Filter projects by ${t}`}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${filter === t ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/30" : "border-slate-700 text-slate-400 hover:border-violet-600/50 hover:text-violet-400"}`}
            >
              {t}
            </button>
          ))}
        </motion.div>
        <div className="flex flex-wrap justify-center gap-6">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={setOpen}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {openProject && (
          <CaseStudyModal project={openProject} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
