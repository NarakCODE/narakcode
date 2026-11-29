import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "narak-ui",
    title: "NarakUI",
    period: {
      start: "11.2026",
    },
    link: "https://ui.narakcode.dev/docs",
    skills: [
      "Design System",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Radix UI",
      "shadcn Registry",
      "Fumadocs",
    ],
    description: `NarakUI is our Design System: the components, tokens, icons, and guidelines used to build NarakUI products.
- Accessible React 19 and TypeScript components built on Radix UI and ui-sdk primitives
- Styled with Tailwind CSS v4 on high-contrast semantic color and typography tokens
- Distributed via the public shadcn registry (\`@narakui\`) with CLI install and AI quick-start prompts
- Interactive documentation with live component examples, source code, and props tables
`,
    logo: "/images/project-logos/narakui.svg",
    isExpanded: true,
  },
  {
    id: "kbach-studio",
    title: "Kbach Studio",
    period: {
      start: "08.2025",
    },
    link: "https://kbach-studio-snowy.vercel.app/",
    skills: [
      "Web Application",
      "React",
      "TypeScript",
      "WebGL",
      "Canvas API",
      "Tailwind CSS",
      "Vite",
      "HeroUI",
      "Vercel",
    ],
    description: `Turn images into tactile textures locally in your browser.
- Real-time WebGL shader pipeline with instant parameter adjustments
- 20+ tactile texture presets (Risograph, Bitgrain, Cobalt Grain, Glyphfield, Linepress, etc.)
- Full-resolution offscreen export (PNG, WebP, JPEG) matching source dimensions
- 100% private and client-side GPU processing with zero server uploads
`,
    logo: "/images/project-logos/kbach-studio.svg",
    isExpanded: true,
  },
]
