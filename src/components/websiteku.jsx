import React, { useState, useEffect, useRef } from "react";
import { OptimizedAvatar, HeroImage, ImageOptimizationStyles } from "./OptimizedImage";
// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const TEAL       = "#00d4b4";
const TEAL2      = "#00b4f4";
const BG         = "#080d1a";
const BG2        = "#0c1220";
const CARD       = "rgba(255,255,255,0.04)";
const BORDER     = "rgba(255,255,255,0.08)";
const BORDER_TEAL= "rgba(0,212,180,0.3)";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Work", "Stack", "Pricing", "Why Me", "Contact"];

const STATS = [
  { value: "48h",  label: "Avg. delivery"   },
  { value: "$99",  label: "Starting price"  },
  { value: "6+",   label: "Project types"   },
  { value: "100%", label: "AI-powered stack" },
];

const PORTFOLIO = [
  {
    title: "High-Converting Landing Page",
    desc:  "A sleek, premium landing page optimised for sales and conversions. Featuring persuasive copywriting, A/B tested CTAs, and conversion-focused UX design.",
    tags:  ["Next.js", "Tailwind", "Framer Motion"],
    metric:"94% conversion lift",
    metricColor: "#00d4b4",
    img:   "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&q=80",
    link:  "#", // ← ganti dengan URL project asli kamu
  },
  {
    title: "Modern Minimalist E-Commerce Storefront",
    desc:  "A high-performance online store for modern brands. Clean interface, fast product galleries, seamless checkout, and cart management powered by AI tooling.",
    tags:  ["React", "Stripe", "Supabase"],
    metric:"2.1s load time",
    metricColor: "#00d4b4",
    img:   "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
    link:  "#",
  },
  {
    title: "AI-Powered Website Aesthetics Rating Tool",
    desc:  "An interactive micro-tool that rates web design using AI. Upload any website screenshot to receive detailed aesthetic scores and actionable UI improvement suggestions.",
    tags:  ["AI/ML", "OpenAI", "Next.js"],
    metric:"98% accuracy rate",
    metricColor: "#a78bfa",
    img:   "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    link:  "#",
  },
  {
    title: "SaaS Dashboard & Analytics Platform",
    desc:  "A real-time analytics dashboard with interactive charts, KPI tracking, and role-based access control. Built for startups who need actionable insights at a glance.",
    tags:  ["Next.js", "Chart.js", "Supabase"],
    metric:"12ms query speed",
    metricColor: "#f59e0b",
    img:   "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    link:  "#",
  },
  {
    title: "AI Content Generation Web App",
    desc:  "A full-stack content creation tool powered by LLMs. Generate blog posts, social media copy, and email sequences with tone control and brand voice matching.",
    tags:  ["OpenAI", "React", "Node.js"],
    metric:"3s avg generation",
    metricColor: "#34d399",
    img:   "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
    link:  "#",
  },
  {
    title: "Responsive Portfolio & Personal Brand Site",
    desc:  "A polished, mobile-first portfolio site with smooth scroll animations, dark mode, and SEO optimisation. Designed to impress recruiters and clients instantly.",
    tags:  ["React", "Tailwind", "Claude AI"],
    metric:"100 lighthouse score",
    metricColor: "#f472b6",
    img:   "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    link:  "#",
  },
];

const STACK = [
  { name: "React",       icon: "⚛️" },
  { name: "Next.js",     icon: "▲"  },
  { name: "Supabase",    icon: "🌊" },
  { name: "Tailwind CSS",icon: "🎨" },
  { name: "Claude AI",   icon: "🤖" },
  { name: "ChatGPT",     icon: "💬" },
  { name: "Bolt.new",    icon: "⚡" },
  { name: "Stripe",      icon: "💳" },
];

const PRICING = [
  {
    tier: "Basic", sub: "Landing Page", price: "$99", delivery: "48 hours",
    color: TEAL, popular: false,
    features: [
      "Single-page responsive design",
      "Modern dark/light UI",
      "Contact form integration",
      "SEO-optimised meta tags",
      "Mobile-first layout",
      "1 round of revisions",
    ],
  },
  {
    tier: "Pro", sub: "Web App + Dashboard", price: "$299", delivery: "5 days",
    color: TEAL2, popular: true,
    features: [
      "Multi-page web application",
      "Auth & user dashboard",
      "Database integration (Supabase)",
      "API endpoints & CRUD",
      "Responsive across all devices",
      "3 rounds of revisions",
      "Deployed to production",
    ],
  },
  {
    tier: "Enterprise", sub: "Full MVP", price: "$599", delivery: "2 weeks",
    color: "#a78bfa", popular: false,
    features: [
      "Full-stack MVP application",
      "Custom auth & role management",
      "Payment integration (Stripe)",
      "Real-time features & webhooks",
      "Admin panel",
      "CI/CD pipeline setup",
      "5 rounds of revisions",
      "30-day post-launch support",
    ],
  },
];

const WHY_ME = [
  {
    icon:"⚡", tag:"Fast Delivery",
    title:"Speed Without Compromise",
    headline:"From idea to live product in 48–72 hours.",
    body:"I use a battle-tested AI-powered stack — React, Next.js, Supabase, and Bolt — to ship fully functional, production-ready web apps in days, not months.",
  },
  {
    icon:"🎯", tag:"Direct Communication",
    title:"You Talk to the Builder",
    headline:"No middlemen. No project managers. Just me.",
    body:"When you hire me, you work directly with the person writing your code. Faster communication, zero miscommunication, and someone who genuinely cares about your outcome.",
  },
  {
    icon:"🧠", tag:"Modern Stack",
    title:"AI-Augmented Development",
    headline:"I don't just use AI — I build with it strategically.",
    body:"I've built a complete workflow combining Claude AI, ChatGPT, and modern frameworks. Higher quality output, fewer bugs, and faster iteration cycles for your project.",
  },
  {
    icon:"💰", tag:"Fair Pricing",
    title:"Startup-Friendly Pricing",
    headline:"Enterprise-quality work. Freelancer pricing.",
    body:"Built specifically for founders and small teams who need real results without burning their runway. A polished, scalable product — not a template — starting at $99.",
  },
  {
    icon:"🔒", tag:"Full Ownership",
    title:"Clean Code. Full Ownership.",
    headline:"You own 100% of everything I build.",
    body:"No black-box code. No hidden dependencies. Clean, documented, maintainable code — so your future team can pick it up, extend it, or hand it to another developer without headaches.",
  },
  {
    icon:"🚀", tag:"Lean Approach",
    title:"MVP-First Mindset",
    headline:"Ship fast. Validate early. Scale smart.",
    body:"I don't over-engineer. My focus is getting your core product in front of real users as quickly as possible, so you can learn, iterate, and grow.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01", title: "Discovery Call",
    desc: "We discuss your idea, goals, and timeline in a free 15-minute call. I ask the right questions so I understand your vision before writing a single line of code.",
  },
  {
    num: "02", title: "Scope & Proposal",
    desc: "I send a clear, fixed-price proposal the same day — no surprise invoices. You'll know exactly what you're getting and when.",
  },
  {
    num: "03", title: "Build & Review",
    desc: "I build your project and share progress updates. You get to review and request revisions at each milestone until it's perfect.",
  },
  {
    num: "04", title: "Launch & Handoff",
    desc: "I deploy to production, hand over all source code, and walk you through the product. You're live and fully in control.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Do I own the code after delivery?",
    a: "Yes — 100%. You receive the full source code and can modify, extend, or hand it to any developer without restrictions.",
  },
  {
    q: "How many revisions are included?",
    a: "Revisions are included per plan (1 for Basic, 3 for Pro, 5 for Enterprise). I aim to get it right the first time, so revisions are rarely needed for core functionality.",
  },
  {
    q: "How does payment work?",
    a: "50% upfront, 50% on delivery. I accept bank transfer or PayPal. Payment protects both of us — I start work, you know I'm committed.",
  },
  {
    q: "Can you build something not listed in the plans?",
    a: "Absolutely. The plans are starting points. Tell me your idea and I'll give you a custom quote within 24 hours.",
  },
  {
    q: "What if I need changes after launch?",
    a: "Enterprise clients get 30 days of post-launch support. For other plans, I offer affordable maintenance packages — just ask.",
  },
  {
    q: "How do I get started?",
    a: "Hit 'Hire Me' or scroll to the Contact section, send me a message, and I'll respond within a few hours to schedule a free call.",
  },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useFadeIn(delay = 0) {
  const [vis, setVis] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setVis(true), delay); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [delay]);
  return [ref, vis];
}

const fadeStyle = (vis, extra = {}) => ({
  opacity:   vis ? 1 : 0,
  transform: vis ? "translateY(0)" : "translateY(24px)",
  transition:"opacity 0.7s ease, transform 0.7s ease",
  ...extra,
});

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const WA_NUMBER = "6285737076378"; // nomor WhatsApp tanpa tanda +
const scrollTo  = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const currentYear = new Date().getFullYear();

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ active, setActive }) {
  const scrollY  = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    scrollTo(id);
    setActive(id);
    setMenuOpen(false);
  };

  const navIds = ["work", "stack", "pricing", "why-me", "contact"];

  return (
    <>
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        background: scrollY > 60 ? "rgba(8,13,26,0.92)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(16px)" : "none",
        borderBottom: scrollY > 60 ? `1px solid ${BORDER}` : "none",
        transition:"all 0.3s ease",
        padding:"0 24px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        height:68,
      }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <div style={{ width:36, height:36, borderRadius:"50%", border:`2px solid ${TEAL}`, overflow:"hidden", background:"#1a2540" }}>
          <img src="https://res.cloudinary.com/dzzxj2tj2/image/upload/v1781027961/file_00000000f98871fa983f0cfaebb6b533_iqdcof.png" alt="Amir" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />   
          </div>
          <span style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"1rem", color:"#fff" }}>Amir.dev</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display:"flex", alignItems:"center", gap:4 }} className="desktop-nav">
          {navIds.map((id, i) => (
            <button key={id} onClick={() => handleNav(id)} aria-label={`Navigate to ${NAV_LINKS[i]}`} style={{
              background:"none", border:"none", cursor:"pointer",
              color: active === id ? TEAL : "rgba(255,255,255,0.55)",
              fontSize:"0.82rem", fontWeight:600, padding:"6px 12px",
              borderRadius:8, transition:"color 0.2s", fontFamily:"'DM Sans', sans-serif",
            }}>
              {NAV_LINKS[i]}
            </button>
          ))}
          <button onClick={() => handleNav("contact")} aria-label="Hire Me" style={{
            background:TEAL, color:BG, border:"none", cursor:"pointer",
            borderRadius:50, padding:"8px 20px", fontSize:"0.82rem",
            fontWeight:700, marginLeft:8, fontFamily:"'DM Sans', sans-serif",
            transition:"opacity 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.opacity="0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity="1"}
          >Hire Me</button>
        </div>

        {/* Hamburger – only visible on mobile via CSS class */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="hamburger-btn"
          style={{
            display:"none",
            background:"none", border:`1px solid ${BORDER}`,
            borderRadius:8, padding:"6px 10px", cursor:"pointer",
            color:"#fff", fontSize:"1.2rem",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position:"fixed", top:68, left:0, right:0, zIndex:99,
          background:"rgba(8,13,26,0.97)", backdropFilter:"blur(16px)",
          borderBottom:`1px solid ${BORDER}`,
          display:"flex", flexDirection:"column", padding:"12px 0",
        }}>
          {navIds.map((id, i) => (
            <button key={id} onClick={() => handleNav(id)} style={{
              background:"none", border:"none", cursor:"pointer",
              color:"rgba(255,255,255,0.8)", fontSize:"0.95rem",
              fontWeight:600, padding:"12px 24px", textAlign:"left",
              fontFamily:"'DM Sans', sans-serif", borderBottom:`1px solid ${BORDER}`,
            }}>
              {NAV_LINKS[i]}
            </button>
          ))}
          <button onClick={() => handleNav("contact")} style={{
            background:TEAL, color:BG, border:"none", cursor:"pointer",
            margin:"12px 24px 4px", borderRadius:50, padding:"12px",
            fontSize:"0.9rem", fontWeight:700, fontFamily:"'DM Sans', sans-serif",
          }}>
            Hire Me
          </button>
        </div>
      )}
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 100); }, []);

  return (
    <section style={{
      minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      background:`radial-gradient(ellipse at 60% 40%, rgba(0,212,180,0.08) 0%, transparent 60%),
                  radial-gradient(ellipse at 20% 80%, rgba(0,180,244,0.06) 0%, transparent 50%), ${BG}`,
      padding:"120px 24px 80px", textAlign:"center", position:"relative", overflow:"hidden",
    }}>
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        backgroundImage:`linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`,
        backgroundSize:"60px 60px",
      }} />
      <div style={{ position:"relative", maxWidth:760 }}>
        {/* Avatar */}
        <div style={{
          width:96, height:96, borderRadius:"50%",
          margin:"0 auto 24px",
          boxShadow:`0 0 40px rgba(0,212,180,0.3)`,
          border:`3px solid ${TEAL}`,
          overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center",
          background:"linear-gradient(135deg, #1a2540, #0c1220)",
          opacity: vis ? 1 : 0, transition:"opacity 0.7s ease",
        }}>
       <OptimizedAvatar src="https://res.cloudinary.com/dzzxj2tj2/image/upload/v1781027961/file_00000000f98871fa983f0cfaebb6b533_iqdcof.png" alt="Amir" /> 
        </div>

        {/* Badge */}
        <div style={{
          ...fadeStyle(vis, { transitionDelay:"0.1s" }),
          display:"inline-flex", alignItems:"center", gap:8,
          background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`,
          borderRadius:999, padding:"6px 16px", marginBottom:28,
          fontSize:"0.78rem", color:TEAL, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase",
        }}>
          <span style={{ width:7, height:7, borderRadius:"50%", background:TEAL, display:"inline-block" }} />
          Available for Projects
        </div>

        <h1 style={{
          ...fadeStyle(vis, { transitionDelay:"0.2s" }),
          fontFamily:"'Syne', sans-serif", fontSize:"clamp(2.2rem, 6vw, 4rem)",
          fontWeight:800, lineHeight:1.1, marginBottom:12, color:"#fff",
        }}>
          Hi, I'm <span style={{ color:TEAL }}>Amir Tri Hidayatullah</span>
        </h1>
        <h2 style={{
          ...fadeStyle(vis, { transitionDelay:"0.3s" }),
          fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.3rem, 4vw, 2.2rem)",
          fontWeight:700, color:"rgba(255,255,255,0.85)", marginBottom:20,
        }}>
          AI Web Developer &amp; <span style={{ color:TEAL2 }}>Rapid MVP Builder</span>
        </h2>
        <p style={{
          ...fadeStyle(vis, { transitionDelay:"0.4s" }),
          color:"rgba(255,255,255,0.5)", fontSize:"1rem",
          lineHeight:1.75, maxWidth:540, margin:"0 auto 40px",
        }}>
          I build fully functional, modern web apps and high-converting storefronts
          using an AI-powered stack — shipped in days, not weeks.
        </p>

        {/* CTA buttons */}
        <div style={{
          ...fadeStyle(vis, { transitionDelay:"0.5s" }),
          display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:64,
        }}>
          <button onClick={() => scrollTo("work")} style={{
            background:TEAL, color:BG, border:"none", cursor:"pointer",
            borderRadius:50, padding:"14px 32px", fontSize:"0.95rem",
            fontWeight:700, fontFamily:"'DM Sans', sans-serif",
            boxShadow:`0 8px 32px rgba(0,212,180,0.3)`, transition:"transform 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform="scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
          >View My Work →</button>
          <button onClick={() => scrollTo("contact")} style={{
            background:"transparent", color:"#fff",
            border:"1px solid rgba(255,255,255,0.2)", cursor:"pointer",
            borderRadius:50, padding:"14px 32px",
            fontSize:"0.95rem", fontWeight:600, fontFamily:"'DM Sans', sans-serif",
            transition:"border-color 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor=TEAL}
            onMouseLeave={e => e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"}
          >✉ Get in Touch</button>
        </div>

        {/* Stats */}
        <div style={{
          ...fadeStyle(vis, { transitionDelay:"0.6s" }),
          display:"flex", gap:"clamp(24px,5vw,48px)", justifyContent:"center", flexWrap:"wrap",
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Syne', sans-serif", fontSize:"1.6rem", fontWeight:800, color:TEAL }}>{s.value}</div>
              <div style={{ fontSize:"0.75rem", color:"rgba(255,255,255,0.4)", marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WORK ─────────────────────────────────────────────────────────────────────
function Work() {
  const [ref, vis] = useFadeIn();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="work" style={{ background:BG2, padding:"100px 24px" }}>
      <div style={{ maxWidth:1140, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>⟨/⟩ My Work</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.8rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              Projects that <span style={{ color:TEAL }}>ship fast</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.95rem" }}>Each project built with precision, speed, and modern AI-assisted tooling.</p>
          </div>
          {/* FIX #2: minmax(min(340px, 100%), 1fr) mencegah overflow di HP */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(340px,100%), 1fr))", gap:24 }}>
            {PORTFOLIO.map((p, i) => (
              <div key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background:"#0e1628", border:`1px solid ${hovered === i ? "rgba(255,255,255,0.18)" : BORDER}`,
                  borderRadius:20, overflow:"hidden", transition:"all 0.3s ease",
                  transform: hovered === i ? "translateY(-6px)" : "none",
                  boxShadow: hovered === i ? "0 20px 60px rgba(0,0,0,0.4)" : "none",
                }}
              >
                <div style={{ position:"relative", height:220, overflow:"hidden" }}>
                  {/* FIX #8: loading="lazy" */}
                  <img
                    src={p.img} alt={p.title} loading="lazy"
                    style={{
                      width:"100%", height:"100%", objectFit:"cover",
                      transition:"transform 0.5s ease",
                      transform: hovered === i ? "scale(1.06)" : "scale(1)",
                      filter:"brightness(0.75)",
                    }}
                  />
                  <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"60%", background:"linear-gradient(to top, #0e1628 0%, transparent 100%)" }} />
                  <div style={{ position:"absolute", top:14, right:14, background:"rgba(0,0,0,0.55)", backdropFilter:"blur(8px)", border:`1px solid ${p.metricColor}55`, borderRadius:999, padding:"5px 12px", fontSize:"0.75rem", fontWeight:700, color:p.metricColor }}>{p.metric}</div>
                </div>
                <div style={{ padding:"20px 24px 24px" }}>
                  <h3 style={{ fontFamily:"'Syne', sans-serif", fontSize:"1.05rem", fontWeight:700, color:"#fff", marginBottom:10, lineHeight:1.35 }}>{p.title}</h3>
                  <p style={{ fontSize:"0.84rem", color:"rgba(255,255,255,0.5)", lineHeight:1.75, marginBottom:16 }}>{p.desc}</p>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
                    {p.tags.map((t, j) => (
                      <span key={j} style={{ fontSize:"0.75rem", padding:"4px 12px", borderRadius:999, border:"1px solid rgba(255,255,255,0.18)", color:"rgba(255,255,255,0.65)" }}>{t}</span>
                    ))}
                  </div>
                  {/* FIX #3: tombol View Project sekarang <a> yang berfungsi */}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View project: ${p.title}`}
                    style={{
                      display:"inline-flex", alignItems:"center", gap:7,
                      background:"transparent", border:"none", cursor:"pointer",
                      color:TEAL, fontSize:"0.88rem", fontWeight:700,
                      fontFamily:"'DM Sans', sans-serif", textDecoration:"none",
                      transition:"gap 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.gap="10px"}
                    onMouseLeave={e => e.currentTarget.style.gap="7px"}
                  >
                    <span style={{ width:28, height:28, borderRadius:"50%", border:`1px solid ${TEAL}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.8rem" }}>🌐</span>
                    View Project ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STACK ────────────────────────────────────────────────────────────────────
function Stack() {
  const [ref, vis] = useFadeIn();
  return (
    <section id="stack" style={{ background:BG, padding:"100px 24px" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>⚙ My Stack</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              The tools that <span style={{ color:TEAL }}>power my workflow</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.95rem", maxWidth:500, margin:"12px auto 0" }}>
              AI-assisted development meets modern web frameworks — ships fast, scales infinitely.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(160px, 1fr))", gap:14 }}>
            {STACK.map((s, i) => (
              <div key={i}
                style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:16, padding:"28px 16px", textAlign:"center", transition:"all 0.25s ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=BORDER_TEAL; e.currentTarget.style.background="rgba(0,212,180,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=BORDER; e.currentTarget.style.background=CARD; }}
              >
                <div style={{ fontSize:"2rem", marginBottom:10 }}>{s.icon}</div>
                <div style={{ fontSize:"0.85rem", fontWeight:600, color:"rgba(255,255,255,0.75)" }}>{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS (baru) ──────────────────────────────────────────────────────
function Process() {
  const [ref, vis] = useFadeIn();
  return (
    <section id="process" style={{ background:BG2, padding:"100px 24px" }}>
      <div style={{ maxWidth:1060, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>🗺 How It Works</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              From idea to launch, <span style={{ color:TEAL }}>step by step</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.95rem" }}>A simple, transparent process — no surprises.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(240px,100%), 1fr))", gap:20 }}>
            {PROCESS_STEPS.map((s, i) => (
              <div key={i} style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:20, padding:"28px 24px", position:"relative" }}>
                <div style={{ fontFamily:"'Syne', sans-serif", fontSize:"2.8rem", fontWeight:800, color:`rgba(0,212,180,0.15)`, lineHeight:1, marginBottom:16 }}>{s.num}</div>
                <h3 style={{ fontFamily:"'Syne', sans-serif", fontSize:"1rem", fontWeight:700, color:"#fff", marginBottom:10 }}>{s.title}</h3>
                <p style={{ fontSize:"0.84rem", color:"rgba(255,255,255,0.5)", lineHeight:1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  const [ref, vis] = useFadeIn();
  return (
    <section id="pricing" style={{ background:BG, padding:"100px 24px" }}>
      <div style={{ maxWidth:1060, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>💰 Pricing</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              Simple, <span style={{ color:TEAL }}>transparent pricing</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.95rem" }}>No hidden fees. No surprise invoices. Pick your plan and let's build.</p>
          </div>
          {/* Early adopter banner */}
          <div style={{ background:"linear-gradient(135deg, rgba(0,212,180,0.12), rgba(0,180,244,0.08))", border:`1px solid ${BORDER_TEAL}`, borderRadius:16, padding:"18px 24px", marginBottom:32, display:"flex", alignItems:"center", justifyContent:"center", gap:12, flexWrap:"wrap", textAlign:"center" }}>
            <span style={{ fontSize:"1.1rem" }}>🎉</span>
            <span style={{ color:"#fff", fontSize:"0.9rem", fontWeight:600 }}>Early Adopter Offer —</span>
            <span style={{ color:"rgba(255,255,255,0.6)", fontSize:"0.9rem" }}>First 3 clients get <strong style={{ color:TEAL }}>30% off</strong> any plan in exchange for an honest review.</span>
            <button onClick={() => scrollTo("contact")} style={{ background:TEAL, color:BG, border:"none", cursor:"pointer", borderRadius:50, padding:"8px 18px", fontSize:"0.8rem", fontWeight:700, fontFamily:"'DM Sans', sans-serif" }}>Claim Now</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(300px,100%), 1fr))", gap:20 }}>
            {PRICING.map((p, i) => (
              <div key={i} style={{ background: p.popular ? `linear-gradient(160deg, rgba(0,180,244,0.1), rgba(0,212,180,0.06))` : CARD, border:`1px solid ${p.popular ? p.color + "55" : BORDER}`, borderRadius:24, padding:"36px 28px", position:"relative", overflow:"hidden", transform: p.popular ? "scale(1.02)" : "none" }}>
                {p.popular && <div style={{ position:"absolute", top:16, right:16, background:p.color, color:BG, fontSize:"0.68rem", fontWeight:800, padding:"4px 12px", borderRadius:999, letterSpacing:"0.08em", textTransform:"uppercase" }}>Most Popular</div>}
                <div style={{ fontSize:"0.72rem", color:p.color, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:6 }}>{p.tier}</div>
                <div style={{ fontSize:"0.85rem", color:"rgba(255,255,255,0.45)", marginBottom:16 }}>{p.sub}</div>
                <div style={{ fontFamily:"'Syne', sans-serif", fontSize:"2.8rem", fontWeight:800, color:"#fff", marginBottom:4 }}>{p.price}</div>
                <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.35)", marginBottom:24 }}>per project</div>
                <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:p.color + "18", border:`1px solid ${p.color}44`, borderRadius:999, padding:"5px 14px", fontSize:"0.78rem", color:p.color, fontWeight:600, marginBottom:28 }}>🕐 Delivered in {p.delivery}</div>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:32 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                      <span style={{ color:p.color, fontSize:"0.85rem", marginTop:1, flexShrink:0 }}>✓</span>
                      <span style={{ fontSize:"0.85rem", color:"rgba(255,255,255,0.65)", lineHeight:1.5 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => scrollTo("contact")}
                  style={{ width:"100%", background: p.popular ? p.color : "transparent", color: p.popular ? BG : p.color, border:`1px solid ${p.color}`, borderRadius:50, padding:"13px", fontSize:"0.9rem", fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans', sans-serif", transition:"all 0.2s" }}
                  onMouseEnter={e => { if (!p.popular) { e.currentTarget.style.background=p.color; e.currentTarget.style.color=BG; } }}
                  onMouseLeave={e => { if (!p.popular) { e.currentTarget.style.background="transparent"; e.currentTarget.style.color=p.color; } }}
                >Get Started →</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WHY ME ───────────────────────────────────────────────────────────────────
function WhyMe() {
  const [ref, vis] = useFadeIn();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="why-me" style={{ background:BG2, padding:"100px 24px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>✦ Why Work With Me</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              Not just another developer.<br /><span style={{ color:TEAL }}>A builder who ships.</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.9rem", maxWidth:520, margin:"12px auto 0", lineHeight:1.7 }}>
              I'm early in my freelance journey — and that's exactly why I work harder, communicate better, and deliver more.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(320px,100%), 1fr))", gap:18 }}>
            {WHY_ME.map((w, i) => (
              <div key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ background: hovered === i ? "rgba(0,212,180,0.06)" : CARD, border:`1px solid ${hovered === i ? BORDER_TEAL : BORDER}`, borderRadius:20, padding:"28px 24px", transition:"all 0.3s ease", transform: hovered === i ? "translateY(-3px)" : "none", position:"relative", overflow:"hidden" }}
              >
                <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background: hovered === i ? `linear-gradient(90deg, transparent, ${TEAL}, transparent)` : "transparent", transition:"background 0.3s" }} />
                <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:14 }}>
                  <span style={{ fontSize:"1.6rem" }}>{w.icon}</span>
                  <div>
                    <div style={{ fontSize:"0.68rem", color:TEAL, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" }}>{w.tag}</div>
                    <h3 style={{ fontFamily:"'Syne', sans-serif", fontSize:"0.95rem", fontWeight:700, color:"#fff", marginTop:3 }}>{w.title}</h3>
                  </div>
                </div>
                <p style={{ fontSize:"0.88rem", fontWeight:600, color:"rgba(255,255,255,0.8)", marginBottom:8, lineHeight:1.5 }}>{w.headline}</p>
                <p style={{ fontSize:"0.82rem", color:"rgba(255,255,255,0.42)", lineHeight:1.75 }}>{w.body}</p>
              </div>
            ))}
          </div>
          {/* CTA banner */}
          <div style={{ marginTop:48, background:"linear-gradient(135deg, rgba(0,212,180,0.08), rgba(0,150,255,0.06))", border:`1px solid ${BORDER_TEAL}`, borderRadius:24, padding:"40px 32px", textAlign:"center" }}>
            <div style={{ fontSize:"1.4rem", fontWeight:800, color:"#fff", marginBottom:10, fontFamily:"'Syne', sans-serif" }}>🤝 Be One of My First Clients</div>
            <p style={{ color:"rgba(255,255,255,0.5)", maxWidth:520, margin:"0 auto 24px", fontSize:"0.9rem", lineHeight:1.7 }}>
              I'm offering my first 3 clients a <strong style={{ color:TEAL }}>30% early adopter discount</strong> in exchange for an honest review after delivery.
            </p>
            <button onClick={() => scrollTo("contact")}
              style={{ background:TEAL, color:BG, border:"none", cursor:"pointer", borderRadius:50, padding:"14px 32px", fontSize:"0.95rem", fontWeight:700, fontFamily:"'DM Sans', sans-serif", boxShadow:`0 8px 32px rgba(0,212,180,0.25)`, transition:"transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform="scale(1.04)"}
              onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
            >Claim Early Discount →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ (baru) ───────────────────────────────────────────────────────────────
function FAQ() {
  const [ref, vis] = useFadeIn();
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" style={{ background:BG, padding:"100px 24px" }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>❓ FAQ</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              Common <span style={{ color:TEAL }}>questions</span>
            </h2>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} style={{ background:CARD, border:`1px solid ${open === i ? BORDER_TEAL : BORDER}`, borderRadius:16, overflow:"hidden", transition:"border-color 0.2s" }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  style={{ width:"100%", background:"none", border:"none", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"18px 24px", fontFamily:"'DM Sans', sans-serif", color:"#fff", fontSize:"0.92rem", fontWeight:600, textAlign:"left", gap:16 }}
                >
                  {item.q}
                  <span style={{ color:TEAL, fontSize:"1.1rem", flexShrink:0, transition:"transform 0.3s", transform: open === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                </button>
                {open === i && (
                  <div style={{ padding:"0 24px 18px", fontSize:"0.88rem", color:"rgba(255,255,255,0.55)", lineHeight:1.75 }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [ref, vis] = useFadeIn();
  const [form, setForm]     = useState({ name:"", email:"", message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent]     = useState(false);

  // FIX #4: validasi form
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Nama tidak boleh kosong.";
    if (!form.email.trim())   e.email   = "Email tidak boleh kosong.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email tidak valid.";
    if (!form.message.trim()) e.message = "Pesan tidak boleh kosong.";
    return e;
  };

  const handleEmail = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const subject = encodeURIComponent(`Project Inquiry from ${form.name}`);
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:nazrieliamyasfa@gmail.com?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  // FIX #4: tombol cadangan WhatsApp
  const handleWhatsApp = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const text = encodeURIComponent(`Halo Amir, perkenalkan saya *${form.name}* (${form.email}).\n\n${form.message}`);
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = (field) => ({
    width:"100%", background:"rgba(255,255,255,0.05)",
    border:`1px solid ${errors[field] ? "#f87171" : BORDER}`,
    borderRadius:10, padding:"12px 14px", color:"#fff",
    fontSize:"0.88rem", outline:"none", fontFamily:"'DM Sans', sans-serif",
    boxSizing:"border-box",
  });

  return (
    <section id="contact" style={{ background:BG2, padding:"100px 24px 60px" }}>
      <div style={{ maxWidth:640, margin:"0 auto" }}>
        <div ref={ref} style={fadeStyle(vis)}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <span style={{ background:"rgba(0,212,180,0.1)", border:`1px solid ${BORDER_TEAL}`, borderRadius:999, padding:"6px 18px", fontSize:"0.72rem", color:TEAL, letterSpacing:"0.15em", textTransform:"uppercase", fontWeight:700 }}>✉ Get in Touch</span>
            <h2 style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(1.8rem, 4vw, 2.6rem)", fontWeight:800, marginTop:16, color:"#fff" }}>
              Let's build <span style={{ color:TEAL }}>something great</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.45)", marginTop:12, fontSize:"0.95rem" }}>Have a project in mind? I can take it from idea to live product in 48 hours.</p>
          </div>

          {/* Quick contact links */}
          <div style={{ display:"flex", gap:12, justifyContent:"center", marginBottom:36, flexWrap:"wrap" }}>
            <a href="mailto:nazrieliamyasfa@gmail.com" style={{ display:"flex", alignItems:"center", gap:8, background:CARD, border:`1px solid ${BORDER}`, borderRadius:50, padding:"10px 20px", color:"rgba(255,255,255,0.7)", fontSize:"0.83rem", textDecoration:"none", fontWeight:500 }}
              onMouseEnter={e => e.currentTarget.style.borderColor=TEAL}
              onMouseLeave={e => e.currentTarget.style.borderColor=BORDER}
            >✉ nazrieliamyasfa@gmail.com</a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", gap:8, background:CARD, border:`1px solid ${BORDER}`, borderRadius:50, padding:"10px 20px", color:"rgba(255,255,255,0.7)", fontSize:"0.83rem", textDecoration:"none", fontWeight:500 }}
              onMouseEnter={e => e.currentTarget.style.borderColor=TEAL}
              onMouseLeave={e => e.currentTarget.style.borderColor=BORDER}
            >💬 WhatsApp: +62 857-3707-6378</a>
          </div>

          {/* Form */}
          <div style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:24, padding:"clamp(24px, 5vw, 36px) clamp(20px, 5vw, 32px)" }}>
            {/* FIX #5: grid 2-kolom pakai minmax agar tidak overflow di HP */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(220px,100%), 1fr))", gap:16, marginBottom:16 }}>
              {[
                { key:"name",  label:"NAME",  type:"text",  placeholder:"Your name"       },
                { key:"email", label:"EMAIL", type:"email", placeholder:"you@example.com" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize:"0.7rem", fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:"0.1em", display:"block", marginBottom:8 }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key]}
                    onChange={e => { setForm({ ...form, [f.key]: e.target.value }); setErrors(prev => ({ ...prev, [f.key]: undefined })); }}
                    placeholder={f.placeholder}
                    style={inputStyle(f.key)}
                    onFocus={e => e.target.style.borderColor=TEAL}
                    onBlur={e => e.target.style.borderColor=errors[f.key] ? "#f87171" : BORDER}
                  />
                  {errors[f.key] && <p style={{ color:"#f87171", fontSize:"0.75rem", marginTop:4 }}>{errors[f.key]}</p>}
                </div>
              ))}
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ fontSize:"0.7rem", fontWeight:700, color:"rgba(255,255,255,0.4)", letterSpacing:"0.1em", display:"block", marginBottom:8 }}>MESSAGE</label>
              <textarea
                value={form.message}
                onChange={e => { setForm({ ...form, message: e.target.value }); setErrors(prev => ({ ...prev, message: undefined })); }}
                placeholder="Tell me about your project..."
                rows={5}
                style={{ ...inputStyle("message"), resize:"vertical" }}
                onFocus={e => e.target.style.borderColor=TEAL}
                onBlur={e => e.target.style.borderColor=errors.message ? "#f87171" : BORDER}
              />
              {errors.message && <p style={{ color:"#f87171", fontSize:"0.75rem", marginTop:4 }}>{errors.message}</p>}
            </div>

            {/* Primary: Email */}
            <button onClick={handleEmail} style={{ width:"100%", background: sent ? "#34d399" : TEAL, color:BG, border:"none", cursor:"pointer", borderRadius:50, padding:"14px", fontSize:"0.95rem", fontWeight:700, fontFamily:"'DM Sans', sans-serif", transition:"all 0.3s", marginBottom:10 }}>
              {sent ? "✓ Dikirim! Saya akan segera balas." : "Kirim via Email →"}
            </button>

            {/* Cadangan: WhatsApp */}
            <button onClick={handleWhatsApp} style={{ width:"100%", background:"transparent", color:"#25D366", border:"1px solid #25D36644", cursor:"pointer", borderRadius:50, padding:"13px", fontSize:"0.9rem", fontWeight:700, fontFamily:"'DM Sans', sans-serif", transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background="#25D36618"; }}
              onMouseLeave={e => { e.currentTarget.style.background="transparent"; }}
            >💬 Atau Chat via WhatsApp</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background:BG, borderTop:`1px solid ${BORDER}`, padding:"32px 24px", textAlign:"center" }}>
      <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:700, fontSize:"1.1rem", color:TEAL, marginBottom:8 }}>Amir.dev</div>
      {/* FIX #7: tahun otomatis */}
      <p style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.8rem" }}>© {currentYear} Amir Tri Hidayatullah · AI Web Developer &amp; Rapid MVP Builder</p>
    </footer>
  );
}

// ─── FLOATING WHATSAPP BUTTON (baru) ──────────────────────────────────────────
function FloatingWA() {
  const scrollY = useScrollY();
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Amir, saya tertarik dengan jasa kamu!")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position:"fixed", bottom:24, right:24, zIndex:200,
        width:56, height:56, borderRadius:"50%",
        background:"#25D366", color:"#fff",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:"1.5rem", textDecoration:"none",
        boxShadow:"0 4px 20px rgba(37,211,102,0.45)",
        transition:"transform 0.2s, opacity 0.3s",
        opacity: scrollY > 200 ? 1 : 0,
        pointerEvents: scrollY > 200 ? "auto" : "none",
        transform: scrollY > 200 ? "scale(1)" : "scale(0.85)",
      }}
      onMouseEnter={e => e.currentTarget.style.transform="scale(1.1)"}
      onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
    >
      💬
    </a>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("hero");

  return (
    <div style={{ background:BG, minHeight:"100vh", fontFamily:"'DM Sans', sans-serif" }}>
      <ImageOptimizationStyles/>
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${BG}; color: #fff; }
        html { scroll-behavior: smooth; }

        /* Navbar responsive */
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>

      <Navbar active={active} setActive={setActive} />
      <Hero />
      <Work />
      <Stack />
      <Process />
      <Pricing />
      <WhyMe />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWA />
    </div>
  );
}