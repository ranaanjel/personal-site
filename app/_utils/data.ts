export const Tag = [
  "business",
  "software",
  "hardware",
  "product",
  "saas",
  "productivity",
  "rant",
  "resources",
];

export const BlogData = [
  {
    date: "15/05/2026",
    title: "important weblinks for builders ",
    link: "/blogs/weblink",
    tag: "resources",
  },
];

export const PursuitData: {
  value: string;
  year: number;
  active: boolean;
  emoji: string;
}[] = [
  {
    value: "lifting / calesthenics",
    year: 5,
    active: true,
    emoji: "🏋️",
  },
  {
    value: "building softwares",
    year: 3,
    active: true,
    emoji: "💻",
  },
  {
    value: "tinkering with hardwares",
    year: 1,
    active: true,
    emoji: "📟",
  },
  {
    value: "sketching",
    year: 7,
    active: false,
    emoji: "✏️",
  },
];

export const ProjectData: {
  imgSrc: string;
  header: string;
  liveLink: string;
  github?: string;
  description: string;
  tags: string[];
}[] = [
  {
    imgSrc: "/figma.png",
    header: "PWA e-commerce delivery app",
    liveLink:
      "https://www.figma.com/design/g9hU0sR02bwOyJsaFF3QRT/application-pwa?node-id=35-2&t=ACZFfLMfCXynZiJy-1",
    github: "https://github.com/ranaanjel/ecommerce-pwa",
    description:
      "Had to take down, it was costing me $100 per month with few users, there is a figma link though",
    tags: ["MongoDB", "Figma", "React", "Nodejs", "Websocket", "Nextjs", "Sqlite", "AWS"],
  },
  {
    imgSrc: "/automention.gif",
    header: "Obsidian Plugin",
    liveLink: "",
    github: "https://github.com/ranaanjel/obsdn-plug-mention-link",
    description: "Replicating the notion's link mention",
    tags: ["Typescript", "Linux commands", "local-development"],
  },
  {
    imgSrc: "/qc.png",
    header: "Landing page for quikcrats",
    liveLink: "https://www.quikcrats.com",
    github: "https://github.com/ranaanjel/landing-page-qc",
    description: "Single SPA for our target customers",
    tags: ["Typescript", "Nextjs", "Cloudflare"],
  },
];

export const milestone2026 = [
  { value: "finishing web development cohort & devops cohort", completed: true },
  { value: "fitness : muscle up", completed: true },
  { value: "finishing web 3 cohort", completed: false },
  { value: "starting a saas and generating $1000 MRR", completed: false },
  { value: "fitness : hspu", completed: false },
  { value: "refractive surgery", completed: false },
  { value: "going on a trek", completed: false },
  {
    value: "generating ₹70k revenue per from brick & mortar businesses",
    completed: false,
  },
  {
    value: "Paying off the debt, took for business",
    completed: false,
  },
];
export const update2026: { date: string; value: string; link?: string }[] = [
  { date: "feb 20", value: "Finished Android Repairing Course" },
  {
    date: "may 15",
    value: "Built a10z.dev",
  },
  {
    date: "jun 30",
    value: "resigned from quikcrats, to build something meaning in tech",
  },
  {
    date: "aug 17",
    value: "finished my web-dev cohort & devops cohort, now starting web3 cohort",
  },
  {
    date: "sep 20",
    value: "created a saas landing page - kleoslabs.org",
    link: "https://kleoslabs.org",
  },
  {
    date: "dec 2",
    value:
      "created the brick & mortar landing page and opened it for franchise as well - ijwifoods.a01z.dev",
    link: "https://ijwifoods.a01z.dev",
  },
];
export const archiveData = [
  {
    yearId: 2026,
    description: "starting saas, finishing cohort & building system for business",
    updates: update2026,
    milestones: milestone2026,
  },
];

