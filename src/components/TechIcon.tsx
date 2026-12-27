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
  SiOpenrouter,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiScrumalliance,
  SiSharp,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { DiCss3, DiMsqlServer } from "react-icons/di";
import { RiOpenaiFill } from "react-icons/ri";
import {
  TbAccessible,
  TbApi,
  TbAppWindow,
  TbBinaryTree2,
  TbDatabase,
  TbDatabaseCog,
  TbDevices,
  TbLanguage,
  TbLayersLinked,
  TbMessageChatbot,
  TbPalette,
  TbRosetteDiscountCheck,
  TbShoppingBag,
  TbStack2,
  TbUserStar,
  TbWorld,
} from "react-icons/tb";
import {
  FaBrain,
  FaChalkboardTeacher,
  FaCloudUploadAlt,
  FaProjectDiagram,
  FaShieldAlt,
} from "react-icons/fa";

interface TechIconSpec {
  icon: ComponentType<{
    className?: string;
    style?: React.CSSProperties;
    "aria-hidden"?: boolean;
  }>;
  color: string;
  darkColor?: string;
  bg?: string;
  shortLabel?: string;
  radius?: string;
}

const ICON_MAP: Record<string, TechIconSpec> = {
  // Backend & APIs
  "c#": { icon: SiSharp, color: "#512BD4", darkColor: "#A78BFA" },
  "asp.net core web api": {
    icon: SiDotnet,
    color: "#512BD4",
    darkColor: "#A78BFA",
    shortLabel: "ASP.NET Core",
  },
  "node.js": { icon: SiNodedotjs, color: "#339933", darkColor: "#4ADE80" },
  "express.js": { icon: SiExpress, color: "#111111", darkColor: "#F0EDE6" },
  express: { icon: SiExpress, color: "#111111", darkColor: "#F0EDE6" },
  "entity framework core": {
    icon: TbDatabaseCog,
    color: "#512BD4",
    darkColor: "#C4B5FD",
    shortLabel: "EF Core",
  },
  linq: { icon: TbBinaryTree2, color: "#512BD4", darkColor: "#A78BFA" },
  "restful apis": { icon: TbApi, color: "#0F172A", darkColor: "#F0EDE6" },
  "jwt authentication": {
    icon: SiJsonwebtokens,
    color: "#D63AFF",
    darkColor: "#E879F9",
    shortLabel: "JWT Auth",
  },
  jwt: { icon: SiJsonwebtokens, color: "#D63AFF", darkColor: "#E879F9", shortLabel: "JWT" },
  "role-based access control (rbac)": {
    icon: FaShieldAlt,
    color: "#C81E2B",
    darkColor: "#FB7185",
    shortLabel: "RBAC",
  },
  automapper: { icon: FaProjectDiagram, color: "#BE185D", darkColor: "#F472B6" },
  swagger: {
    icon: SiSwagger,
    color: "#65A30D",
    darkColor: "#85EA2D",
  },

  // Frontend & Design
  "react.js": { icon: SiReact, color: "#0891B2", darkColor: "#61DAFB" },
  react: { icon: SiReact, color: "#0891B2", darkColor: "#61DAFB" },
  "next.js": { icon: SiNextdotjs, color: "#000000", darkColor: "#F0EDE6" },
  typescript: { icon: SiTypescript, color: "#3178C6", darkColor: "#60A5FA" },
  "javascript (es6+)": {
    icon: SiJavascript,
    color: "#F7DF1E",
    darkColor: "#F7DF1E",
    bg: "#161616",
    radius: "4px",
    shortLabel: "JavaScript",
  },
  javascript: {
    icon: SiJavascript,
    color: "#F7DF1E",
    darkColor: "#F7DF1E",
    bg: "#161616",
    radius: "4px",
  },
  "tailwind css": { icon: SiTailwindcss, color: "#06B6D4", darkColor: "#38BDF8" },
  html5: { icon: SiHtml5, color: "#E34F26", darkColor: "#FB923C" },
  css3: { icon: DiCss3, color: "#1572B6", darkColor: "#60A5FA" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3", darkColor: "#A78BFA" },
  "material ui (mui)": {
    icon: SiMui,
    color: "#007FFF",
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
  "sql server": { icon: DiMsqlServer, color: "#CC2927", darkColor: "#F87171" },
  postgresql: { icon: SiPostgresql, color: "#4169E1", darkColor: "#60A5FA" },
  mongodb: { icon: SiMongodb, color: "#47A248", darkColor: "#4ADE80" },
  supabase: { icon: SiSupabase, color: "#3ECF8E", darkColor: "#34D399" },
  database: { icon: TbDatabase, color: "#0891B2", darkColor: "#22D3EE" },

  // Tools, Cloud & AI
  git: { icon: SiGit, color: "#F05032", darkColor: "#FB923C" },
  github: { icon: SiGithub, color: "#181717", darkColor: "#F0EDE6" },
  vercel: { icon: SiVercel, color: "#000000", darkColor: "#F0EDE6" },
  "openrouter api": {
    icon: SiOpenrouter,
    color: "#6467F2",
    darkColor: "#A5B4FC",
    shortLabel: "OpenRouter",
  },
  "openai api": {
    icon: RiOpenaiFill,
    color: "#10A37F",
    darkColor: "#34D399",
    shortLabel: "OpenAI API",
  },
  "ai integration": {
    icon: RiOpenaiFill,
    color: "#10A37F",
    darkColor: "#34D399",
    shortLabel: "AI Powered",
  },
  "ai chatbot integration": {
    icon: TbMessageChatbot,
    color: "#7C3AED",
    darkColor: "#C4B5FD",
    shortLabel: "AI Chatbot",
  },
  postman: { icon: SiPostman, color: "#FF6C37", darkColor: "#FB923C" },
  "web app deployment": {
    icon: FaCloudUploadAlt,
    color: "#0284C7",
    darkColor: "#38BDF8",
    shortLabel: "Deployment",
  },
  python: { icon: SiPython, color: "#3776AB", darkColor: "#60A5FA" },

  // Core Competencies & Project Tags
  "problem-solving": { icon: FaBrain, color: "#C81E2B", darkColor: "#FB7185" },
  "data structures & algorithms (c++)": {
    icon: SiCplusplus,
    color: "#00599C",
    darkColor: "#60A5FA",
  },
  leadership: { icon: TbUserStar, color: "#0D9488", darkColor: "#2DD4BF" },
  "agile collaboration": {
    icon: SiScrumalliance,
    color: "#009FDA",
    darkColor: "#38BDF8",
  },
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
  return (
    <Icon
      className={className}
      style={{
        color: spec.color,
        ...(spec.bg ? { backgroundColor: spec.bg, borderRadius: spec.radius || "3px" } : {}),
      }}
      aria-hidden={true}
    />
  );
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
          style={
            spec.bg ? { backgroundColor: spec.bg, borderRadius: spec.radius || "3px" } : undefined
          }
          aria-hidden={true}
        />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}
