import type {
  Service,
  Project,
  Testimonial,
  Metric,
  ProcessStep,
  TeamMember,
  JobListing,
  JournalPost,
  PricingItem,
  NavItem,
} from "@/types";

export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Careers", href: "/careers" },
];

export const clients = [
  "Pacer","Quill","Foundry","Northwind","Atlas","Lumen Health","Crate","Vesper","Arca","Fieldwork",
];

export const metrics: Metric[] = [
  { value: "47", label: "MVPs Shipped" },
  { value: "11 wks", label: "Median Launch Time" },
  { value: "$38M+", label: "Raised by Clients Post-Launch" },
  { value: "94%", label: "Repeat or Referral Business" },
];

export const services: Service[] = [
  {
    id:"discovery",phase:"01",phaseLabel:"PHASE 01",title:"Discovery & UX Audit",icon:"compass",
    description:"We start where you're stuck. One week of structured workshops, user research, and competitive teardowns. You walk out with a written bet, a scope you can defend, and a roadmap that fits your runway.",
    bullets:["Stakeholder & user interviews","Problem statement & success metrics","Lo-fi flows + tech approach","Fixed scope & quote"],
  },
  {
    id:"design",phase:"02",phaseLabel:"PHASE 02",title:"UI/UX & Brand Design",icon:"layers",
    description:"Brand-grade product design that doesn't feel like an agency template. We build a system — typography, motion, components — that survives your scale, not just your launch screenshot.",
    bullets:["Brand identity (if needed)","Design system in Figma","End-to-end product UI","Interaction & motion specs"],
  },
  {
    id:"frontend",phase:"03",phaseLabel:"PHASE 03",title:"Frontend Engineering",icon:"code",
    description:"React, Next.js, TypeScript. Pixel-faithful to design, accessible by default, fast everywhere. We don't ship 'I'll fix it later' tech debt — we ship code your future hires will respect.",
    bullets:["Production React/Next.js app","WCAG AA accessibility","Lighthouse 95+ on mobile","Component-level Storybook"],
  },
  {
    id:"backend",phase:"04",phaseLabel:"PHASE 04",title:"Backend & APIs",icon:"wrench",
    description:"FastAPI, Node, Postgres, MongoDB. Auth, payments, third-party integrations, AI pipelines. We design APIs your future engineering team will adopt, not rip out.",
    bullets:["REST + typed clients","Auth, billing, file storage","Background jobs & queues","Test coverage on critical paths"],
  },
  {
    id:"devops",phase:"05",phaseLabel:"PHASE 05",title:"DevOps & Launch",icon:"rocket",
    description:"We get you live and keep you live. CI/CD, observability, on-call rotations, and the boring infra documents that make audits easy. No 'works on my machine'.",
    bullets:["CI/CD pipeline","Logging, metrics, alerting","Runbook + incident playbook","Cost & scaling plan"],
  },
  {
    id:"analytics",phase:"OPTIONAL",phaseLabel:"OPTIONAL",title:"Product Analytics & Growth",icon:"chart",
    description:"Tracking plan, dashboards, and the early experiments that turn beta users into a graph that actually goes up. We instrument what matters and ignore the vanity.",
    bullets:["Tracking plan & schema","Mixpanel / PostHog setup","Activation experiments","Weekly metrics review"],
  },
  {
    id:"ai",phase:"OPTIONAL",phaseLabel:"OPTIONAL",title:"AI Features, Sensibly",icon:"bot",
    description:"If LLMs solve your problem, we build them in. If they don't, we'll tell you. We've shipped agents, RAG pipelines, and AI-assisted ops — none of them as a marketing prop.",
    bullets:["Model selection & evals","RAG / agents / tool-use","Cost guardrails","Human-in-the-loop UX"],
  },
  {
    id:"retainer",phase:"ONGOING",phaseLabel:"ONGOING",title:"Embedded Retainer",icon:"shield",
    description:"Some founders want a launch. Others want a team. After v1, we can stay embedded — same humans, same Slack, predictable monthly capacity.",
    bullets:["Dedicated squad","Two-week sprints","Quarterly OKRs","Graceful handoff plan"],
  },
];

export const projects: Project[] = [
  {
    id:"northwind",slug:"northwind-capital",client:"Northwind Capital",duration:"11 weeks",
    tags:["Fintech","SaaS"],title:"Northwind — From spreadsheet to scaling fintech",
    tagline:"We shipped a regulated investing MVP in 11 weeks.",
    outcome:"$2.1M seed round closed post-launch",outcomeLabel:"Outcome",
    image:"/images/work/northwind.jpg",color:"#0f0f1a",
  },
  {
    id:"lumen",slug:"lumen-health",client:"Lumen Health",duration:"16 weeks",
    tags:["Healthtech"],title:"Lumen Health — Rebuilding a clinical workflow tool",
    tagline:"A clinician-grade patient triage app, redesigned from scratch.",
    outcome:"3× faster triage, 0 critical bugs in first 90 days",outcomeLabel:"Outcome",
    image:"/images/work/lumen.jpg",color:"#0d1520",
  },
  {
    id:"atlas",slug:"atlas-ops",client:"Atlas Ops",duration:"22 weeks",
    tags:["Real Estate","SaaS"],title:"Atlas — An ops platform for indie real-estate funds",
    tagline:"From a manual back office to a €146M-managed platform.",
    outcome:"€146M in assets managed on platform",outcomeLabel:"Outcome",
    image:"/images/work/atlas.jpg",color:"#111108",
  },
  {
    id:"crate",slug:"crate",client:"Crate",duration:"9 weeks (MVP)",
    tags:["E-commerce"],title:"Crate — Headless commerce for indie brands",
    tagline:"A storefront engine that 14 brands now run on.",
    outcome:"14 brand storefronts migrated in 30 days post-launch",outcomeLabel:"Outcome",
    image:"/images/work/crate.jpg",color:"#0f1810",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:"Forgee operated like an internal team. They didn't ship features — they shipped the company.",
    author:"Maya Okafor",role:"CEO",company:"Northwind Capital",
  },
  {
    quote:"We compared 6 studios. Forgee was the only one that pushed back on our brief — and we were right to listen.",
    author:"Henrik Sørensen",role:"Founder",company:"Atlas Ops",
  },
  {
    quote:"It's the first tool I've used in 12 years that didn't slow me down.",
    author:"Dr. Aria Bennett",role:"Lead Clinician",company:"Lumen Health",
  },
];

export const processSteps: ProcessStep[] = [
  { number:"01",title:"Inquiry",description:"30-min call. We listen, you talk." },
  { number:"02",title:"Discovery",description:"1 week sprint. We define the bet." },
  { number:"03",title:"Proposal",description:"Fixed scope, fixed price, fixed date." },
  { number:"04",title:"Build",description:"Two-week sprints, demos every Friday." },
  { number:"05",title:"Launch",description:"We ship to production, with you." },
  { number:"06",title:"Support",description:"Retainer, scaling, or graceful handoff." },
];

export const teamMembers: TeamMember[] = [
  { initial:"I",role:"Founder · Product Lead",name:"Iva Petersen",bio:"Ex-design lead at two YC-backed startups. Believes the best PRD is a working prototype." },
  { initial:"T",role:"Founding Engineer",name:"Theo Marsh",bio:"Ten years in fintech infra. Will quietly delete your over-architected diagram and ship instead." },
  { initial:"Y",role:"Design Director",name:"Yara Demir",bio:"Brand systems, product UI, and the unfair amount of motion polish on every shipped page." },
  { initial:"J",role:"Backend Lead",name:"Jonas Wirth",bio:"FastAPI, Node, and a deep dislike of premature microservices." },
];

export const jobListings: JobListing[] = [
  {
    id:"sr-fullstack",title:"Senior Product Engineer (Full-stack)",type:"Full-time",location:"Remote (EU)",
    description:"Ship end-to-end across React, FastAPI, and infra. You'll lead one engagement at a time, end-to-end.",
    featured:false,
  },
  {
    id:"product-designer",title:"Senior Product Designer",type:"Full-time",location:"Berlin or Lisbon",
    description:"Brand-grade product design, motion, and design systems. You'll co-lead engagements with an engineer.",
    featured:true,
  },
  {
    id:"eng-generalist",title:"Engineering Generalist (mid-level)",type:"Full-time",location:"Remote (EU)",
    description:"Comfortable in TypeScript and Python. You'll pair with seniors on shipping production features fast.",
    featured:false,
  },
];

export const journalPosts: JournalPost[] = [
  {
    id:"0",slug:"mvp-costs-2026",tag:"Strategy",
    title:"What an MVP actually costs in 2026",
    excerpt:"We broke down 23 of our last engagements. Here's what early-stage founders can really expect.",
    date:"14 Jan 2026",readTime:"8 min",
  },
  {
    id:"1",slug:"founder-led-design",tag:"Design",
    title:"Founder-led design beats committee design every time",
    excerpt:"Why the best early product decisions come from founders sitting next to designers, not from steering committees.",
    date:"22 Dec 2025",readTime:"6 min",
  },
  {
    id:"2",slug:"ship-regulated-11-weeks",tag:"Engineering",
    title:"How we ship regulated products in 11 weeks",
    excerpt:"A breakdown of our sprint cadence, and the rituals we drop when speed is non-negotiable.",
    date:"30 Nov 2025",readTime:"11 min",
  },
  {
    id:"3",slug:"kill-the-roadmap",tag:"Product",
    title:"Kill the roadmap, keep the bet",
    excerpt:"Roadmaps lie. Bets force you to be honest about what you actually believe.",
    date:"18 Oct 2025",readTime:"5 min",
  },
  {
    id:"4",slug:"how-we-scope-mvps",tag:"Process",
    title:"How we scope MVPs without lying to founders",
    excerpt:"Most studios give you a number. We give you a written bet. Here's why that changes everything.",
    date:"5 Sep 2025",readTime:"6 min",
  },
  {
    id:"5",slug:"design-systems-at-launch",tag:"Design",
    title:"Why we build design systems at launch, not after",
    excerpt:"The laziest thing you can do in a startup is skip the design system. It costs 3× as much to retrofit.",
    date:"12 Aug 2025",readTime:"8 min",
  },
];

export const pricingItems: PricingItem[] = [
  { service:"Discovery sprint",price:"From €6,500 — fixed",note:"1 week. Refundable against the build.",highlight:true },
  { service:"MVP build",price:"€48k – €120k",note:"Most engagements ship in 8–14 weeks.",highlight:false },
  { service:"Embedded retainer",price:"From €18k / month",note:"Squad of 2–4, two-week sprints.",highlight:true },
  { service:"Equity arrangements",price:"Selective",note:"Cash + small equity for missions we believe in.",highlight:false },
];

export const howWeOperate = [
  { num:"01",title:"Bet, don't roadmap",body:"We commit to one bet at a time. If we can't articulate the bet, we shouldn't be building it." },
  { num:"02",title:"Same humans, end-to-end",body:"The person who scopes you ships you. No project-manager telephone game." },
  { num:"03",title:"Honest about cost",body:"Fixed price, fixed scope. Change requests get re-quoted in writing — never silently absorbed." },
  { num:"04",title:"Production-grade by default",body:"Every line of code we ship runs in production for someone. No throwaway demos." },
];

export const howWeTreatPeople = [
  { num:"01",title:"Real ownership",body:"You lead engagements, not Jira tickets. We trust you to make calls." },
  { num:"02",title:"Honest hours",body:"We don't do sprints by martyrdom. The work is hard enough — the schedule shouldn't be." },
  { num:"03",title:"Tooling budget",body:"€2k a year for whatever makes you faster, no approvals." },
  { num:"04",title:"Quarterly retreats",body:"Four times a year, the whole team gets together somewhere good." },
  { num:"05",title:"Profit share",body:"When the studio has a good year, the team has a good year. Clearly documented." },
  { num:"06",title:"Time to think",body:"Every 6th week is a 'no-client' week. You ship internal work, learn, or rest." },
];
