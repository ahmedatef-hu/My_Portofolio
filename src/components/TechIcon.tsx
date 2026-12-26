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
  TbBrandCSharp,
  TbLanguage,
  TbRobot,
  TbShoppingBag,
  TbWorld,
} from "react-icons/tb";
import {
  FaBrain,
  FaChalkboardTeacher,
  FaCloudUploadAlt,
  FaCode,
  FaDatabase,
  FaExchangeAlt,
  FaMobileAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

interface TechIconSpec {
  icon: ComponentType<{ className?: string; style?: React.CSSProperties; "aria-hidden"?: boolean }>;
  color: string;
}

const ICON_MAP: Record<string, TechIconSpec> = {
  // Backend
  "c#": { icon: TbBrandCSharp, color: "#512BD4" },
  "asp.net core web api": { icon: SiDotnet, color: "#512BD4" },
  "node.js": { icon: SiNodedotjs, color: "#339933" },
  "express.js": { icon: SiExpress, color: "#161616" },
  express: { icon: SiExpress, color: "#161616" },
  "entity framework core": { icon: SiDotnet, color: "#512BD4" },
  linq: { icon: FaCode, color: "#512BD4" },
  "restful apis": { icon: TbApi, color: "#161616" },
  "jwt authentication": { icon: SiJsonwebtokens, color: "#D63AFF" },
  jwt: { icon: SiJsonwebtokens, color: "#D63AFF" },
  "role-based access control (rbac)": { icon: FaShieldAlt, color: "#C81E2B" },
  automapper: { icon: FaExchangeAlt, color: "#BE185D" },
  swagger: { icon: SiSwagger, color: "#85EA2D" },

  // Frontend
  "react.js": { icon: SiReact, color: "#00B4D8" },
  react: { icon: SiReact, color: "#00B4D8" },
  "next.js": { icon: SiNextdotjs, color: "#161616" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  "javascript (es6+)": { icon: SiJavascript, color: "#D4A017" },
  javascript: { icon: SiJavascript, color: "#D4A017" },
  "tailwind css": { icon: SiTailwindcss, color: "#06B6D4" },
  html5: { icon: SiHtml5, color: "#E34F26" },
  css3: { icon: DiCss3Full, color: "#1572B6" },
  bootstrap: { icon: SiBootstrap, color: "#7952B3" },
  "material ui (mui)": { icon: SiMui, color: "#007FFF" },
  "responsive design": { icon: FaMobileAlt, color: "#161616" },
  "responsive e-commerce ui": { icon: TbShoppingBag, color: "#C81E2B" },
  "modern ui/ux": { icon: FaMobileAlt, color: "#C81E2B" },
  "i18n (ar/en)": { icon: TbLanguage, color: "#2563EB" },
  "accessibility ui": { icon: TbAccessible, color: "#0EA5E9" },

  // Databases
  "sql server": { icon: DiMsqlServer, color: "#CC2927" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  supabase: { icon: SiSupabase, color: "#3ECF8E" },
  database: { icon: FaDatabase, color: "#334155" },

  // Tools, Cloud & AI
  git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub, color: "#161616" },
  vercel: { icon: SiVercel, color: "#161616" },
  "openrouter api": { icon: TbRobot, color: "#6366F1" },
  "openai api": { icon: RiOpenaiFill, color: "#10A37F" },
  "ai integration": { icon: RiOpenaiFill, color: "#10A37F" },
  "ai chatbot integration": { icon: TbRobot, color: "#6366F1" },
  postman: { icon: SiPostman, color: "#FF6C37" },
  "web app deployment": { icon: FaCloudUploadAlt, color: "#0284C7" },
  python: { icon: SiPython, color: "#3776AB" },

  // Core Competencies & Project Meta
  "problem-solving": { icon: FaBrain, color: "#C81E2B" },
  "data structures & algorithms (c++)": { icon: SiCplusplus, color: "#00599C" },
  leadership: { icon: FaUsers, color: "#0F766E" },
  "agile collaboration": { icon: FaUsers, color: "#2563EB" },
  "presentation skills": { icon: FaChalkboardTeacher, color: "#D97706" },
  "full-stack": { icon: TbWorld, color: "#161616" },
  "full-stack web application": { icon: TbWorld, color: "#161616" },
  "frontend & backend": { icon: TbWorld, color: "#161616" },
  "web application": { icon: TbWorld, color: "#161616" },
  "production client project": { icon: FaShieldAlt, color: "#059669" },
};

export function TechBrandIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const key = name.trim().toLowerCase();
  const spec = ICON_MAP[key] || { icon: FaCode, color: "#161616" };
  const Icon = spec.icon;
  return <Icon className={className} style={{ color: spec.color }} aria-hidden={true} />;
}
