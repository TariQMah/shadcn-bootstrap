import { components } from "./catalog";
import { skills } from "./skills";

export interface NavItem {
  title: string;
  href: string;
  status?: string;
}

export const gettingStarted: NavItem[] = [
  { title: "Introduction", href: "/docs/" },
  { title: "Installation", href: "/docs/installation/" },
  { title: "Migrate from shadcn/ui", href: "/docs/migration/" },
  { title: "Theming", href: "/docs/theming/" },
  { title: "Dark mode", href: "/docs/dark-mode/" },
  { title: "CLI", href: "/docs/cli/" },
  { title: "Changelog", href: "/docs/changelog/" },
  { title: "AI", href: "/docs/ai/" },
  { title: "Theme generator", href: "/themes/" },
];

export const frameworkNav: NavItem[] = [
  { title: "React", href: "/docs/frameworks/react/" },
  { title: "Next.js", href: "/docs/frameworks/next/" },
  { title: "Vue", href: "/docs/frameworks/vue/" },
  { title: "Angular", href: "/docs/frameworks/angular/" },
];

export const componentNav: NavItem[] = [
  { title: "Overview", href: "/docs/components/" },
  ...components.map((c) => ({ title: c.title, href: `/docs/components/${c.name}/`, status: c.status })),
];

/** One page per agent skill. Not in the sidebar (the AI page lists them), but in search. */
export const skillNav: NavItem[] = skills.map((s) => ({ title: `Skill: ${s.name}`, href: s.page }));

export const allPages: NavItem[] = [...gettingStarted, ...frameworkNav, ...componentNav, ...skillNav];
