"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Calendar } from "lucide-react";
import type { Experience } from "@/types/api";

function formatDate(dateStr: string | null) {
  if (!dateStr) return "Present";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.15,
      }}
      className="relative pl-12 md:pl-16"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
        className="absolute left-2.5 md:left-4 top-5 w-4 h-4 rounded-full
                   bg-violet-600 border-2 border-violet-300 shadow-lg shadow-violet-600/60"
      />
      <div className="p-6 rounded-2xl border border-violet-600/20 bg-[#0d1428]/90 card-glow">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">{exp.role}</h3>
            <p className="text-violet-400 font-medium mt-1">{exp.company}</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1 flex-shrink-0">
            <span className="flex items-center gap-1.5 text-slate-400 text-sm font-mono">
              <Calendar size={13} />
              {formatDate(exp.start_date)} —{" "}
              {exp.is_current ? (
                <span className="text-emerald-400">Present</span>
              ) : (
                formatDate(exp.end_date)
              )}
            </span>
            {exp.location && (
              <span className="flex items-center gap-1 text-slate-500 text-xs">
                <MapPin size={11} />
                {exp.location}
              </span>
            )}
            <span className="px-2 py-0.5 rounded text-xs border border-violet-600/30 text-violet-400 bg-violet-600/10">
              {exp.employment_type}
            </span>
          </div>
        </div>
        <p className="text-slate-400 leading-relaxed mb-4">{exp.description}</p>
        <div className="flex flex-wrap gap-2">
          {exp.technologies?.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience({ data }: { data: Experience[] }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <section id="experience" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
            {`03.`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 section-heading">
            Work History
          </h2>
        </motion.div>
        <div className="relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px timeline-line opacity-30" />
          <div className="space-y-10">
            {data.map((exp, index) => (
              <ExperienceCard key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
