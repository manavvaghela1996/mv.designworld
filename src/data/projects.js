/**
 * Portfolio slots.
 * These are editable placeholders, not completed case studies.
 * Replace copy, year, role, tools, and images when real work is available.
 *
 * Portrait: public/assets/manav-profile.png
 * Project images: public/assets/projects/project-01.jpg ... project-08.jpg
 */

const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

export const projects = [
  {
    number: "01",
    slug: "brand-identity",
    title: "Branding",
    category: "Branding",
    year: "",
    placeholder: true,
    layout: "featured",
    image: asset("assets/projects/project-01.jpg"),
    imageAlt: "Placeholder for a branding project",
    summary:
      "An open slot for a branding project. Replace this copy, the year, and the image when the work is ready.",
    overview:
      "This page is a placeholder for a branding case study. Add the real overview, role, tools, and images in src/data/projects.js.",
    role: "",
    tools: [],
    gallery: [],
  },
  {
    number: "02",
    slug: "mobile-app-ui",
    title: "Mobile App Design",
    category: "Mobile App Design",
    year: "",
    placeholder: true,
    layout: "landscape",
    image: asset("assets/projects/project-06.jpg"),
    imageAlt: "Placeholder for a mobile app UI project",
    summary:
      "An open slot for a mobile interface. Add flows, screens, and notes when a real project is ready.",
    overview:
      "This page is a placeholder for a mobile app UI case study. Add the real overview, role, tools, and images in src/data/projects.js.",
    role: "",
    tools: [],
    gallery: [],
  },
  {
    number: "03",
    slug: "web-design",
    title: "Web Design",
    category: "Web Design",
    year: "",
    placeholder: true,
    layout: "full",
    image: asset("assets/projects/project-07.jpg"),
    imageAlt: "Placeholder for a web design project",
    summary:
      "An open slot for a website or digital layout. Point the image path at the final key visual.",
    overview:
      "This page is a placeholder for a web design case study. Add the real overview, role, tools, and images in src/data/projects.js.",
    role: "",
    tools: [],
    gallery: [],
  },
  {
    number: "04",
    slug: "packaging",
    title: "Packaging",
    category: "Packaging",
    year: "",
    placeholder: true,
    layout: "reverse",
    image: asset("assets/projects/project-04.jpg"),
    imageAlt: "Placeholder for a packaging project",
    summary:
      "An open slot for packaging design work. Add the final packaging visuals and project details.",
    overview:
      "This page is a placeholder for a packaging case study. Add the real overview, role, tools, and images in src/data/projects.js.",
    role: "",
    tools: [],
    gallery: [],
  },
  {
    number: "05",
    slug: "social-media-design",
    title: "Social Media Designing",
    category: "Social Media Designing",
    year: "",
    placeholder: true,
    layout: "wide",
    image: asset("assets/projects/project-03.jpg"),
    imageAlt: "Placeholder for a social media design project",
    summary:
      "An open slot for social and campaign visuals. Swap in the real series when assets are available.",
    overview:
      "This page is a placeholder for a social media design case study. Add the real overview, role, tools, and images in src/data/projects.js.",
    role: "",
    tools: [],
    gallery: [],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getNeighbors(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
