"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { sendContact, ApiError } from "@/lib/api";
import type { ContactSection as ContactSectionData } from "@/types/api";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { Mail, Send, CheckCircle, AlertCircle, MapPin } from "lucide-react";

function firstErrorMessage(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    for (const item of value) {
      const message = firstErrorMessage(item);
      if (message) return message;
    }
  }
  if (value && typeof value === "object") {
    for (const item of Object.values(value)) {
      const message = firstErrorMessage(item);
      if (message) return message;
    }
  }
  return null;
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 429) {
      return "Too many messages sent. Please wait a few minutes and try again.";
    }
    const message = firstErrorMessage(error.body);
    if (message) return message;
  }
  if (error instanceof DOMException && error.name === "TimeoutError") {
    return "The request timed out. Please try again.";
  }
  return "Something went wrong. Please try again or email me directly.";
}

export default function Contact({ data }: { data: ContactSectionData | null }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      await sendContact(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setStatus("error");
    }
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-[#0d1428]/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] transition-all text-sm";

  return (
    <section id="contact" ref={ref} className="py-24 px-6 md:px-16 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">
            {`09.`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-heading">
            Get In Touch
          </h2>
          <p className="text-slate-400 mb-12 max-w-lg">
            Have a project or opportunity? I&apos;m actively looking for roles
            and open to freelance work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left — slides from left */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -70 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-8">
              {data?.heading.trim() && (
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {data.heading}
                </h3>
              )}
              <p className="max-w-lg leading-relaxed text-slate-400">
                {data?.description ||
                  "I’m interested in Django and full-stack development roles, freelance projects, and thoughtful collaborations. Share a few details and I’ll get back to you when I can."}
              </p>
            </div>
            <div className="space-y-5">
              {data?.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center group-hover:bg-violet-600/30 transition-colors">
                    <Mail size={18} className="text-violet-400" />
                  </div>
                  <span>{data.email}</span>
                </a>
              )}
              {data?.location && (
                <div className="flex items-center gap-3 text-slate-400">
                  <div className="w-11 h-11 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center">
                    <MapPin size={18} className="text-violet-400" />
                  </div>
                  <span>{data.location}</span>
                </div>
              )}
              {data?.github_url && (
                <a
                  href={data.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center group-hover:bg-violet-600/30 transition-colors">
                    <FaGithub size={18} className="text-violet-400" />
                  </div>
                  <span>GitHub</span>
                </a>
              )}
              {data?.linkedin_url && (
                <a
                  href={data.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center group-hover:bg-violet-600/30 transition-colors">
                    <FaLinkedin size={18} className="text-violet-400" />
                  </div>
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right — form slides from right */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 70 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 70 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
              className={inputClass}
            />
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              required
              className={inputClass}
            />
            <label htmlFor="contact-subject" className="sr-only">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              required
              className={inputClass}
            />
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Your message..."
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              required
              className={`${inputClass} resize-none`}
            />

            {/* Honeypot: hidden from users, filled by bots only */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="flex items-center gap-2 text-emerald-400 text-sm"
              >
                <CheckCircle size={16} /> Message sent! I&apos;ll get back to
                you soon.
              </div>
            )}
            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2 text-red-400 text-sm"
              >
                <AlertCircle size={16} /> {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white font-medium transition-all hover:shadow-lg hover:shadow-violet-600/30"
            >
              {status === "loading" ? (
                "Sending..."
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
