"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "devicon/devicon.min.css";
import type { Skill, SkillCategory } from "@/types/api";

const ICON_COLORS: Record<string, string> = {
  "devicon-python-plain": "#3776AB",
  "devicon-django-plain": "#4CAF50",
  "devicon-djangorest-plain": "#A30000",
  "devicon-postgresql-plain": "#336791",
  "devicon-mysql-plain": "#4479A1",
  "devicon-html5-plain": "#E34F26",
  "devicon-css3-plain": "#1572B6",
  "devicon-javascript-plain": "#F7DF1E",
  "devicon-tailwindcss-plain": "#06B6D4",
  "devicon-bootstrap-plain": "#7952B3",
  "devicon-react-plain": "#61DAFB",
  "devicon-nextjs-plain": "#ffffff",
  "devicon-git-plain": "#F05032",
  "devicon-github-original": "#ffffff",
  "devicon-docker-plain": "#2496ED",
  "devicon-vscode-plain": "#007ACC",
  "devicon-postman-plain": "#FF6C37",
};

type CategoryTheme = {
  label: string;
  cardBorder: string;
  headerBg: string;
  highlightBg: string;
  highlightBorder: string;
  highlightColor: string;
  highlightGlow: string;
};

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace("#", "");
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${red},${green},${blue},${alpha})`;
}

function createCategoryTheme(color: string): CategoryTheme {
  return {
    label: color,
    cardBorder: hexToRgba(color, 0.28),
    headerBg: hexToRgba(color, 0.09),
    highlightBg: hexToRgba(color, 0.12),
    highlightBorder: hexToRgba(color, 0.48),
    highlightColor: color,
    highlightGlow: hexToRgba(color, 0.22),
  };
}

const CATEGORY_THEMES: CategoryTheme[] = [
  createCategoryTheme("#A78BFA"),
  createCategoryTheme("#34D399"),
  createCategoryTheme("#60A5FA"),
  createCategoryTheme("#FBBF24"),
  createCategoryTheme("#FB7185"),
  createCategoryTheme("#22D3EE"),
];

const SKILL_HIGHLIGHT_PALETTE = [
  "#A78BFA",
  "#22D3EE",
  "#34D399",
  "#FBBF24",
  "#FB7185",
  "#60A5FA",
];

function CategoryCard({
  category,
  categoryIndex,
  isVisible,
}: {
  category: SkillCategory;
  categoryIndex: number;
  isVisible: boolean;
}) {
  const theme = CATEGORY_THEMES[categoryIndex % CATEGORY_THEMES.length];
  const prefersReducedMotion = useReducedMotion();
  const [highlightedSkillIndex, setHighlightedSkillIndex] = useState(0);
  const skillCount = category.skills.length;

  useEffect(() => {
    if (!isVisible || prefersReducedMotion || skillCount <= 1) return;

    const intervalId = window.setInterval(() => {
      setHighlightedSkillIndex((current) => (current + 1) % skillCount);
    }, 900);

    return () => window.clearInterval(intervalId);
  }, [isVisible, prefersReducedMotion, skillCount]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
      style={{
        border: `1px solid ${theme.cardBorder}`,
        background: "rgba(13,20,40,0.9)",
      }}
      className="rounded-2xl overflow-hidden"
    >
      <div
        style={{
          background: theme.headerBg,
          borderBottom: `1px solid ${theme.cardBorder}`,
        }}
        className="px-5 py-4"
      >
        <h3
          style={{
            color: theme.label,
            fontFamily: "var(--font-space-grotesk), sans-serif",
          }}
          className="text-sm font-semibold tracking-widest uppercase"
        >
          {category.name}
        </h3>
      </div>
      <div className="p-5 flex flex-wrap gap-2">
        {category.skills.map((skill, skillIndex) => {
          const iconColor = ICON_COLORS[skill.icon] || theme.highlightColor;
          const activeIndex =
            skillCount > 0
              ? prefersReducedMotion
                ? 0
                : highlightedSkillIndex % skillCount
              : -1;
          const isHighlighted = skillIndex === activeIndex;
          const highlightColor =
            SKILL_HIGHLIGHT_PALETTE[
              (skillIndex + categoryIndex) % SKILL_HIGHLIGHT_PALETTE.length
            ];

          return (
            <div
              key={skill.id}
              style={{
                background: isHighlighted
                  ? hexToRgba(highlightColor, 0.12)
                  : "rgba(15,23,42,0.8)",
                borderColor: isHighlighted
                  ? hexToRgba(highlightColor, 0.52)
                  : "rgba(71,85,105,0.5)",
                borderWidth: "1px",
                borderStyle: "solid",
                color: isHighlighted ? highlightColor : "#94a3b8",
                boxShadow: isHighlighted
                  ? `0 0 18px ${hexToRgba(highlightColor, 0.2)}`
                  : "none",
                transform: isHighlighted ? "translateY(-1px)" : "translateY(0)",
                transition:
                  "background-color 250ms ease, border-color 250ms ease, color 250ms ease, box-shadow 250ms ease, transform 250ms ease",
                padding: "7px 14px",
                borderRadius: 99,
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12,
                fontWeight: 500,
                cursor: "default",
              }}
            >
              {skill.icon && (
                <i
                  className={skill.icon}
                  style={{
                    color: iconColor,
                    fontSize: 18,
                    opacity: 0.85,
                    filter: isHighlighted ? "brightness(1.15)" : "none",
                    transition: "filter 250ms ease",
                  }}
                />
              )}
              {skill.name}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function MarqueeRow({
  skills,
  categoryIndex,
  scrollReverse,
}: {
  skills: Skill[];
  categoryIndex: number;
  scrollReverse?: boolean;
}) {
  const theme = CATEGORY_THEMES[categoryIndex % CATEGORY_THEMES.length];
  const doubled = [...skills, ...skills];
  return (
    <div
      style={{
        overflow: "hidden",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          width: "max-content",
          animation: scrollReverse
            ? "marqueeReverse 32s linear infinite"
            : "marquee 28s linear infinite",
        }}
      >
        {doubled.map((skill, index) => (
          <div
            key={index}
            style={{
              background: "rgba(13,20,40,0.8)",
              borderColor: theme.cardBorder,
              borderWidth: "1px",
              borderStyle: "solid",
              color: "#94a3b8",
              padding: "10px 18px",
              borderRadius: 99,
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexShrink: 0,
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            {skill.icon && (
              <i
                className={skill.icon}
                style={{
                  color: ICON_COLORS[skill.icon] || theme.label,
                  fontSize: 22,
                }}
              />
            )}
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills({ data }: { data: SkillCategory[] }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  if (!data.length) return null;
  const categories = data.filter((category) => category.skills.length > 0);
  return (
    <section id="skills" ref={ref} className="py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-violet-400 text-sm tracking-widest mb-3">{`02.`}</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-heading">
            Technical Arsenal
          </h2>
          <p className="text-slate-400 mb-10 max-w-lg">
            Technologies I work with every day.
          </p>
        </motion.div>
      </div>
      <div className="space-y-4 mb-16">
          {categories.map((category, index) => (
          <div key={category.id}>
            <div className="max-w-6xl mx-auto px-6 md:px-16 mb-2">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{
                  color: CATEGORY_THEMES[index % CATEGORY_THEMES.length].label,
                }}
                className="text-xs font-mono tracking-widest uppercase"
              >
                {category.name}
              </motion.span>
            </div>
            <MarqueeRow
              skills={category.skills}
              categoryIndex={index}
              scrollReverse={index % 2 === 1}
            />
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-xs font-mono tracking-widest uppercase mb-6"
        >
          — skill breakdown
        </motion.p>
        <div className="grid md:grid-cols-3 gap-6">
        {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              categoryIndex={index}
              isVisible={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
