"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap } from "lucide-react";
import type { Education } from "@/types/api";

// Alternate the entrance direction to keep the list from feeling repetitive.
function EducationCard({ edu, index }: { edu: Education; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const comesFromRight = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: comesFromRight ? 80 : -80 }}
      animate={
        inView
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: comesFromRight ? 80 : -80 }
      }
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="p-6 rounded-2xl border border-violet-600/20 bg-[#0d1428]/90 card-glow flex gap-5"
    >
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -20 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center flex-shrink-0"
      >
        <GraduationCap className="text-violet-400" size={22} />
      </motion.div>

      <div className="flex-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-1">
          <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
          <span className="text-sm font-mono text-slate-400">
            {edu.start_year} —{" "}
            {edu.is_current ? (
              <span className="text-emerald-400">Present</span>
            ) : (
              (edu.end_year ?? "—")
            )}
          </span>
        </div>
        <p className="text-violet-400 font-medium mb-1">{edu.institution}</p>
        <p className="text-slate-400 text-sm mb-2">{edu.field_of_study}</p>
        {edu.cgpa && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">
            CGPA: {edu.cgpa}
          </span>
        )}
        {edu.description && (
          <p className="text-slate-500 text-sm mt-3">{edu.description}</p>
        )}
      </div>
    </motion.div>
  );
}

export default function Education({ data }: { data: Education[] }) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="education" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
            {`05.`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 section-heading">
            Academic Background
          </h2>
        </motion.div>
        <div className="space-y-6">
          {data.map((edu, index) => (
            <EducationCard key={edu.id} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
