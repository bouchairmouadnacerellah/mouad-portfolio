// ✏️ Edit everything here. No code knowledge needed.
export const PROFILE = {
  name: "Bouchair Mouad Nacerellah",
  fullName: "Bouchair Mouad Nacerellah",
  location: "Annaba, Algeria",
  email: "bouchairmouadnacerellah@gmail.com",
  cv: "/Mouad_CV.pdf",
  linkedin: "https://www.linkedin.com/in/mouad-nacer-ellah-bouchair-2b57b940a/",
  github: "https://github.com/bouchairmouadnacerellah",
  photo: "/photo.jpg",
};

export const NAV = ["About", "Skills", "Projects", "Education", "Experience", "Contact"];
export const ROLES = ["AI Engineering Student", "Full-Stack Developer", "AI Enthusiast"];

// Matches your CV exactly. Add more here only if you can back them up (e.g. "Java", "C", "SQL", "Linux").
export const SKILLS: Record<string, string[]> = {
  Programming: ["Python", "JavaScript", "TypeScript"],
  Frontend: ["React", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  "Backend & Databases": ["Python", "FastAPI", "REST APIs", "PostgreSQL", "Supabase"],
  "Artificial Intelligence": ["LLM integration", "AI chatbots", "RAG", "AI reasoning", "Contextual memory", "AI-powered applications", "Computer vision concepts"],
  Mobile: ["Capacitor", "Android integration"],
  Tools: ["Git", "GitHub", "VS Code", "Docker", "Vercel"],
};
export const LANGUAGES = "Arabic (native) · French (conversational) · English (advanced)";

export interface Project {
  id: "fahamni" | "finduni"; logo: string;
  name: string; tagline: string; description: string;
  features: string[]; tech: string[];
  live: string; repo: string; // empty repo => disabled "Source coming soon"
  image?: string; // optional: put a screenshot in /public and set e.g. "/fahamni.png"
}

export const PROJECTS: Project[] = [
  {
    id: "fahamni", logo: "/fahamni-icon.png", name: "FAHAMNI", tagline: "Apprendre avec DAWLA AI",
    description: "An AI-powered educational platform for university students: course and resource organization, academic planning tools and intelligent student assistance. Designed and developed as a full-stack product with a modern responsive interface.",
    features: ["AI student assistant (DAWLA AI)", "PDF and document intelligence", "Course and resource organization", "Academic planning tools", "Pomodoro productivity", "Responsive, student-focused interface"],
    tech: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Python", "FastAPI", "Supabase", "PostgreSQL", "Vercel"],
    live: "https://fahamni-ruddy.vercel.app",
    repo: "https://github.com/bouchairmouadnacerellah/FAHAMNI",
  },
  {
    id: "finduni", logo: "/finduni-icon.png", name: "FindUni", tagline: "Find the right specialization and university",
    // NOTE: if FindUni is actually your lost-and-found app, change this block (see README).
    description: "An independent university guidance platform that helps students explore suitable academic specializations and universities by analyzing academic profiles, averages, interests and aptitudes, with intelligent recommendation support.",
    features: ["Academic profile and average analysis", "Interests and aptitudes matching", "Intelligent recommendations", "Web and mobile application (Capacitor + Android)"],
    tech: ["React", "TypeScript", "Python", "FastAPI", "Supabase", "PostgreSQL", "Tailwind CSS", "Capacitor", "Android"],
    live: "https://find-uni-lac.vercel.app",
    repo: "https://github.com/bouchairmouadnacerellah/FindUni",
  },
];

export const DAWLA = "The intelligent assistant integrated into FAHAMNI: conversational interaction, contextual support, reasoning and document/PDF assistance, built on LLM integration, RAG and contextual memory.";

export const EDUCATION = [
  { title: "Engineering Studies in Computer Science, Artificial Intelligence", meta: "2026–present · 3rd year · Badji Mokhtar University, Annaba, Algeria. Five-year engineering curriculum.", current: true },
  { title: "Scientific Baccalaureate", meta: "2024 · Lycée 18 Février, Algeria · Final grade 14.92/20", current: false },
];

export const SERVICES = [
  { title: "AI Development", text: "Exploring LLM integration, AI assistants and document intelligence through FAHAMNI and DAWLA AI." },
  { title: "Full-Stack Development", text: "Connecting thoughtful React interfaces with APIs, authentication and databases." },
  { title: "Intelligent Web Applications", text: "Building student-focused tools that make learning and campus life simpler." },
  { title: "Software Engineering", text: "Turning problems into maintainable software through iteration and collaboration." },
];

export const ACTIVITIES = [
  { title: "Academic projects", text: "Applying coursework to real student needs through FAHAMNI, FindUni and ongoing exploration." },
  { title: "Team collaboration", text: "Sharing ideas, communicating clearly and working through technical decisions together." },
  { title: "Technical problem-solving", text: "Breaking complex questions into smaller steps, testing assumptions and improving solutions." },
  { title: "University student representative (class delegate)", text: "Represent student concerns and facilitate communication between students, professors and academic staff, following up on timetables and academic organization." },
];
