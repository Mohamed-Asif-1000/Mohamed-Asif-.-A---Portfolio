"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import type { About as AboutData } from "@/types/api";

export default function About({ data }: { data: AboutData | null }) {
  const { ref, inView } = useInView({ threshold: 0.2 });
  if (!data) return null;

  const stats = [
    { label: "Years Experience", value: `${data.years_of_experience}+` },
    { label: "Projects Completed", value: `${data.projects_completed}+` },
    { label: "Certifications", value: `${data.certification_count}+` },
  ];

  return (
    <>
      <section id="about" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
              {`01.`}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 section-heading">
              {data.heading}
            </h2>
          </motion.div>

          <div className="mt-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="text-slate-400 leading-relaxed text-lg">
                {data.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                  }
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="text-center p-5 rounded-2xl border border-violet-600/20  bg-[#0d1428]/80 card-glow"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
