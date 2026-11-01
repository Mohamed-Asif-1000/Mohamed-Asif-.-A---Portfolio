export interface HeroProfile {
  id: number;
  name: string;
  roles: string[];
  bio_short: string;
  profile_image: string | null;
  is_available: boolean;
  github_url: string;
  linkedin_url: string;
  leetcode_url: string;
  email: string;
  location: string;
}

export interface About {
  id: number;
  heading: string;
  description: string;
  years_of_experience: number;
  projects_completed: number;
  certification_count: number;
}

export interface ContactSection {
  id: number;
  heading: string;
  description: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  location: string;
}

export interface Skill {
  id: number;
  category: number;
  name: string;
  proficiency: number;
  icon: string;
  order: number;
}

export interface SkillCategory {
  id: number;
  name: string;
  order: number;
  skills: Skill[];
}

export interface Experience {
  id: number;
  company: string;
  company_logo: string | null;
  role: string;
  employment_type: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  technologies: string[];
  location: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  thumbnail: string | null;
  github_url: string;
  live_url: string;
  technologies: string[];
  is_featured: boolean;
  order: number;
  case_study_problem: string;
  case_study_approach: string;
  case_study_challenges: string;
  case_study_outcome: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: number;
  end_year: number | null;
  is_current: boolean;
  cgpa: string | null;
  description: string;
  order: number;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  category: string;
  issue_date: string;
  expiry_date: string | null;
  credential_url: string;
  certificate_image: string | null;
  order: number;
}

export interface Achievement {
  id: number;
  icon: string;
  label: string;
  count: number;
  suffix: string;
  order: number;
}

export interface Testimonial {
  id: number;
  name: string;
  designation: string;
  company: string;
  quote: string;
  avatar: string | null;
  linkedin_url: string;
  order: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  // Hidden field used to catch basic form-filling bots.
  website?: string;
}

export interface ContactResponse {
  message: string;
}

export interface ResumeRequestPayload {
  email: string;
  website?: string;
}

export interface ResumeRequestResponse {
  message: string;
}

export interface AssistantResponse {
  answer: string;
}

export interface AssistantError {
  detail: string;
}
