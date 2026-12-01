// All editable portfolio content lives here.
// Change text in this file; the layout and components pick it up automatically.

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  /** Short status note, e.g. "In development" or "Proof of concept". Optional. */
  status?: string;
  /** Time period, e.g. "2022 – 2024". Shown in the badge when there is no status. Optional. */
  period?: string;
  /** Shown when the code is not public. Optional. */
  note?: string;
  /** Public repository or demo. Optional. */
  repo?: string;
  /** Your role on the project. Optional. */
  role?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: "Alfredo Guerrero González",
  shortName: "Alfredo Guerrero",
  title: "Java & Oracle Developer",
  specialties: ["LLM Integration", "MCP", "REST APIs"],
  location: "San José, Costa Rica",
  /** Optional photo in /public. If the file doesn't exist, the Hero hides it. */
  photo: "/foto.jpg",
  summary:
    "I build reliable backend systems on Java and Oracle, and connect them to LLM agents through REST APIs and the Model Context Protocol.",

  seo: {
    title: "Alfredo Guerrero González — Java & Oracle Developer",
    description:
      "Java & Oracle developer in San José, Costa Rica. Oracle APEX, PL/SQL, ORDS, Spring Boot, Spring AI, MCP and LLM integration.",
  },

  about: [
    "I'm a software developer at Costa Rica's Office of the Comptroller General. I'm the sole developer of an institutional request-management system built on Oracle APEX and PL/SQL, with REST APIs (ORDS + OAuth2) and an AI agent layer.",
    "Before moving into development I spent 9 years in IT support. That work taught me to understand users before writing code — and it still shapes how I design workflows, permissions and error messages today.",
  ],

  projects: [
    {
      name: "SIGEF",
      tagline: "Institutional one-stop system for physical spaces, security procedures and services",
      description:
        "A single entry point for requesting and managing physical spaces, security procedures and services across the institution.",
      highlights: [
        "Two Oracle APEX 24.2 apps with 60+ pages and 35+ tables",
        "Business logic in PL/SQL with role-based workflows",
        "25+ automated email notifications",
        "ORDS REST API secured with OAuth2 and per-user permissions",
      ],
      tech: ["Oracle APEX", "PL/SQL", "ORDS", "OAuth2", "Oracle Database"],
      status: "In development & testing",
      role: "Sole developer",
      note: "Institutional project — code not public",
    },
    {
      name: "AI agent for SIGEF",
      tagline: "Proof-of-concept agent to query and manage SIGEF requests from Google Chat",
      description:
        "An agent that lets users query SIGEF and propose changes through chat; nothing is changed until a person confirms it.",
      highlights: [
        "MCP server in Python (FastMCP) exposing SIGEF operations as tools",
        "Spring Boot + Spring AI agent on Anthropic Claude with tool calling",
        "Human confirmation required before any write operation",
        "Google Chat integration through Cloud Pub/Sub",
      ],
      tech: ["Java", "Spring Boot", "Spring AI", "Anthropic Claude", "MCP", "Python", "FastMCP", "Google Cloud Pub/Sub"],
      status: "Proof of concept",
      role: "Sole developer",
      note: "Institutional project — code not public",
    },
    {
      name: "INFO-RH",
      tagline: "HR self-service portal for a client company",
      description:
        "A self-service portal where employees handle HR requests and information without going through manual paperwork.",
      highlights: [
        "Spring Boot REST backend secured with Spring Security + JWT",
        "Angular frontend",
        "Unit tests with JUnit 5 and Mockito",
        "Reproducible local environment with Docker Compose",
      ],
      tech: ["Java", "Spring Boot", "Spring Security", "JWT", "Angular", "JUnit 5", "Mockito", "Docker Compose"],
      role: "Team lead & backend lead",
      period: "2022 – 2024",
      repo: "https://github.com/alfredoa29/info-rh",
    },
    {
      name: "TalentBridge",
      tagline: "Android app for AI-assisted resume analysis and interview practice",
      description:
        "A mobile app that reviews resumes and runs practice interviews, backed by LLMs through Spring AI.",
      highlights: [
        "Android client in Kotlin with Jetpack Compose",
        "Spring Boot + PostgreSQL backend",
        "OpenAI and Anthropic models integrated via Spring AI",
      ],
      tech: ["Kotlin", "Jetpack Compose", "Spring Boot", "Spring AI", "PostgreSQL", "OpenAI", "Anthropic Claude"],
      role: "Team lead",
      period: "2025",
      repo: "https://github.com/alfredoa29/talentbridge",
    },
  ] satisfies Project[],

  skills: [
    { title: "Backend", items: ["Java", "Spring Boot", "Spring AI", "REST"] },
    { title: "Database", items: ["Oracle", "PL/SQL", "Oracle APEX", "ORDS", "PostgreSQL"] },
    { title: "AI & Integration", items: ["Anthropic Claude", "MCP", "Tool calling", "Google Chat", "Cloud Pub/Sub"] },
    { title: "Tools", items: ["Git", "Docker", "Linux", "Scrum"] },
  ] satisfies SkillGroup[],

  contact: {
    intro:
      "I'm open to conversations about backend, Oracle and LLM integration work. The fastest way to reach me is by email.",
    email: "alfredoaguerrero1@gmail.com",
    linkedin: "https://www.linkedin.com/in/alfredo-guerrero-gonzalez",
    github: "https://github.com/alfredoa29",
    cv: "/cv.pdf",
  },
};

export type Profile = typeof profile;
