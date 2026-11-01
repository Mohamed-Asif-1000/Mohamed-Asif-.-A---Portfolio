"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import type { Achievement } from "@/types/api";

function MilestoneCard({ item, index }: { item: Achievement; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.35 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.85 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 60, scale: 0.85 }
      }
      transition={{
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.13,
      }}
      className="p-7 rounded-2xl border border-violet-600/20 bg-[#0d1428]/90 text-center card-glow"
    >
      <motion.div
        animate={inView ? { rotate: [0, 10, -10, 0] } : {}}
        transition={{ duration: 0.5, delay: index * 0.13 + 0.3 }}
        className="text-4xl mb-4 inline-block"
      >
        {item.icon}
      </motion.div>

      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {inView ? (
          <CountUp
            end={item.count}
            duration={2}
            suffix={item.suffix}
            preserveValue
          />
        ) : (
          <span>0{item.suffix}</span>
        )}
      </div>

      <div className="text-slate-400 text-sm font-medium tracking-wide">
        {item.label}
      </div>

      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: "60%" } : { width: 0 }}
        transition={{ duration: 0.8, delay: index * 0.13 + 0.4 }}
        className="h-0.5 bg-gradient-to-r from-violet-600 to-emerald-400 rounded mx-auto mt-4"
      />
    </motion.div>
  );
}

export default function Achievements({ data }: { data: Achievement[] }) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="achievements" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
            {`07.`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 section-heading">
            Milestones
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {data.map((item, index) => (
            <MilestoneCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
