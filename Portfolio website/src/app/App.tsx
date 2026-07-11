import { useState, useEffect, useRef } from "react";
import greenhousePhoto from "@/imports/ChatGPT_Image_Jul_10__2026__12_24_26_AM.png";
import parkingIllustration from "@/imports/21937.jpg";
import { motion, useInView } from "motion/react";
import {
  Linkedin, Instagram,
  Menu, X, ArrowRight, Code2, Palette, Layers, Globe, ExternalLink,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Skills", "Work", "Contact"];

const SOCIAL = [
  { Icon: Instagram, href: "https://www.instagram.com/damsara.x/", label: "Instagram", color: "#e1306c", bg: "rgba(225,48,108,0.12)", border: "rgba(225,48,108,0.35)" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/iroshan-damsara-ariyawansha-b054a13b6/", label: "LinkedIn", color: "#0a66c2", bg: "rgba(10,102,194,0.12)", border: "rgba(10,102,194,0.35)" },
];

const STATS = [
  { value: "2nd", label: "Year\nUndergraduate" },
  { value: "2", label: "Projects\nCompleted" },
  { value: "SLIIT", label: "Sri Lanka" },
];

const SERVICES = [
  { Icon: Code2, title: "Frontend Development", desc: "Pixel-perfect React & TypeScript interfaces that perform as well as they look." },
  { Icon: Palette, title: "UI/UX Design", desc: "Figma-based design systems and prototypes rooted in usability research." },

  { Icon: Layers, title: "Design Systems", desc: "Token-based component libraries and Storybook documentation for scale." },
  { Icon: Globe, title: "Web Performance", desc: "Core Web Vitals audits and optimizations from 60 → 98 Lighthouse scores." },
];

const PROJECTS = [
  {
    title: "Automated Greenhouse System",
    category: "IoT / Embedded Systems",
    year: "Year 1 Semester 1",
    description: "An IoT-based system that monitors and controls environmental conditions to help plants grow efficiently. Handles irrigation, ventilation, and lighting automatically via sensors.",
    image: greenhousePhoto,
    tags: ["Arduino", "ESP32", "C/C++", "DHT11", "Soil Moisture Sensor", "LDR", "Figma"],
    features: [
      "Real-time temperature & humidity monitoring",
      "Automatic irrigation via soil moisture",
      "Auto lighting control with LDR sensor",
      "Fan control for temperature regulation",
    ],
  },
  {
    title: "Vehicle Parking Management System",
    category: "Full-Stack Web Development",
    year: "Year 1 Semester 2",
    description: "A web-based system to manage vehicle parking operations — allowing administrators to handle slot availability, vehicle records, bookings, and payments through a clean, responsive interface.",
    image: parkingIllustration,
    contain: true,
    tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Bootstrap", "Figma"],
    features: [
      "User authentication — login & registration",
      "Real-time parking slot availability",
      "Online booking and reservation system",
      "Vehicle records & admin dashboard",
      "Responsive design for desktop & mobile",
    ],
  },
];

const SKILLS_BAR = [
  { name: "React / Next.js", pct: 95 },
  { name: "TypeScript", pct: 90 },
  { name: "UI/UX Design (Figma)", pct: 88 },
  { name: "Node.js / APIs", pct: 78 },
  { name: "CSS / Tailwind", pct: 93 },
  { name: "Three.js / WebGL", pct: 65 },
];

// ── Animation variants ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function OrangeBtn({ children, onClick, outline = false, className = "" }: {
  children: React.ReactNode; onClick?: () => void; outline?: boolean; className?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-colors duration-200 ${
        outline
          ? "border border-[#e8602c] text-[#e8602c] hover:bg-[#e8602c] hover:text-white"
          : "bg-[#e8602c] text-white hover:bg-[#d4521f] shadow-[0_4px_20px_rgba(232,96,44,0.35)]"
      } ${className}`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {children}
    </motion.button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-8 h-0.5 bg-[#e8602c]" />
      <span className="text-[#e8602c] text-sm font-semibold tracking-widest uppercase"
        style={{ fontFamily: "'Fira Code', monospace" }}>
        {children}
      </span>
    </div>
  );
}

function AnimatedSection({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SkillBar({ name, pct }: { name: string; pct: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-[#e8602c] font-semibold" style={{ fontFamily: "'Fira Code', monospace" }}>
          {pct}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          style={{
            background: "linear-gradient(90deg, #e8602c, #f59e0b)",
            boxShadow: "0 0 8px rgba(232,96,44,0.5)",
          }}
        />
      </div>
    </div>
  );
}

// ── Floating orb canvas decoration ───────────────────────────────────────────

function HeroVisual() {
  const orbs = [
    { size: 220, x: "55%", y: "20%", delay: 0, dur: 7 },
    { size: 140, x: "75%", y: "55%", delay: 1.5, dur: 9 },
    { size: 90, x: "40%", y: "65%", delay: 0.8, dur: 6 },
    { size: 60, x: "85%", y: "25%", delay: 2, dur: 8 },
  ];
  const rings = [
    { size: 320, x: "62%", y: "45%", delay: 0 },
    { size: 200, x: "68%", y: "38%", delay: 0.4 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft glowing orbs */}
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: o.size,
            height: o.size,
            left: o.x,
            top: o.y,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, rgba(232,96,44,${i === 0 ? 0.18 : 0.1}), transparent 70%)`,
            filter: "blur(2px)",
          }}
          animate={{
            y: [0, -18, 0, 12, 0],
            x: [0, 8, 0, -8, 0],
            scale: [1, 1.05, 1, 0.97, 1],
          }}
          transition={{ duration: o.dur, delay: o.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Rotating rings */}
      {rings.map((r, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full"
          style={{
            width: r.size,
            height: r.size,
            left: r.x,
            top: r.y,
            transform: "translate(-50%, -50%)",
            border: "1px solid rgba(232,96,44,0.2)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 8, delay: r.delay, repeat: Infinity, ease: "linear" }}
        >
          {/* Dot on ring */}
          <motion.div
            className="absolute w-3 h-3 rounded-full bg-[#e8602c]"
            style={{ top: -6, left: "50%", transform: "translateX(-50%)", boxShadow: "0 0 10px #e8602c" }}
          />
        </motion.div>
      ))}

      {/* Floating code snippets */}
      {[
        { text: "const dev = () => 🚀", x: "52%", y: "18%", delay: 0 },
        { text: "<Portfolio />", x: "72%", y: "70%", delay: 1 },
        { text: "npm run build", x: "80%", y: "35%", delay: 2 },
      ].map(({ text, x, y, delay }) => (
        <motion.div
          key={text}
          className="absolute text-xs px-3 py-1.5 rounded-lg"
          style={{
            left: x,
            top: y,
            transform: "translate(-50%, -50%)",
            fontFamily: "'Fira Code', monospace",
            color: "rgba(232,96,44,0.7)",
            background: "rgba(232,96,44,0.06)",
            border: "1px solid rgba(232,96,44,0.15)",
            whiteSpace: "nowrap",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 0.8, 0.8, 0], y: [10, 0, 0, -10] }}
          transition={{ duration: 4, delay, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
        >
          {text}
        </motion.div>
      ))}
    </div>
  );
}

// ── Typewriter ────────────────────────────────────────────────────────────────

function Typewriter({ words }: { words: string[] }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIdx, words]);

  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-0.5 h-[1em] bg-[#e8602c] ml-1 align-middle"
      />
    </span>
  );
}

// ── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({ p }: { p: typeof PROJECTS[number] }) {
  const [activeImg, setActiveImg] = useState(0);
  const images = "images" in p ? p.images : [p.image as string];
  const labels = "imageLabels" in p ? p.imageLabels : ["Preview"];

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="group rounded-2xl bg-card border border-border overflow-hidden"
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.35)" }}
    >
      <div className="grid md:grid-cols-2">
        {/* Image area */}
        <div className="relative h-64 md:h-full md:min-h-[280px] overflow-hidden bg-secondary flex flex-col">
          <div className="relative flex-1 overflow-hidden">
            <img
              src={images[activeImg] as string}
              alt={`${p.title} — ${labels[activeImg]}`}
              className={`w-full h-full transition-all duration-500 ${"contain" in p && p.contain ? "object-contain p-6 opacity-100" : "object-cover object-top opacity-90"}`}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(232,96,44,0.2), transparent 60%)" }} />
            {/* Year badge */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ background: "#e8602c", fontFamily: "'Fira Code', monospace" }}>
              {p.year}
            </div>
          </div>
          {/* Screenshot tabs */}
          {images.length > 1 && (
            <div className="flex gap-2 p-3 bg-card/80 backdrop-blur border-t border-border">
              {labels.map((label, i) => (
                <button
                  key={label}
                  onClick={() => setActiveImg(i)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200"
                  style={
                    activeImg === i
                      ? { background: "#e8602c", color: "#fff", fontFamily: "'Fira Code', monospace" }
                      : { background: "rgba(232,96,44,0.1)", color: "#e8602c", border: "1px solid rgba(232,96,44,0.2)", fontFamily: "'Fira Code', monospace" }
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#e8602c] font-semibold tracking-wider uppercase mb-2 block"
              style={{ fontFamily: "'Fira Code', monospace" }}>
              {p.category}
            </span>
            <h3 className="font-bold text-xl mb-3 group-hover:text-[#e8602c] transition-colors">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light mb-4">{p.description}</p>
            <ul className="space-y-1.5 mb-5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e8602c] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full text-[#e8602c]"
                style={{ background: "rgba(232,96,44,0.1)", border: "1px solid rgba(232,96,44,0.2)", fontFamily: "'Fira Code', monospace" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Loading Screen ────────────────────────────────────────────────────────────

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done">("loading");

  useEffect(() => {
    let p = 0;
    const tick = setInterval(() => {
      p += Math.random() * 2.5 + 0.5;
      if (p >= 100) {
        p = 100;
        clearInterval(tick);
        setProgress(100);
        setTimeout(() => setPhase("done"), 400);
        setTimeout(onDone, 1000);
      } else {
        setProgress(Math.min(p, 100));
      }
    }, 100);
    return () => clearInterval(tick);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: "#141414" }}
      animate={phase === "done" ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute rounded-full blur-[120px]"
          style={{ width: 500, height: 500, left: "50%", top: "50%", transform: "translate(-50%, -50%)", background: "radial-gradient(circle, rgba(232,96,44,0.18), transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Rotating ring */}
      <div className="relative flex items-center justify-center mb-10">
        <motion.div
          className="absolute rounded-full"
          style={{ width: 120, height: 120, border: "1px solid rgba(232,96,44,0.25)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute w-3 h-3 rounded-full bg-[#e8602c] -top-1.5 left-1/2 -translate-x-1/2"
            style={{ boxShadow: "0 0 12px #e8602c" }} />
        </motion.div>
        <motion.div
          className="absolute rounded-full"
          style={{ width: 90, height: 90, border: "1px solid rgba(232,96,44,0.15)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute w-2 h-2 rounded-full bg-[#f59e0b] -top-1 left-1/2 -translate-x-1/2"
            style={{ boxShadow: "0 0 8px #f59e0b" }} />
        </motion.div>

        {/* Center dot */}
        <motion.div
          className="w-4 h-4 rounded-full z-10"
          style={{ background: "#e8602c", boxShadow: "0 0 16px #e8602c" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.3, 1], opacity: 1 }}
          transition={{ delay: 0.2, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Name */}
      <motion.h1
        className="text-2xl md:text-3xl font-bold tracking-tight mt-4 mb-10 text-white"
        style={{ fontFamily: "'Poppins', sans-serif" }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Iroshan Damsara Ariyawansha
      </motion.h1>

      {/* Progress bar */}
      <motion.div
        className="w-56 h-0.5 rounded-full bg-secondary overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #e8602c, #f59e0b)", boxShadow: "0 0 8px rgba(232,96,44,0.6)" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.3 }}
        />
      </motion.div>

      <motion.p
        className="text-xs text-muted-foreground mt-3"
        style={{ fontFamily: "'Fira Code', monospace" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {Math.round(progress)}%
      </motion.p>
    </motion.div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Scroll spy — update active nav as user scrolls
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.toLowerCase());
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = NAV_LINKS.find((l) => l.toLowerCase() === entry.target.id);
            if (match) setActiveNav(match);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* Fixed ambient glow */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-[120px]"
          style={{ background: "radial-gradient(circle, #e8602c, transparent)" }} />
      </div>

      {/* ── Navbar ── */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06)]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-center">
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => scrollTo(link)}
                className={`text-base font-medium transition-colors duration-200 relative group ${
                  activeNav === link ? "text-[#e8602c]" : "text-[#aaa] hover:text-foreground"
                }`}
              >
                {link}
                {activeNav === link && (
                  <motion.span layoutId="nav-pill"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#e8602c] rounded-full" />
                )}
              </motion.button>
            ))}
          </nav>


          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
        >
          {NAV_LINKS.map((link, i) => (
            <motion.button
              key={link}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => scrollTo(link)}
              className="text-2xl font-semibold hover:text-[#e8602c] transition-colors"
            >
              {link}
            </motion.button>
          ))}
          <OrangeBtn onClick={() => scrollTo("Work")}>View Work</OrangeBtn>
        </motion.div>
      )}

      {/* ── Hero ── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <HeroVisual />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 pt-28 pb-20">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.p variants={fadeUp} className="text-[#888] text-base mb-2 font-light">
              Hi I am
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-extrabold leading-tight mb-3 tracking-tight"
            >
              Iroshan Damsara Ariyawansha
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-[#aaa] mb-8 min-h-[1.2em]"
            >
              <Typewriter words={["IT Student at SLIIT", "Frontend Developer", "UI/UX Enthusiast"]} />
            </motion.h2>

            {/* Socials */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-10">
              {SOCIAL.map(({ Icon, href, label, color, bg, border }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.15, backgroundColor: color, color: "#fff" }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                  style={{ background: bg, border: `1px solid ${border}`, color }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-20 flex-wrap">
              <OrangeBtn onClick={() => scrollTo("Work")}>
                View My Work <ArrowRight size={15} />
              </OrangeBtn>
              <OrangeBtn outline onClick={() => scrollTo("Contact")}>
                Get in Touch
              </OrangeBtn>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex items-center divide-x divide-border">
              {STATS.map(({ value, label }) => (
                <div key={value} className="px-8 first:pl-0 text-center">
                  <motion.p
                    className="text-3xl md:text-4xl font-extrabold text-[#e8602c] leading-none"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                  >
                    {value}
                  </motion.p>
                  <p className="text-xs text-[#888] mt-1 leading-snug whitespace-pre-line"
                    style={{ fontFamily: "'Fira Code', monospace" }}>
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── About ── */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-t border-border" id="about">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <SectionLabel>About me</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Crafting Digital <span className="text-[#e8602c]">Experiences</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Bio */}
          <motion.div variants={fadeUp} className="lg:col-span-2 space-y-5">
            <p className="text-muted-foreground leading-relaxed font-light text-lg">
              I'm an IT undergraduate student at SLIIT (Sri Lanka Institute of Information Technology), Colombo,
              passionate about frontend development and UI/UX design.
            </p>
            <p className="text-muted-foreground leading-relaxed font-light">
              I love building clean, responsive, and user-friendly web experiences. Currently exploring
              modern web technologies like React and TypeScript, and always eager to learn, collaborate,
              and grow through real-world projects.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                ["Name", "Iroshan Damsara Ariyawansha"],
                ["Degree", "BSc (Hons) IT — SLIIT"],
                ["Location", "Colombo, Sri Lanka"],
                ["Email", "xidamsara@gmail.com"],

              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-[#e8602c] font-semibold mb-1" style={{ fontFamily: "'Fira Code', monospace" }}>{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <OrangeBtn onClick={() => scrollTo("Work")}>View My Work <ArrowRight size={15} /></OrangeBtn>
              <OrangeBtn outline onClick={() => scrollTo("Skills")}>See My Skills <ArrowRight size={15} /></OrangeBtn>
            </div>
          </motion.div>

          {/* Animated stat cards */}
          <motion.div variants={stagger} className="flex flex-col gap-4">
            {[
              { value: "2nd", label: "Year Undergraduate", color: "#e8602c" },
              { value: "2", label: "Projects Completed", color: "#f59e0b" },
              { value: "SLIIT", label: "Sri Lanka Institute of IT", color: "#10b981" },
            ].map(({ value, label, color }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ scale: 1.03, x: 6 }}
                className="p-5 rounded-2xl border border-border bg-card flex items-center gap-5"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
              >
                <p className="text-3xl font-extrabold" style={{ color }}>{value}</p>
                <p className="text-sm text-muted-foreground font-light">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* ── Skills ── */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-t border-border" id="skills">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <SectionLabel>What I know</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="text-[#e8602c]">Skills</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Animated bars */}
          <motion.div variants={stagger} className="space-y-6">
            {SKILLS_BAR.map(({ name, pct }) => (
              <motion.div key={name} variants={fadeUp}>
                <SkillBar name={name} pct={pct} />
              </motion.div>
            ))}
          </motion.div>

          {/* Service cards */}
          <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
            {SERVICES.map(({ Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -6, borderColor: "rgba(232,96,44,0.4)" }}
                className="group p-5 rounded-2xl border border-border bg-card"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(232,96,44,0.12)", border: "1px solid rgba(232,96,44,0.25)" }}
                >
                  <Icon size={18} className="text-[#e8602c]" />
                </motion.div>
                <h3 className="font-semibold text-sm mb-1 group-hover:text-[#e8602c] transition-colors">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-light">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* ── Work ── */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-t border-border" id="work">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <SectionLabel>Portfolio</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Recent <span className="text-[#e8602c]">Work</span>
          </h2>
        </motion.div>

        <motion.div variants={stagger} className="flex flex-col gap-8">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </motion.div>
      </AnimatedSection>

      {/* ── Contact ── */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-t border-border" id="contact">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <SectionLabel>Say hello</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Let's <span className="text-[#e8602c]">Connect</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div variants={fadeUp}>
            <p className="text-muted-foreground mb-10 font-light leading-relaxed text-lg">
              Feel free to reach out — whether it's about a collaboration, a shared interest in tech, or just to say hello. I'd love to connect!
            </p>
            <div className="space-y-5">
              {[
                { label: "Email", value: "xidamsara@gmail.com", color: "#e8602c", bg: "rgba(232,96,44,0.12)", border: "rgba(232,96,44,0.3)" },
                { label: "Location", value: "Colombo, Sri Lanka", color: "#10b981", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.3)" },
                { label: "LinkedIn", value: "Iroshan Damsara Ariyawansha", color: "#0a66c2", bg: "rgba(10,102,194,0.12)", border: "rgba(10,102,194,0.3)" },
                { label: "Status", value: "IT Undergraduate @ SLIIT", color: "#a855f7", bg: "rgba(168,85,247,0.12)", border: "rgba(168,85,247,0.3)" },
              ].map(({ label, value, color, bg, border }) => (
                <motion.div key={label} whileHover={{ x: 4 }} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold"
                    style={{ background: bg, border: `1px solid ${border}`, color, fontFamily: "'Fira Code', monospace" }}>
                    {label[0]}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-10">
              {SOCIAL.map(({ Icon, href, label, color, bg, border }) => (
                <motion.a key={label} href={href} aria-label={label}
                  target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.15, backgroundColor: color, color: "#fff" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                  style={{ background: bg, border: `1px solid ${border}`, color }}>
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form variants={fadeUp} className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:border-[#e8602c] transition-colors placeholder:text-muted-foreground" />
              <input type="email" placeholder="Your email"
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:border-[#e8602c] transition-colors placeholder:text-muted-foreground" />
            </div>
            <input type="text" placeholder="Subject"
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:border-[#e8602c] transition-colors placeholder:text-muted-foreground" />
            <textarea rows={6} placeholder="Your message..."
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:border-[#e8602c] transition-colors placeholder:text-muted-foreground resize-none" />
            <OrangeBtn className="w-full justify-center">
              Send Message <ArrowRight size={16} />
            </OrangeBtn>
          </motion.form>
        </div>
      </AnimatedSection>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}{" "}
            <span className="text-[#e8602c] font-semibold">Iroshan Damsara Ariyawansha</span>
            {" "}— Designed &amp; Built with care
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            {["About", "Skills", "Work", "Contact"].map((l) => (
              <motion.button key={l} whileHover={{ color: "#e8602c" }}
                onClick={() => scrollTo(l)} className="transition-colors">
                {l}
              </motion.button>
            ))}
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
