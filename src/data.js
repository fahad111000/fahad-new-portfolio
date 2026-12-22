// ============================================================
//  EDIT THIS FILE ONLY — all portfolio content lives here.
//  Leave a link as "" to hide that button.
//  Tech logos come from the free "devicon" set: just write its slug
//  (e.g. "docker", "kubernetes"). Use icon: "terminal" for no-logo items...
// ============================================================

export const profile = {
  name: "Dev Fahad",
  initials: "DF",
  role: "MERN Stack Developer & DevOps Engineer",
  // words that are typed one after another in the hero
  roles: [
    "MERN Stack Developer",
    "DevOps Engineer",
    "Docker & Kubernetes Builder",
    "CI/CD & IaC Automation",
  ],
  tagline:
    "I build fast, responsive web apps with React, Node.js and Express, then automate how they ship with Docker, Kubernetes, Terraform and CI/CD, so your product is built right and runs reliably.",
  about: [
    "I'm a MERN developer and DevOps engineer who enjoys turning real business problems into simple, good-looking and reliable web products.",
    "I've built a company website for a real client, a hotel guest registration system that replaces paper registers, and a full e-commerce shop. On the infrastructure side I work with Linux, Docker, Kubernetes, Terraform and Jenkins, so your project doesn't just get built, it ships automatically and stays live. I work remotely with clients worldwide.",
  ],
  location: "Pakistan (UTC+5)",
  email: "devfahad10@gmail.com",
  whatsapp: "+923021995659",
  github: "https://github.com/fahad111000",
  linkedin:
    "https://www.linkedin.com/in/fahad-khan-79a1ba1a0?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  fiverr: "", // <-- your Fiverr profile / gig link (optional)
  photo: "/fahad.jpeg", // <-- e.g. "/me.jpg" (put the file inside /public). Empty = initials avatar
  cv: "",
};

// `to` = animated number, `text` = plain text
export const stats = [
  { to: 3, suffix: "+", label: "Projects built" },
  { text: "Dev + Ops", label: "End-to-end delivery" },
  { to: 100, suffix: "%", label: "Responsive design" },
];

// small pills under the hero photo
export const heroBadges = ["React", "Node.js", "Docker", "Kubernetes", "Terraform", "Jenkins"];

// floating logo bubbles around the hero photo
export const heroOrbit = ["react", "docker", "kubernetes", "terraform"];

// scrolling logo strip under the hero
export const marquee = [
  { name: "React", slug: "react" },
  { name: "Node.js", slug: "nodejs" },
  { name: "Express", slug: "express" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Tailwind", slug: "tailwindcss" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Git", slug: "git" },
  { name: "Linux", slug: "linux" },
  { name: "Docker", slug: "docker" },
  { name: "Kubernetes", slug: "kubernetes" },
  { name: "Terraform", slug: "terraform" },
  { name: "Jenkins", slug: "jenkins" },
  { name: "Nginx", slug: "nginx" },
  { name: "GitHub Actions", slug: "githubactions" },
];

export const services = [
  {
    title: "Business Websites",
    text: "Modern, mobile-friendly company websites that build trust and bring you customers.",
    icon: "globe",
  },
  {
    title: "React Web Apps",
    text: "Dashboards, forms and management systems with clean UI and smooth user experience.",
    icon: "layers",
  },
  {
    title: "Full-Stack MERN",
    text: "React frontend with Node.js and Express backend, REST APIs and database integration.",
    icon: "server",
  },
  {
    title: "CI/CD Pipelines",
    text: "Jenkins and GitHub Actions pipelines: every push is built, tested and deployed automatically.",
    icon: "terminal",
  },
  {
    title: "Docker & Kubernetes",
    text: "Containerised apps and Kubernetes deployments that scale, self-heal and update without downtime.",
    icon: "cube",
  },
  {
    title: "Infrastructure as Code",
    text: "Terraform-managed infrastructure that is repeatable, version-controlled and easy to rebuild.",
    icon: "cloud",
  },
  {
    title: "Linux Servers & Hosting",
    text: "Secure Linux server setup, Nginx, domains and free SSL so your site is fast and online.",
    icon: "rocket",
  },
  {
    title: "Bug Fixes & Upgrades",
    text: "Broken layout, slow page or a feature to add? I'll fix and improve your existing project.",
    icon: "wrench",
  },
];

// image: put a screenshot in /public/projects/ and write "/projects/name.png". Empty = styled placeholder
export const projects = [
  {
    title: "AR Engineering Solutions",
    type: "Client Website",
    text: "A responsive corporate website for an engineering firm, presenting 8 service areas including civil & structural, BIM, GIS, quantity surveying and procurement. Deployed live with its own domain.",
    tags: ["React", "Chakra UI", "Responsive", "Deployment"],
    image: "/projects/Ar-mock-desktop.png",
    live: "https://arsoultion.duckdns.org/",
    github: "",
    accent: "from-indigo-100 to-sky-100",
  },
  {
    title: "Aryana Hotel",
    type: "Guest Registration System",
    text: "A digital system replacing a hotel's paper registers: secure login, guest form with CNIC auto-formatting, live search with highlight, date filtering, edit/delete and a permanent records page.",
    tags: ["React", "Chakra UI v3", "Context API", "React Router"],
    image: "",
    live: "",
    github: "",
    accent: "from-violet-100 to-pink-100",
  },
  {
    title: "Mini Shop",
    type: "E-commerce Store",
    text: "An online store with 25 products across 5 categories, a category carousel, clean navigation and an Express API serving the product data.",
    tags: ["React", "Chakra UI v3", "Express", "Swiper"],
    image: "",
    live: "",
    github: "",
    accent: "from-emerald-100 to-cyan-100",
  },
];

// every item: { name, slug } for a logo, or { name, icon } for a simple icon
export const skills = [
  {
    group: "Frontend",
    items: [
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css3" },
      { name: "JavaScript", slug: "javascript" },
      { name: "React", slug: "react" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Bootstrap", slug: "bootstrap" },
      { name: "Chakra UI", slug: "chakraui" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", slug: "nodejs" },
      { name: "Express.js", slug: "express" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "REST APIs", icon: "server" },
    ],
  },
  {
    // EDIT: add or remove anything here
    group: "DevOps & Cloud",
    items: [
      { name: "Linux", slug: "linux" },
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "Jenkins", slug: "jenkins" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Nginx", slug: "nginx" },
      { name: "CI/CD", icon: "terminal" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "VS Code", slug: "vscode" },
      { name: "Responsive Design", icon: "phone" },
    ],
  },
];

// "From code to live" pipeline in the DevOps section
export const pipeline = [
  { title: "Commit", text: "Git & GitHub branch workflow", slug: "github" },
  { title: "Build & Test", text: "Jenkins / GitHub Actions", slug: "jenkins" },
  { title: "Containerize", text: "Lean Docker images", slug: "docker" },
  { title: "Provision", text: "Terraform infrastructure", slug: "terraform" },
  { title: "Orchestrate", text: "Kubernetes deployments", slug: "kubernetes" },
  { title: "Run", text: "Linux servers & Nginx", slug: "linux" },
];

export const devopsPoints = [
  "Automated CI/CD pipelines with Jenkins and GitHub Actions",
  "Dockerised apps, deployed and scaled on Kubernetes",
  "Infrastructure as Code with Terraform, rebuildable in minutes",
  "Linux server hardening, Nginx reverse proxy, domains and SSL",
  "Zero-downtime releases and an easy rollback path",
];

export const steps = [
  {
    title: "Share your idea",
    text: "Tell me what you need. I'll ask the right questions and give you a clear plan and timeline.",
  },
  {
    title: "Plan & preview",
    text: "You see the structure and design direction before I write the final code.",
  },
  {
    title: "Build & update",
    text: "I build in stages and keep you updated, so there are no surprises at the end.",
  },
  {
    title: "Deploy & support",
    text: "Clean, tested code ships through an automated pipeline, with help if you need changes after.",
  },
];
