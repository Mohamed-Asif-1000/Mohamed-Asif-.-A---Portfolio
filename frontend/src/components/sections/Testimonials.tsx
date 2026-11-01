"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import Image from "next/image";
import type { Testimonial } from "@/types/api";
import { cloudinaryImageLoader, resolveMediaUrl } from "@/lib/api";

export default function Testimonials({ data }: { data: Testimonial[] }) {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  // Auto-advance every 4 seconds (paused while hovered/focused).
  useEffect(() => {
    if (!data.length || isPaused || reduceMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [data.length, isPaused, reduceMotion]);

  if (!data.length) return null;

  const current = data[currentIndex];

  return (
    <section id="testimonials" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
            {`08.`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 section-heading">
            What People Say
          </h2>
        </motion.div>

        <div
          className="relative min-h-[220px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -20 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.4 }}
              className="p-8 rounded-2xl border border-violet-600/20 bg-[#0d1428]/90"
            >
              <Quote className="text-violet-600/40 mb-4" size={32} />
              <p className="text-slate-300 text-lg leading-relaxed mb-6 italic">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-violet-600/40 bg-slate-800 flex items-center justify-center">
                    {current.avatar ? (
                      <Image
                        loader={cloudinaryImageLoader}
                        src={resolveMediaUrl(current.avatar) ?? current.avatar}
                        alt={current.name}
                        width={44}
                        height={44}
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-violet-400 font-bold text-sm">
                        {current.name[0]}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      {current.name}
                    </div>
                    <div className="text-slate-400 text-sm">
                      {current.designation}
                      {current.company ? `, ${current.company}` : ""}
                    </div>
                  </div>
                </div>
                {current.linkedin_url && (
                  <a
                    href={current.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${current.name} on LinkedIn`}
                    className="text-slate-500 hover:text-violet-400 transition-colors"
                  >
                    <FaLinkedin size={18} />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => (prev - 1 + data.length) % data.length)
            }
            aria-label="Previous testimonial"
            className="text-slate-500 hover:text-violet-400 transition-colors p-1"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          {data.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show testimonial ${index + 1} of ${data.length}`}
              aria-current={index === currentIndex}
              className={`transition-all duration-300 rounded-full ${index === currentIndex ? "w-6 h-2 bg-violet-500" : "w-2 h-2 bg-slate-600 hover:bg-slate-400"}`}
            />
          ))}
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % data.length)}
            aria-label="Next testimonial"
            className="text-slate-500 hover:text-violet-400 transition-colors p-1"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
