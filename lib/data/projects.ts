/**
 * PROJECTS / CASE STUDIES
 * ------------------------------------------------------------------
 * The CV does not list individual client projects, so this ships
 * empty on purpose — nothing on bhavik.id is invented.
 *
 * When Bhavik is ready to publish case studies, add entries here and
 * a "Deployments" section will be trivial to wire into page.tsx
 * (the type below is already consumed nowhere until populated).
 */

export type Project = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  year: number;
  role: string;
  url?: string;
  repo?: string;
};

export const PROJECTS: Project[] = [];
