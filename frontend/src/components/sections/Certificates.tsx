"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, ExternalLink, Calendar } from "lucide-react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { Certificate } from "@/types/api";
import { cloudinaryImageLoader, resolveMediaUrl } from "@/lib/api";

function formatIssueDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

// Stagger the cards so the last item enters first.
function CertCard({
  cert,
  index,
  onClick,
}: {
  cert: Certificate;
  index: number;
  onClick: () => void;
}) {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const delay = index * 0.08;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -120 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -120 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
      onClick={cert.certificate_image ? onClick : undefined}
      onKeyDown={(e) => {
        if (!cert.certificate_image) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      role={cert.certificate_image ? "button" : undefined}
      tabIndex={cert.certificate_image ? 0 : undefined}
      aria-label={
        cert.certificate_image ? `View ${cert.title} certificate` : undefined
      }
      className="p-5 rounded-2xl border border-violet-600/20 bg-[#0d1428]/90
                 cursor-pointer hover:border-violet-500/50 hover:shadow-xl
                 hover:shadow-violet-600/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {cert.certificate_image ? (
        <div className="relative h-40 rounded-xl overflow-hidden mb-4 bg-slate-900 group">
          <Image
            loader={cloudinaryImageLoader}
            src={resolveMediaUrl(cert.certificate_image) ?? cert.certificate_image}
            alt={cert.title}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1428]/80 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
              Click to view
            </span>
          </div>
        </div>
      ) : (
        <div className="w-14 h-14 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center mb-4">
          <Award className="text-violet-400" size={26} />
        </div>
      )}

      <h3 className="font-bold text-white text-sm leading-tight mb-1">
        {cert.title}
      </h3>
      <p className="text-violet-400 text-xs mb-3">{cert.issuer}</p>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-slate-500 text-xs font-mono">
          <Calendar size={11} />
          {formatIssueDate(cert.issue_date)}
        </span>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full text-xs bg-violet-600/10 border border-violet-600/20 text-violet-400 capitalize">
            {cert.category}
          </span>
          {cert.credential_url && (
            <a
              href={cert.credential_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${cert.title} credential in a new tab`}
              onClick={(e) => e.stopPropagation()}
              className="text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Certificates({ data }: { data: Certificate[] }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  if (!data.length) return null;

  const categories = [
    "All",
    ...Array.from(new Set(data.map((cert) => cert.category))),
  ];
  const filtered =
    activeFilter === "All"
      ? data
      : data.filter((c) => c.category === activeFilter);
  const withImages = filtered.filter(
    (c): c is Certificate & { certificate_image: string } =>
      Boolean(c.certificate_image),
  );

  return (
    <section id="certificates" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">{`06.`}</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 section-heading">
            Certifications
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setLightbox({ open: false, index: 0 });
              }}
              aria-pressed={activeFilter === cat}
              aria-label={`Show ${cat} certificates`}
              className={`px-3 py-1.5 rounded-full text-xs font-mono capitalize transition-all border
                ${activeFilter === cat ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/30" : "border-slate-700 text-slate-400 hover:border-violet-500/50 hover:text-violet-400"}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert, index) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={index}
              onClick={() => {
                const imageIndex = withImages.findIndex(
                  (c) => c.id === cert.id,
                );
                if (imageIndex !== -1)
                  setLightbox({ open: true, index: imageIndex });
              }}
            />
          ))}
        </div>

        <Lightbox
          open={lightbox.open}
          close={() => setLightbox({ open: false, index: 0 })}
          index={lightbox.index}
          slides={withImages.map((c) => ({
            src: resolveMediaUrl(c.certificate_image) ?? c.certificate_image,
          }))}
        />
      </div>
    </section>
  );
}
