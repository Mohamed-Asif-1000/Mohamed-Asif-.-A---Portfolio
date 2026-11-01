"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";
import {
  Mail,
  MapPin,
  ArrowRight,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  ApiError,
  cloudinaryImageLoader,
  resolveMediaUrl,
  sendResumeRequest,
} from "@/lib/api";
import type { HeroProfile } from "@/types/api";

// Reveal the hero content in a short staggered sequence.

const bannerReveal: Variants = {
  hidden: {
    opacity: 0,
    y: -40,
    clipPath: "inset(0 0 100% 0 )", // fully hidden drop from top
  },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)", // fully revealed
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: delay,
    },
  }),
};

export default function Hero({ data }: { data: HeroProfile | null }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const resumeButtonRef = useRef<HTMLButtonElement>(null);
  const [resumeRequestOpen, setResumeRequestOpen] = useState(false);
  const [resumeEmail, setResumeEmail] = useState("");
  const [resumeWebsite, setResumeWebsite] = useState("");
  const [resumeRequestStatus, setResumeRequestStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [resumeRequestError, setResumeRequestError] = useState("");

  const closeResumeRequest = useCallback(() => {
    setResumeRequestOpen(false);
    resumeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!resumeRequestOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeResumeRequest();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeResumeRequest, resumeRequestOpen]);

  function openResumeRequest() {
    setResumeEmail("");
    setResumeWebsite("");
    setResumeRequestError("");
    setResumeRequestStatus("idle");
    setResumeRequestOpen(true);
  }

  async function handleResumeRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResumeRequestStatus("loading");
    setResumeRequestError("");

    try {
      await sendResumeRequest({ email: resumeEmail, website: resumeWebsite });
      setResumeRequestStatus("success");
      setResumeEmail("");
      setResumeWebsite("");
    } catch (error) {
      if (error instanceof ApiError && error.status === 429) {
        setResumeRequestError(
          "Too many requests from this network. Please try again later.",
        );
      } else if (error instanceof ApiError && error.body) {
        const emailError =
          typeof error.body === "object" && "email" in error.body
            ? error.body.email
            : null;
        setResumeRequestError(
          Array.isArray(emailError) && typeof emailError[0] === "string"
            ? emailError[0]
            : "We couldn't submit your request. Please try again.",
        );
      } else {
        setResumeRequestError(
          "We couldn't submit your request. Please try again.",
        );
      }
      setResumeRequestStatus("error");
    }
  }

  const roles = data?.roles.filter((role) => role.trim()) ?? [];
  const typewriterSequence = roles.flatMap((role) => [role, 2000]);

  const profileImageSrc = resolveMediaUrl(data?.profile_image);

  return (
    <>
      <section
        id="hero"
        ref={ref}
        className="relative min-h-screen flex items-center justify-center overflow-hidden scroll-mt-24"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-20 pt-24 pb-16">
          {/* Intro and primary actions. */}
          <div className="flex-1">
            {data?.is_available && (
              <motion.div
                variants={bannerReveal}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={0}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-400/10"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-mono tracking-widest">
                  Open to Work
                </span>
              </motion.div>
            )}
            <motion.div
              variants={bannerReveal}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.1}
              className="mb-4"
            >
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Hi, I&apos;m{" "}
                <span className="gradient-text">
                  {data?.name || "Mohamed Asif. A"}
                </span>
              </h1>
            </motion.div>

            <motion.div
              variants={bannerReveal}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.2}
              className="flex items-center gap-2 mb-6 h-10"
            >
              <span className="text-slate-400 text-lg font-mono">&gt;</span>
              <span className="text-violet-400 text-xl md:text-2xl font-mono">
                {roles.length > 0 && (
                  <TypeAnimation
                    key={JSON.stringify(roles)}
                    sequence={typewriterSequence}
                    repeat={Infinity}
                    cursor={true}
                  />
                )}
              </span>
            </motion.div>

            <motion.p
              variants={bannerReveal}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.3}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg"
            >
              {data?.bio_short ||
                "Backend-Focused Full Stack Developer specializing in Python, Django, REST APIs, and AI-powered web applications."}
            </motion.p>

            <motion.div
              variants={bannerReveal}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.4}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="#contact"
                className="group px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-violet-600/30 flex items-center gap-2"
              >
                Get in Touch
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#projects"
                className="px-6 py-3 rounded-full border border-violet-600/50 text-violet-400 hover:bg-violet-600/20 hover:border-violet-400 transition-all duration-200"
              >
                View Projects
              </a>
              <button
                ref={resumeButtonRef}
                type="button"
                onClick={openResumeRequest}
                className="px-6 py-3 rounded-full border border-emerald-400/40 text-emerald-300 hover:bg-emerald-400/10 transition-all duration-200 inline-flex items-center gap-2"
              >
                <FileText size={16} aria-hidden="true" /> Get Resume
              </button>
            </motion.div>

            {/* Links saved in the profile. */}
            <motion.div
              variants={bannerReveal}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.5}
              className="flex items-center gap-5"
            >
              {data?.github_url && (
                <a
                  href={data.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="text-slate-400 hover:text-violet-400 transition-colors"
                >
                  <FaGithub size={20} />
                </a>
              )}
              {data?.linkedin_url && (
                <a
                  href={data.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="text-slate-400 hover:text-violet-400 transition-colors"
                >
                  <FaLinkedin size={20} />
                </a>
              )}
              {data?.email && (
                <a
                  href={`mailto:${data.email}`}
                  aria-label={`Email ${data.name}`}
                  className="text-slate-400 hover:text-violet-400 transition-colors"
                >
                  <Mail size={20} />
                </a>
              )}
              {data?.location && (
                <span className="flex items-center gap-1 text-slate-500 text-sm font-mono">
                  <MapPin size={14} /> {data.location}
                </span>
              )}
            </motion.div>
          </div>
          {/* Profile photo and animated accents. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            animate={
              inView
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.7, rotate: -8 }
            }
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Orbiting rings frame the profile photo. */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-violet-500/30"
              />

              {/* A second ring moves in the opposite direction. */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3 rounded-full border border-emerald-400/20"
              />

              {/* Soft glow behind the portrait. */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-8 rounded-full bg-violet-600/30 blur-2xl"
              />

              {/* Show the uploaded photo or the initials fallback. */}
              <div className="absolute inset-5 rounded-full overflow-hidden border-2 border-violet-600/60">
                {profileImageSrc ? (
                  <Image
                    loader={cloudinaryImageLoader}
                    src={profileImageSrc}
                    alt="Mohamed Asif. A"
                    fill
                    priority
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-violet-900 to-slate-900 flex items-center justify-center">
                    <span className="text-5xl font-bold gradient-text">MA</span>
                  </div>
                )}
              </div>

              {/* Small label beneath the portrait. */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-2 -right-4 px-3 py-1.5 bg-[#0d1428] border border-violet-600/40 rounded-full text-xs font-mono text-violet-400 shadow-lg shadow-violet-900/50"
              >
                Python.Django
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Hint that more content is below. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-slate-500 text-xs font-mono tracking-widest">
            scroll
          </span>
          <motion.div
            animate={{ scaleY: [1, 0.3, 1], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-violet-500 to-transparent"
          />
        </motion.div>
      </section>
      {resumeRequestOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeResumeRequest();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-request-title"
            aria-describedby="resume-request-description"
            className="relative w-full max-w-md rounded-2xl border border-slate-700 bg-[#0d1428] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeResumeRequest}
              aria-label="Close resume request"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X size={18} />
            </button>
            <h2
              id="resume-request-title"
              className="mb-2 pr-10 text-xl font-semibold text-white"
            >
              Request a Resume
            </h2>
            <p
              id="resume-request-description"
              className="mb-5 text-sm leading-relaxed text-slate-400"
            >
              Enter your email address and I&apos;ll send a PDF copy directly to
              your inbox
            </p>

            {resumeRequestStatus === "success" ? (
              <div className="space-y-5">
                <p
                  role="status"
                  className="flex items-start gap-2 text-sm leading-relaxed text-emerald-400"
                >
                  <CheckCircle size={18} className="mt-0.5 shrink-0" />
                  Thanks! I&apos;ll send the resume to your email as soon as
                  possible.
                </p>
                <button
                  type="button"
                  onClick={closeResumeRequest}
                  className="w-full rounded-xl bg-violet-600 py-3 font-medium text-white transition-colors hover:bg-violet-500"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleResumeRequest} className="space-y-4">
                <label
                  htmlFor="resume-request-email"
                  className="block text-sm font-medium text-slate-200"
                >
                  Email address
                </label>
                <input
                  id="resume-request-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  required
                  maxLength={254}
                  value={resumeEmail}
                  onChange={(event) => setResumeEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-[#080e1d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-500 focus:outline-none"
                />

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="resume-request-website">Website</label>
                  <input
                    id="resume-request-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={resumeWebsite}
                    onChange={(event) => setResumeWebsite(event.target.value)}
                  />
                </div>

                {resumeRequestStatus === "error" && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 text-sm text-red-400"
                  >
                    <AlertCircle size={16} />
                    {resumeRequestError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={resumeRequestStatus === "loading"}
                  className="w-full rounded-xl bg-violet-600 py-3 font-medium text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {resumeRequestStatus === "loading"
                    ? "Submitting..."
                    : "Submit Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
