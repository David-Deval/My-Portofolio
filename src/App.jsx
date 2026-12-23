import { useState, useEffect } from "react";
import {
  Github, Linkedin, Mail, ArrowUpRight, Code2,
  Smartphone, Database, GraduationCap, Menu, X,
  ExternalLink, Terminal, Globe, Layers, ArrowLeft, Tent,
  Phone, MessageCircle, Copy, Check
} from "lucide-react";

// Data kontak — cukup ubah di sini, semua tombol/link ikut berubah.
const CONTACT = {
  emailPrimary: "david044@binus.ac.id", // dipakai tombol "Get in Touch" & ikon surat di hero
  emailSecondary: "devallen789@gmail.com",
  phoneDisplay: "0822-6035-4640",
  phoneIntl: "6282260354640", // format internasional tanpa + dan tanpa 0 di depan
  github: "https://github.com/David-Deval",
  linkedin: "https://www.linkedin.com/in/david-b1b482326/",
};

const projects = [
  {
    id: "vitatrack",
    number: "01",
    title: "VitaTrack",
    type: "Group Project",
    role: "Project Team Lead & Cross-Platform Frontend Developer",
    icon: Smartphone,
    description:
      "A cross-platform mobile health-tracking app to monitor daily step counts, sleep patterns, and nutrition metrics.",
    summary:
      "A cross-platform mobile health-tracking application designed to help users conveniently monitor daily step counts, sleep patterns, and nutrition metrics. Users can also get simple health advice.",
    impact:
      "Managed project timelines and backend task delegation to keep the development team aligned. Designed and implemented responsive frontend UI screens in Flutter for sleep tracking, nutrition logging, and step counting, successfully connecting them to Express/Prisma backend APIs.",
    learned:
      "Gained hands-on experience in leading a software project team, integrating Flutter cross-platform applications with RESTful APIs, and utilizing AI-assisted tools to streamline mobile application development workflows.",
    tech: ["Flutter", "Express.js", "Prisma ORM", "MySQL", "Figma", "Git/GitHub"],
    images: ["welcome.png", "Login 1.png", "Register 1.png", "home (1) 1.png", "calory_tracker 1.png", "calory_tracker2 1.png", "Nutrient Detail.png", "tracker 1.png", "step_tracker 1.png", "step_tracker2 1.png", "advice 1.png", "advice2 1.png", "heart_rate 1.png", "heart_rate3 1.png", "heart_rate2 1.png", "sleep_tracker 1.png", "sleep_tracker3 1.png", "sleep_tracker2 1.png", "profile 3.png", "profile2 1.png"],
  },
  {
    id: "freelanz",
    number: "02",
    title: "Freelanz",
    type: "Group Project",
    role: "Frontend Web Developer & UI Component Engineer",
    icon: Globe,
    description:
      "A short-video personal branding platform for freelancers, with video feeds, integrated chat, and project dashboards.",
    summary:
      "A short-video freelancer personal branding platform designed to help freelancers display their work, character, and professionalism to clients through dynamic video feeds, integrated chat features, and project management dashboards.",
    impact:
      "Engineered the Single Page Application (SPA) frontend architecture using React (Vite) and JavaScript/TypeScript. Built a dynamic state-based navigation system (currentPage), integrated Axios HTTP Client with JWT interceptors for secure authentication, and implemented responsive UI dashboards for both client and freelancer workflows.",
    learned:
      "Deepened knowledge in applying software design patterns (State Pattern on frontend, Singleton/Facade/Proxy on NestJS backend), integrating React SPAs with secure RESTful APIs, and evaluating application quality using the ISO/IEC 25010 standard for modularity and performance.",
    tech: ["React 19", "Vite", "Axios", "Vanilla CSS", "State-based Routing"],
    images: ["uh.png", "ud.png", "uc.png", "up.png", "fh.png", "fd.png", "fuf.png","fo.png", "fc.png"],
  },
  {
    id: "campdirectory",
    number: "03",
    title: "CampDirectory",
    type: "Personal Project",
    status: "In Progress",
    role: "Full-Stack Developer",
    icon: Tent,
    description:
      "An app for finding camps, built with a React (TypeScript) frontend and a Laravel backend. Currently in development.",
    summary:
      "CampDirectory is an application that helps users find camps. The project is currently in development, with a React (TypeScript) frontend connected to a Laravel backend.",
    impact:
      "Building the frontend in React with TypeScript and developing the backend with Laravel. More details on features and contributions will be added as development progresses.",
    learned:
      "Learning how to combine a TypeScript React frontend with a Laravel backend. More will be added as the project moves forward.",
    tech: ["React", "TypeScript", "Laravel"],
    images: [],
  },
  {
    id: "jomorocoffee-backend",
    number: "04",
    title: "Jomoro Coffee Backend",
    type: "Backend / Microservices",
    role: "Backend Developer & System Architect",
    icon: Database,
    github: "https://github.com/David-Deval/Jomoro_Coffee_Backend",
    description:
      "A microservices-based backend architecture separating authentication, product catalog, and transaction domains with dedicated SQL databases.",
    summary:
      "Jomoro Coffee Backend is a modular microservices system built for a coffee shop platform. It splits core business domains into three independent services—auth-service, product-service, and transaction-service—each with its own database schema to ensure separation of concerns and maintainability.",
    impact:
      "Designed and implemented three independent services using NestJS and Prisma ORM connected to MySQL databases (jomoro_kopi, jomoro_product_db, and jomoro_transaction_db). Configured JWT-based authentication guards, documented endpoints with Swagger UI, and compiled full technical project documentation alongside SQL database dumps.",
    learned:
      "Gained practical experience in designing database-per-service architectures, managing independent NestJS codebases in a monorepo, implementing API authentication across services, and documenting backend systems clearly for other developers.",
    tech: ["NestJS", "TypeScript", "Prisma ORM", "MySQL", "JWT", "Swagger UI", "Microservices"],
    images: [],
  },
];

function ProjectDetail({ project }) {
  const Icon = project.icon;
  const sections = [
    ["Summary", project.summary],
    ["Impact & Contributions", project.impact],
    ["What I Learned", project.learned],
  ];

  return (
    <main className="hero-grid relative min-h-screen bg-[#0B1120] pb-28 pt-32 text-white">
      <div className="pointer-events-none absolute -right-40 -top-32 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-6">
        <a href="#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400">
          <ArrowLeft size={16} /> Back to Projects
        </a>

        <div className="mt-10 flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Icon size={38} />
          </div>
          <div>
            <p className="text-sm font-bold tracking-widest text-blue-400">PROJECT {project.number}</p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight md:text-6xl">{project.title}</h1>
            {project.status && (
              <span className="mt-3 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                {project.status}
              </span>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#15233B] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">Project Type</p>
            <p className="mt-2 font-semibold">{project.type}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#15233B] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">My Role</p>
            <p className="mt-2 font-semibold">{project.role}</p>
          </div>
        </div>

        {sections.map(([label, text]) => (
          <div key={label} className="mt-12">
            <h2 className="text-2xl font-bold">{label}</h2>
            <div className="mt-3 h-1 w-14 rounded-full bg-blue-600" />
            <p className="mt-5 text-base leading-8 text-slate-400">{text}</p>
          </div>
        ))}

        {project.images?.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold">Screenshots</h2>
            <div className="mt-3 h-1 w-14 rounded-full bg-blue-600" />
            <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
              {project.images.map((file) => (
                <img key={file} src={`./images/${project.id}/${file}`}
                  alt={`${project.title} - ${file}`} loading="lazy"
                  className="h-[26rem] w-auto max-w-none shrink-0 snap-center rounded-2xl border border-white/10" />
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-2xl font-bold">Tech Stack</h2>
          <div className="mt-3 h-1 w-14 rounded-full bg-blue-600" />
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="rounded-md bg-white/5 px-3 py-1.5 text-sm text-slate-300">{tech}</span>
            ))}
          </div>
        </div>

        {project.github && (
          <div className="mt-12">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              <Github size={18} /> View Source Code on GitHub <ExternalLink size={15} />
            </a>
          </div>
        )}
      </div>
    </main>
  );
}

const skills = [
  "Flutter", "Dart", "JavaScript", "React",
  "HTML", "CSS", "Git", "MYSQL", "PostgreSQL", "Nest.js",
];

function ContactModal({ onClose }) {
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(""), 1500);
    } catch { /* ignore */ }
  };

  const items = [
    { label: "Email", value: CONTACT.emailPrimary, href: `mailto:${CONTACT.emailPrimary}`, icon: Mail },
    { label: "Email", value: CONTACT.emailSecondary, href: `mailto:${CONTACT.emailSecondary}`, icon: Mail },
    { label: "WhatsApp", value: CONTACT.phoneDisplay, href: `https://wa.me/${CONTACT.phoneIntl}`, icon: MessageCircle },
    { label: "Phone", value: CONTACT.phoneDisplay, href: `tel:+${CONTACT.phoneIntl}`, icon: Phone },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
      onClick={onClose} role="dialog" aria-modal="true" aria-label="Contact me">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#15233B] p-7 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-blue-400">CONTACT</p>
            <h3 className="mt-2 text-2xl font-extrabold">Get in touch</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close"
            className="rounded-lg p-1 text-slate-400 transition hover:text-white">
            <X />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {items.map(({ label, value, href, icon: Icon }) => (
            <div key={label + value}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="flex min-w-0 flex-1 items-center gap-3 transition hover:text-blue-300">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Icon size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-400">{label}</span>
                  <span className="block truncate text-sm font-semibold">{value}</span>
                </span>
              </a>
              <button type="button" onClick={() => copy(value)} aria-label={`Copy ${value}`}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white">
                {copied === value ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Taruh foto di public/images/profile.jpg (atau ganti nama file di sini).
const PROFILE_PHOTO = "./images/profile.jpg";

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img src={PROFILE_PHOTO} alt="David" onError={() => setFailed(true)}
        className="aspect-[4/5] w-full rounded-2xl border border-blue-300/10 object-cover" />
    );
  }

  return (
    <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border border-blue-300/10 bg-gradient-to-br from-[#1D3260] via-[#172746] to-[#10192B]">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-300/30 bg-blue-400/10 text-blue-300">
        <GraduationCap size={52} />
      </div>
      <p className="mt-6 text-lg font-bold text-white">Your Photo Here</p>
      <p className="mt-2 text-sm text-blue-200/60">Computer Science Student</p>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const projectId = hash.startsWith("#/project/") ? hash.slice("#/project/".length) : null;
  const activeProject = projects.find((p) => p.id === projectId);

  useEffect(() => {
    if (activeProject) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (hash.length > 1 && !hash.startsWith("#/")) {
      try { document.querySelector(hash)?.scrollIntoView(); } catch { /* ignore */ }
    }
  }, [activeProject, hash]);

  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0B1120]/90 text-white backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-xl font-extrabold tracking-tight">
            DAVID<span className="text-blue-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {nav.map(([name, href]) => (
              <a key={name} href={href}
                className="text-sm text-slate-300 transition hover:text-blue-400">
                {name}
              </a>
            ))}
          </div>

          <a href="#contact"
            className="hidden rounded-full border border-blue-400/50 px-5 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white md:block">
            Let's Talk <ArrowUpRight className="ml-1 inline" size={15} />
          </a>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0B1120] px-6 py-4 md:hidden">
            {nav.map(([name, href]) => (
              <a key={name} href={href} onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm text-slate-300">
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      {activeProject ? (
        <ProjectDetail project={activeProject} />
      ) : (
      <main>
        <section id="home" className="hero-grid relative flex min-h-screen items-center overflow-hidden bg-[#0B1120] pt-24 text-white">
          <div className="pointer-events-none absolute -right-40 -top-32 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-600/20 blur-[120px]" />

          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-6 py-20 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Open to Internship
              </div>

              <p className="mb-3 font-medium tracking-wide text-blue-400">
                HELLO, I'M
              </p>

              <h1 className="text-6xl font-extrabold tracking-tight md:text-8xl">
                David<span className="text-blue-500">.</span>
              </h1>

              <h2 className="mt-6 text-2xl font-semibold leading-snug text-slate-200 md:text-3xl">
                Computer Science Student
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
                Interested in software development, especially Backend and
                Full-Stack Development. Always learning, exploring, and
                building something new through technology.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#projects"
                  className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500">
                  Explore Projects <ArrowUpRight className="ml-2 inline" size={18} />
                </a>
                <a href="#contact"
                  className="rounded-lg border border-white/20 px-7 py-3.5 font-semibold text-slate-200 transition hover:border-blue-400 hover:text-blue-300">
                  Contact Me
                </a>
              </div>

              <div className="mt-12 flex gap-5 text-slate-400">
                <a href={CONTACT.github} target="_blank" rel="noreferrer" className="transition hover:text-blue-400"><Github /></a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-blue-400"><Linkedin /></a>
                <button type="button" onClick={() => setContactOpen(true)} aria-label="Contact" className="transition hover:text-blue-400"><Mail /></button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-indigo-600/10 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
                <ProfilePhoto />
                <div className="flex items-center justify-between px-3 py-4">
                  <div>
                    <p className="text-xs text-slate-500">EDUCATION</p>
                    <p className="mt-1 font-semibold text-white">BINUS University</p>
                  </div>
                  <Code2 className="text-blue-400" size={25} />
                </div>
              </div>

              <div className="absolute -right-7 top-12 hidden rounded-xl border border-blue-400/20 bg-[#172746] px-4 py-3 shadow-xl sm:block">
                <Terminal className="text-blue-400" size={22} />
                <p className="mt-2 text-xs font-semibold text-white">Developer</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-xs tracking-[0.3em] text-slate-500 md:block">
            SCROLL TO EXPLORE ↓
          </div>
        </section>

        <section id="about" className="scroll-mt-20 bg-[#F1F5FB] py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-14 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="font-bold tracking-[0.2em] text-blue-600">01 — ABOUT</p>
                <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#101B33] md:text-5xl">
                  A little bit<br />about me.
                </h2>
                <div className="mt-7 h-1.5 w-20 rounded-full bg-blue-600" />
              </div>

              <div>
                <p className="text-lg leading-9 text-slate-600">
                  I'm a Computer Science student at BINUS University with a strong interest in technology and software development.
                  I'm currently focusing on building a solid foundation in programming, understanding software development concepts, and improving my problem-solving skills through continuous learning and hands-on practice.
                </p>
                <p className="mt-3 text-lg leading-9 text-slate-600">
                  I'm currently focused on improving my programming skills, strengthening my technical fundamentals, and gaining hands-on experience through projects and continuous learning.
                </p>
                <p className="mt-3 text-lg leading-9 text-slate-600">
                  I'm particularly interested in Backend and Full-Stack Development, and I'm looking for internship opportunities where I can learn, grow, contribute, and gain real-world experience.
                </p>

                <div className="mt-9 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <GraduationCap className="mb-4 text-blue-600" size={28} />
                    <p className="text-xs font-semibold text-slate-400">EDUCATION</p>
                    <p className="mt-2 font-bold text-[#101B33]">BINUS University</p>
                  </div>
                  <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <Code2 className="mb-4 text-blue-600" size={28} />
                    <p className="text-xs font-semibold text-slate-400">INTEREST</p>
                    <p className="mt-2 font-bold text-[#101B33]">Software Development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 bg-[#0E1729] py-28 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-bold tracking-[0.2em] text-blue-400">02 — PORTFOLIO</p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="text-4xl font-extrabold md:text-5xl">Selected Projects.</h2>
                <p className="mt-4 max-w-xl leading-7 text-slate-400">
                  Some of the things I've worked on and explored during my learning journey.
                </p>
              </div>
              <span className="text-sm text-slate-500">MY WORK / 2026</span>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <a key={project.number} href={`#/project/${project.id}`}
                    className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#15233B] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-900/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold tracking-widest text-blue-400">{project.number}</span>
                      <ArrowUpRight className="text-slate-500 transition group-hover:text-blue-400" />
                    </div>

                    <div className="my-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                      <Icon size={38} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.type}
                      </p>
                      {project.status && (
                        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-bold">{project.title}</h3>
                    <p className="mt-4 min-h-24 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 text-sm font-semibold text-blue-400">
                      View Details <ArrowUpRight className="ml-1 inline" size={15} />
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 bg-white py-28">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-bold tracking-[0.2em] text-blue-600">03 — EXPERTISE</p>
            <h2 className="mt-5 text-4xl font-extrabold text-[#101B33] md:text-5xl">Tools & Technologies.</h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-500">
              Technologies and tools I've explored or used in my development projects.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {skills.map((skill, index) => (
                <div key={skill}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FAFD] p-5 transition hover:border-blue-300 hover:bg-blue-50">
                  <span className="text-sm font-bold text-blue-500">0{index + 1}</span>
                  <span className="font-semibold text-slate-700 transition group-hover:text-blue-700">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#EAF1FC] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-bold tracking-[0.2em] text-blue-600">04 — JOURNEY</p>
            <h2 className="mt-5 text-4xl font-extrabold text-[#101B33]">Education.</h2>

            <div className="mt-10 flex gap-6 rounded-2xl border border-blue-100 bg-white p-7 shadow-sm md:p-9">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap size={30} />
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-600">HIGHER EDUCATION</p>
                <h3 className="mt-2 text-xl font-bold text-[#101B33]">BINUS University</h3>
                <p className="mt-2 text-slate-600">Computer Science</p>
                <p className="mt-3 text-sm text-slate-400">Currently studying</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 relative overflow-hidden bg-[#0B1120] py-28 text-white">
          <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="relative mx-auto max-w-6xl px-6">
            <p className="font-bold tracking-[0.2em] text-blue-400">05 — CONTACT</p>
            <h2 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
              Let's create something <span className="text-blue-400">great.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-slate-400">
              I'm open to internship opportunities, collaborations, and
              conversations about technology and software development.
            </p>

            <button type="button" onClick={() => setContactOpen(true)}
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500">
              <Mail size={19} /> Get in Touch <ArrowUpRight size={18} />
            </button>

            <div className="mt-16 flex flex-wrap gap-7 border-t border-white/10 pt-8 text-sm text-slate-400">
              <button type="button" onClick={() => setContactOpen(true)} className="flex items-center gap-2 hover:text-blue-400">
                <Mail size={19} /> Email
              </button>
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-400">
                <Github size={19} /> GitHub <ExternalLink size={13} />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-400">
                <Linkedin size={19} /> LinkedIn <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer className="bg-[#070C17] px-6 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} David. Designed & built with React.
      </footer>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}