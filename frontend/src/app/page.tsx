// Load portfolio content on the server and pass it to each page section.
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Certificates from "@/components/sections/Certificates";
import Achievements from "@/components/sections/Achievements";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import {
  ApiError,
  fetchHero,
  fetchAbout,
  fetchContactSection,
  fetchSkills,
  fetchExperience,
  fetchProjects,
  fetchEducation,
  fetchCertificates,
  fetchAchievements,
  fetchTestimonials,
} from "@/lib/api";
import type {
  About as AboutData,
  ContactSection as ContactSectionData,
  HeroProfile,
} from "@/types/api";

// Keep optional sections usable when their API record is missing or unavailable.
async function safe<T>(label: string, promise: Promise<T>, fallback: T) {
  try {
    return await promise;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      console.warn(`${label} content is not configured yet.`);
      return fallback;
    }
    console.error(`Failed to load ${label}:`, error);
    return fallback;
  }
}

export default async function HomePage() {
  const [
    hero,
    about,
    contactSection,
    skills,
    experience,
    projects,
    education,
    certificates,
    achievements,
    testimonials,
  ] = await Promise.all([
    safe<HeroProfile | null>("hero", fetchHero(), null),
    safe<AboutData | null>("about", fetchAbout(), null),
    safe<ContactSectionData | null>("contact section", fetchContactSection(), null),
    safe("skills", fetchSkills(), []),
    safe("experience", fetchExperience(), []),
    safe("projects", fetchProjects(), []),
    safe("education", fetchEducation(), []),
    safe("certificates", fetchCertificates(), []),
    safe("achievements", fetchAchievements(), []),
    safe("testimonials", fetchTestimonials(), []),
  ]);

  return (
    <>
      <main id="main">
        {/* Section order: Hero -> About -> Skills -> Experience -> Projects
         -> Education → Certificates -> Achievements -> Testimonials -> Contact */}
        <Hero data={hero} />
        <About data={about} />
        <Skills data={skills} />
        <Experience data={experience} />
        <Projects data={projects} />
        <Education data={education} />
        <Certificates data={certificates} />
        <Achievements data={achievements} />
        <Testimonials data={testimonials} />
        <Contact data={contactSection} />
      </main>
    </>
  );
}
