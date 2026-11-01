import type {
  HeroProfile,
  About,
  ContactSection,
  SkillCategory,
  Experience,
  Project,
  Education,
  Certificate,
  Achievement,
  Testimonial,
  ContactPayload,
  ContactResponse,
  ResumeRequestPayload,
  ResumeRequestResponse,
  AssistantResponse,
} from "@/types/api";

// Use the local Django API unless the environment provides another URL.
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
if (!apiUrl && process.env.NODE_ENV === "production") {
  throw new Error("NEXT_PUBLIC_API_URL is required in production");
}

export const API_BASE = (apiUrl || "http://127.0.0.1:8000/api").replace(
  /\/$/,
  "",
);

export const API_ORIGIN = API_BASE.replace(/\/api$/, "");
const cmsRevalidateSeconds = process.env.NODE_ENV === "development" ? 0 : 60;

export function resolveMediaUrl(path: string | null | undefined) {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function cloudinaryImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return src.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto,w_${width},c_limit/`,
  );
}

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, body: unknown) {
    super(`Request failed (${status})`);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

// Keep response parsing and API errors consistent across requests.
async function getJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);
  if (!response.ok) {
    const text = await response.text();
    let body: unknown = text;
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }
    throw new ApiError(response.status, body);
  }
  return (await response.json()) as T;
}

function get<T>(path: string): Promise<T> {
  return getJSON<T>(path, {
    next: { revalidate: cmsRevalidateSeconds },
    signal: AbortSignal.timeout(15000),
  });
}

export function fetchHero() {
  return get<HeroProfile>("/hero/");
}

export function fetchAbout() {
  return get<About>("/about/");
}

export function fetchContactSection() {
  return get<ContactSection>("/contact-section/");
}

export function fetchSkills() {
  return get<SkillCategory[]>("/skills/");
}

export function fetchExperience() {
  return get<Experience[]>("/experience/");
}

// Pass a technology name to return only matching projects.
export function fetchProjects(tech?: string) {
  const query = tech ? `?tech=${encodeURIComponent(tech)}` : "";
  return get<Project[]>(`/projects/${query}`);
}

export function fetchEducation() {
  return get<Education[]>("/education/");
}

// Pass a category to return only matching certificates.
export function fetchCertificates(category?: string) {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  return get<Certificate[]>(`/certificates/${query}`);
}

export function fetchAchievements() {
  return get<Achievement[]>("/achievements/");
}

export function fetchTestimonials() {
  return get<Testimonial[]>("/testimonials/");
}

// Submit the contact form to Django.
export async function sendContact(
  data: ContactPayload,
): Promise<ContactResponse> {
  return getJSON<ContactResponse>("/contact/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
}

export async function sendResumeRequest(
  data: ResumeRequestPayload,
): Promise<ResumeRequestResponse> {
  return getJSON<ResumeRequestResponse>("/resume/request/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
}

// Ask the assistant a question about the portfolio.
export async function askAssistant(
  question: string,
): Promise<AssistantResponse> {
  return getJSON<AssistantResponse>("/assistant/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
    cache: "no-store",
    signal: AbortSignal.timeout(45000),
  });
}
