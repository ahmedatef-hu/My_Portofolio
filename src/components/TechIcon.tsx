"use client";

import type { ComponentType } from "react";
import {
  SiBootstrap,
  SiCplusplus,
  SiDotnet,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { DiCss3Full, DiMsqlServer } from "react-icons/di";
import { RiOpenaiFill } from "react-icons/ri";
import {
  TbAccessible,
  TbApi,
  TbAppWindow,
  TbBrandCSharp,
  TbDatabase,
  TbDevices,
  TbLanguage,
  TbLayersLinked,
  TbMessageChatbot,
  TbPalette,
  TbRosetteDiscountCheck,
  TbRoute,
  TbShoppingBag,
  TbStack2,
  TbWorld,
} from "react-icons/tb";
import {
  FaBrain,
  FaChalkboardTeacher,
  FaCloudUploadAlt,
  FaCode,
  FaExchangeAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

interface TechIconSpec {
  icon: ComponentType<{
    className?: string;
    style?: React.CSSProperties;
    "aria-hidden"?: boolean;
  }>;
  color: string;
  darkColor?: string;
  shortLabel?: string;
}

const ICON_MAP: Record<string, TechIconSpec> = {
  // Backend & APIs
  "c#": { icon: TbBrandCSharp, color: "#512BD4", darkColor: "#A78BFA" },
  "asp.net core web api": {
    icon: SiDotnet,
    color: "#512BD4",
    darkColor: "#A78BFA",
    shortLabel: "ASP.NET Core",
  },
  "node.js": { icon: SiNodedotjs, color: "#16A34A", darkColor: "#4ADE80" },
  "express.js": { icon: SiExpress, color: "#161616", darkColor: "#F0EDE6" },
  express: { icon: SiExpress, color: "#161616", darkColor: "#F0EDE6" },
  "entity framework core": {
    icon: SiDotnet,
    color: "#6D28D9",
    darkColor: "#C4B5FD",
    shortLabel: "EF Core",
  },
  linq: { icon: FaCode, color: "#512BD4", darkColor: "#A78BFA" },
  "restful apis": { icon: TbApi, color: "#0F172A", darkColor: "#F0EDE6" },
  "jwt authentication": {
    icon: SiJsonwebtokens,
    color: "#C026D3",
    darkColor: "#E879F9",
    shortLabel: "JWT Auth",
  },
  jwt: { icon: SiJsonwebtokens, color: "#C026D3", darkColor: "#E879F9", shortLabel: "JWT" },
  "role-based access control (rbac)": {
    icon: FaShieldAlt,
    color: "#C81E2B",
    darkColor: "#FB7185",
    shortLabel: "RBAC",
  },
  automapper: { icon: FaExchangeAlt, color: "#BE185D", darkColor: "#F472B6" },
  swagger: { icon: SiSwagger, color: "#65A30D", darkColor: "#A3E635" },

  // Frontend & Design
  "react.js": { icon: SiReact, color: "#0284C7", darkColor: "#38BDF8" },
  react: { icon: SiReact, color: "#0284C7", darkColor: "#38BDF8" },
  "next.js": { icon: SiNextdotjs, color: "#111827", darkColor: "#F0EDE6" },
  typescript: { icon: SiTypescript, color: "#2563EB", darkColor: "#60A5FA" },
  "javascript (es6+)": {
    icon: SiJavascript,
    color: "#CA8A04",
    darkColor: "#FACC15",
    shortLabel: "JavaScript",
  },
  javascript: { icon: SiJavascript, color: "#CA8A04", darkColor: "#FACC15" },
  "tailwind css": { icon: SiTailwindcss, color: "#0891B2", darkColor: "#22D3EE" },
  html5: { icon: SiHtml5, color: "#EA580C", darkColor: "#FB923C" },
  css3: { icon: DiCss3Full, color: "#2563EB", darkColor: "#60A5FA" },
  bootstrap: { icon: SiBootstrap, color: "#7C3AED", darkColor: "#A78BFA" },
  "material ui (mui)": {
    icon: SiMui,
    color: "#0284C7",
    darkColor: "#38BDF8",
    shortLabel: "MUI",
  },
  "responsive design": {
    icon: TbDevices,
    color: "#0284C7",
    darkColor: "#38BDF8",
    shortLabel: "Responsive",
  },
  "responsive e-commerce ui": {
    icon: TbShoppingBag,
    color: "#E11D48",
    darkColor: "#FB7185",
    shortLabel: "E-Commerce UI",
  },
  "modern ui/ux": {
    icon: TbPalette,
    color: "#DB2777",
    darkColor: "#F472B6",
    shortLabel: "UI / UX",
  },
  "i18n (ar/en)": {
    icon: TbLanguage,
    color: "#2563EB",
    darkColor: "#60A5FA",
    shortLabel: "i18n AR/EN",
  },
  "accessibility ui": {
    icon: TbAccessible,
    color: "#0284C7",
    darkColor: "#38BDF8",
    shortLabel: "Accessibility",
  },

  // Databases
  "sql server": { icon: DiMsqlServer, color: "#DC2626", darkColor: "#F87171" },
  postgresql: { icon: SiPostgresql, color: "#3B82F6", darkColor: "#60A5FA" },
  mongodb: { icon: SiMongodb, color: "#16A34A", darkColor: "#4ADE80" },
  supabase: { icon: SiSupabase, color: "#059669", darkColor: "#34D399" },
  database: { icon: TbDatabase, color: "#0891B2", darkColor: "#22D3EE" },

  // Tools, Cloud & AI
  git: { icon: SiGit, color: "#EA580C", darkColor: "#FB923C" },
  github: { icon: SiGithub, color: "#111827", darkColor: "#F0EDE6" },
  vercel: { icon: SiVercel, color: "#111827", darkColor: "#F0EDE6" },
  "openrouter api": {
    icon: TbRoute,
    color: "#7C3AED",
    darkColor: "#A78BFA",
    shortLabel: "OpenRouter",
  },
  "openai api": {
    icon: RiOpenaiFill,
    color: "#059669",
    darkColor: "#34D399",
    shortLabel: "OpenAI API",
  },
  "ai integration": {
    icon: RiOpenaiFill,
    color: "#059669",
    darkColor: "#34D399",
    shortLabel: "AI Powered",
  },
  "ai chatbot integration": {
    icon: TbMessageChatbot,
    color: "#7C3AED",
    darkColor: "#C4B5FD",
    shortLabel: "AI Chatbot",
  },
  postman: { icon: SiPostman, color: "#EA580C", darkColor: "#FB923C" },
  "web app deployment": {
    icon: FaCloudUploadAlt,
    color: "#0284C7",
    darkColor: "#38BDF8",
    shortLabel: "Deployment",
  },
  python: { icon: SiPython, color: "#2563EB", darkColor: "#60A5FA" },

  // Competencies & Project Tags
  "problem-solving": { icon: FaBrain, color: "#C81E2B", darkColor: "#FB7185" },
  "data structures & algorithms (c++)": {
    icon: SiCplusplus,
    color: "#0284C7",
    darkColor: "#38BDF8",
  },
  leadership: { icon: FaUsers, color: "#0D9488", darkColor: "#2DD4BF" },
  "agile collaboration": { icon: FaUsers, color: "#2563EB", darkColor: "#60A5FA" },
  "presentation skills": { icon: FaChalkboardTeacher, color: "#D97706", darkColor: "#FBBF24" },
  "full-stack": {
    icon: TbStack2,
    color: "#C81E2B",
    darkColor: "#FB7185",
    shortLabel: "Full-Stack",
  },
  "full-stack web application": {
    icon: TbStack2,
    color: "#C81E2B",
    darkColor: "#FB7185",
    shortLabel: "Full-Stack App",
  },
  "frontend & backend": {
    icon: TbLayersLinked,
    color: "#0D9488",
    darkColor: "#2DD4BF",
    shortLabel: "Front & Back",
  },
  "web application": {
    icon: TbAppWindow,
    color: "#4F46E5",
    darkColor: "#818CF8",
    shortLabel: "Web App",
  },
  "production client project": {
    icon: TbRosetteDiscountCheck,
    color: "#059669",
    darkColor: "#34D399",
    shortLabel: "Client Build",
  },
};

const FALLBACK_SPEC: TechIconSpec = {
  icon: TbWorld,
  color: "#475569",
  darkColor: "#CBD5E1",
};

function getTechSpec(name: string): TechIconSpec {
  return ICON_MAP[name.trim().toLowerCase()] || FALLBACK_SPEC;
}

export function TechBrandIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const spec = getTechSpec(name);
  const Icon = spec.icon;
  return <Icon className={className} style={{ color: spec.color }} aria-hidden={true} />;
}

export function ProjectTechChip({
  name,
  compact = false,
}: {
  name: string;
  compact?: boolean;
}) {
  const spec = getTechSpec(name);
  const Icon = spec.icon;
  const label = spec.shortLabel || name;

  return (
    <span
      title={name}
      style={
        {
          "--chip-light": spec.color,
          "--chip-dark": spec.darkColor || spec.color,
        } as React.CSSProperties
      }
      className={`project-tech-chip group/chip inline-flex items-center rounded-full border font-poppins font-semibold transition-all duration-200 ${
        compact
          ? "gap-1.5 py-1 pl-1 pr-2.5 text-[10.5px] leading-none"
          : "gap-2 py-1.5 pl-1.5 pr-3.5 text-[11.5px] leading-none hover:-translate-y-0.5"
      }`}
    >
      <span
        className={`project-tech-chip__icon flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover/chip:scale-105 ${
          compact ? "h-[22px] w-[22px]" : "h-[27px] w-[27px]"
        }`}
      >
        <Icon
          className={compact ? "h-[13px] w-[13px]" : "h-[15px] w-[15px]"}
          aria-hidden={true}
        />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}
