import type { ProjectType } from "@/types";

export const projects: ProjectType[] = [
  {
    imgSrc: "/varitva.png",
    width: 1312,
    height: 746,
    title: "Varitva",
    description:
      "AI voice and chat agents that handle inbound and outbound customer conversations across languages and channels, and hand over to a person when needed.",
    tags: ["Next.js", "React", "Vercel"],
    projectLink: "https://www.varitva.com/",
  },
  {
    imgSrc: "/project1.png",
    width: 1279,
    height: 800,
    title: "CultureNOW",
    description:
      "A “museum without walls” that maps public art and architecture, with detailed pages for artworks and artists.",
    tags: ["Next.js", "React", "Vercel"],
    projectLink: "https://culturenow.org/",
  },
  {
    imgSrc: "/SikhTrust.png",
    width: 1894,
    height: 909,
    title: "Global Sikh Charitable Trust",
    description:
      "A charity’s home online, presenting its seva initiatives and taking donations through Razorpay.",
    tags: ["Razorpay", "Responsive UI"],
    projectLink: "https://globalsikhcharity.in/",
  },
  {
    imgSrc: "/project5.png",
    width: 1899,
    height: 895,
    title: "Diriyah",
    description:
      "A multilingual destination website for Diriyah in Saudi Arabia, with editor-managed content and dynamic pages powered by Sitecore.",
    tags: ["Sitecore", "CMS", "Multilingual"],
    projectLink: "https://www.diriyah.sa/en",
  },
];

// Average API response time in ms, before and after the MongoDB work.
export const responseTime = { before: 94, after: 26 };

export const job = {
  title: "Full Stack Developer",
  place: "Frisson Devhub, Noida",
  period: "August 2024 to now",
  note: "Promoted from intern",
  points: [
    {
      title: "Shipped",
      desc: "More than 8 production web apps, from database schema to finished interface.",
    },
    {
      title: "Built and documented",
      desc: "More than 25 REST APIs, with Swagger docs so other developers can pick them up.",
    },
    {
      title: "Connected",
      desc: "Meta Ads and Google Ads to the in-house CRM, so each user sees their latest leads without leaving it.",
    },
    {
      title: "Secured",
      desc: "Stripe and Razorpay payments, plus sign-in and role-based access with JWT and OAuth.",
    },
  ],
};

export const degree = {
  title: "B.Tech, Computer Science",
  place: "Delhi Technical Campus",
  period: "2019 to 2023",
  note: "CGPA 8.26 out of 10",
};

export const skills = [
  {
    title: "Front end",
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "Material UI", "Chakra UI", "Bootstrap"],
  },
  {
    title: "Back end",
    tools: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "OAuth", "JWT"],
  },
  {
    title: "Content and payments",
    tools: ["Strapi", "Sitecore", "Stripe", "Razorpay", "Meta Ads", "Google Ads"],
  },
  {
    title: "Workflow",
    tools: ["Docker", "Git", "GitHub", "Swagger", "Postman", "Jira", "DBeaver"],
  },
];
