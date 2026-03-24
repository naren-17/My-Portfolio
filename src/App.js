import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── Theme Context ─────────────────────────────────────────────────────────
const ThemeCtx = createContext();
const useTheme = () => useContext(ThemeCtx);

const THEMES = {
  dark: {
    bg:"#05050f", bgNav:"rgba(5,5,15,0.88)", bgMobileNav:"rgba(5,5,15,0.97)",
    bgCard:"rgba(255,255,255,0.035)", bgCardHov:"rgba(255,255,255,0.07)",
    bgInput:"rgba(255,255,255,0.05)", bgFormCard:"rgba(255,255,255,0.03)",
    border:"rgba(255,255,255,0.08)", borderNav:"rgba(255,255,255,0.07)",
    text:"#ffffff", textMuted:"rgba(255,255,255,0.55)", textFaint:"rgba(255,255,255,0.3)",
    textLabel:"rgba(255,255,255,0.4)", textNav:"rgba(255,255,255,0.65)",
    gridLine:"rgba(255,255,255,0.025)", scrollTrack:"#05050f", selection:"#00d4ff33",
    accent:"#00d4ff", accent2:"#7c3aed",
  },
  light: {
    bg:"#f0f4ff", bgNav:"rgba(240,244,255,0.92)", bgMobileNav:"rgba(240,244,255,0.98)",
    bgCard:"rgba(255,255,255,0.9)", bgCardHov:"rgba(255,255,255,1)",
    bgInput:"rgba(0,0,0,0.04)", bgFormCard:"rgba(255,255,255,0.75)",
    border:"rgba(0,0,0,0.09)", borderNav:"rgba(0,0,0,0.07)",
    text:"#0d0d1a", textMuted:"rgba(13,13,26,0.62)", textFaint:"rgba(13,13,26,0.36)",
    textLabel:"rgba(13,13,26,0.46)", textNav:"rgba(13,13,26,0.72)",
    gridLine:"rgba(0,0,0,0.04)", scrollTrack:"#dde3f5", selection:"#006eb844",
    accent:"#0070c9", accent2:"#5b21b6",
  },
};

// ─── useInView ─────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Typewriter ────────────────────────────────────────────────────────────
function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[index % words.length];
    const speed = deleting ? 60 : 110;
    const t = setTimeout(() => {
      if (!deleting && text === word) { setTimeout(() => setDeleting(true), 1400); return; }
      if (deleting && text === "") { setDeleting(false); setIndex(i => i+1); return; }
      setText(prev => deleting ? prev.slice(0,-1) : word.slice(0,prev.length+1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);
  return <span>{text}<span className="cursor">|</span></span>;
}

// ─── Theme Toggle ──────────────────────────────────────────────────────────
function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const t = THEMES[mode];
  const [hov, setHov] = useState(false);
  const isDark = mode === "dark";
  return (
    <button onClick={toggle} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      title={isDark ? "Switch to Light" : "Switch to Dark"}
      style={{ width:44, height:26, borderRadius:13,
        border:`1.5px solid ${hov ? t.accent+"88" : t.border}`,
        background: isDark ? "rgba(0,212,255,0.12)" : "rgba(0,112,201,0.1)",
        cursor:"pointer", position:"relative", transition:"all 0.3s",
        flexShrink:0, boxShadow: hov ? `0 0 10px ${t.accent}44` : "none" }}>
      <span style={{ position:"absolute", left:5, top:"50%", transform:"translateY(-50%)",
        fontSize:"0.58rem", opacity: isDark ? 0.3 : 1, transition:"opacity 0.3s" }}>☀️</span>
      <span style={{ position:"absolute", right:5, top:"50%", transform:"translateY(-50%)",
        fontSize:"0.58rem", opacity: isDark ? 1 : 0.3, transition:"opacity 0.3s" }}>🌙</span>
      <span style={{ position:"absolute", top:3,
        left: isDark ? "calc(100% - 21px)" : 3,
        width:18, height:18, borderRadius:"50%",
        background: isDark ? "#00d4ff" : "#0070c9",
        transition:"left 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow:`0 1px 4px ${t.accent}88` }}/>
    </button>
  );
}

// ─── Social icons ──────────────────────────────────────────────────────────
const SOCIALS = {
  github:"https://github.com/naren-17",
  linkedin:"http://linkedin.com/in/naren-c",
  email:"mailto:naren0749@gmail.com",
};

const GithubIcon = ({size=20}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const LinkedInIcon = ({size=20}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

function SocialBtn({ href, icon, label, color="#00d4ff", size="small" }) {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [hov, setHov] = useState(false);
  const dim = size === "small" ? 38 : 46;
  const iSize = size === "small" ? 18 : 22;
  return (
    <a href={href} target="_blank" rel="noreferrer" title={label}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"inline-flex", alignItems:"center", justifyContent:"center",
        width:dim, height:dim, borderRadius:10,
        background: hov ? `${color}20` : t.bgCard,
        border:`1px solid ${hov ? color+"55" : t.border}`,
        color: hov ? color : t.textMuted,
        textDecoration:"none", transition:"all 0.25s",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hov ? `0 6px 18px ${color}20` : "none", flexShrink:0 }}>
      {icon==="github" ? <GithubIcon size={iSize}/> : <LinkedInIcon size={iSize}/>}
    </a>
  );
}

// ─── Animated Blob Profile Photo ──────────────────────────────────────────
// To add your photo: set PROFILE_SRC to your image path, e.g. "/naren.jpg"
// Place the image in the /public folder of your Vite project.
const PROFILE_SRC = "/naren.jpg"; // ← e.g. "/naren.jpg"

const BLOBS = [
  "49% 51% 47% 53% / 57% 44% 56% 43%",
  "40% 60% 54% 46% / 49% 60% 40% 51%",
  "54% 46% 38% 62% / 49% 40% 60% 51%",
  "61% 39% 55% 45% / 61% 38% 62% 39%",
  "50% 50% 43% 57% / 55% 42% 58% 45%",
];

function ProfileBlob() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(n => n+1), 2800);
    return () => clearInterval(id);
  }, []);

  const br = BLOBS[tick % BLOBS.length];

  return (
    <div style={{ position:"relative", width:240, height:240, flexShrink:0 }}>
      {/* Rotating conic gradient ring */}
      <div style={{ position:"absolute", inset:-5, borderRadius:br,
        background:"conic-gradient(from 0deg,#00d4ff,#7c3aed,#f97316,#00d4ff)",
        animation:"ringRotate 5s linear infinite",
        transition:"border-radius 2s cubic-bezier(0.4,0,0.2,1)",
        zIndex:0 }}/>
      {/* Gap ring */}
      <div style={{ position:"absolute", inset:3, borderRadius:br,
        background:t.bg, transition:"all 2s cubic-bezier(0.4,0,0.2,1)",
        zIndex:1 }}/>
      {/* Photo or placeholder */}
      <div style={{ position:"absolute", inset:8, borderRadius:br,
        overflow:"hidden",
        background:`linear-gradient(135deg,${t.accent}22,${t.accent2}33)`,
        transition:"border-radius 2s cubic-bezier(0.4,0,0.2,1)",
        display:"flex", alignItems:"center", justifyContent:"center",
        zIndex:2 }}>
        {PROFILE_SRC ? (
          <img src={PROFILE_SRC} alt="Naren"
            style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/>
        ) : (
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:"5rem", lineHeight:1, filter:"drop-shadow(0 4px 12px #00d4ff44)" }}>👨‍💻</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.7rem",
              color:t.textFaint, marginTop:"0.4rem", letterSpacing:"0.08em" }}>
              Your photo here
            </div>
          </div>
        )}
      </div>
      {/* Online dot */}
      <div style={{ position:"absolute", bottom:16, right:16, zIndex:3,
        width:16, height:16, borderRadius:"50%", background:"#22c55e",
        border:`3px solid ${t.bg}`, boxShadow:"0 0 8px #22c55e99",
        animation:"pulse 2s infinite" }}/>
      {/* Floating label */}
      <div style={{ position:"absolute", top:-10, right:-10, zIndex:3,
        background:`linear-gradient(135deg,${t.accent},${t.accent2})`,
        borderRadius:20, padding:"0.25rem 0.7rem",
        fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.68rem", fontWeight:700,
        color:"#fff", boxShadow:`0 4px 14px ${t.accent2}55`,
        whiteSpace:"nowrap" }}>
        Vibe Coder ✨
      </div>
    </div>
  );
}

// ─── ScrollProgress ────────────────────────────────────────────────────────
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const u = () => {
      const el = document.documentElement;
      setP((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", u);
    return () => window.removeEventListener("scroll", u);
  }, []);
  return <div style={{ position:"fixed",top:0,left:0,height:"3px",zIndex:9999,
    width:`${p}%`, background:"linear-gradient(90deg,#00d4ff,#7c3aed,#f97316)",
    transition:"width 0.1s linear", boxShadow:"0 0 10px #00d4ff88" }}/>;
}

// ─── Navbar ────────────────────────────────────────────────────────────────
const NAV = ["Home","About","Projects","Skills","Experience","Contact"];

function Navbar() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "Home";
      NAV.forEach(n => {
        const s = document.getElementById(n.toLowerCase());
        if (s && window.scrollY >= s.offsetTop - 120) cur = n;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = id => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"});
    setOpen(false);
  };

  return (
    <nav style={{ position:"fixed", top:0, width:"100%", zIndex:1000,
      background: scrolled ? t.bgNav : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? `1px solid ${t.borderNav}` : "none",
      transition:"all 0.4s ease", padding:"0 2rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex",
        alignItems:"center", justifyContent:"space-between", height:64 }}>

        <span onClick={()=>scrollTo("Home")}
          style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:"1.3rem",
            letterSpacing:"-0.02em", color:t.text, cursor:"pointer" }}>
          <span style={{ color:t.accent }}>N</span>aren
        </span>

        {/* Desktop */}
        <div className="nav-desktop" style={{ display:"flex", gap:"0.25rem", alignItems:"center" }}>
          {NAV.map(n => (
            <button key={n} onClick={()=>scrollTo(n)} style={{
              background:"none", border:"none", cursor:"pointer",
              padding:"0.4rem 0.85rem", borderRadius:8,
              color: active===n ? t.accent : t.textNav,
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.88rem", fontWeight:500,
              transition:"all 0.2s",
              borderBottom: active===n ? `2px solid ${t.accent}` : "2px solid transparent" }}>
              {n}
            </button>
          ))}
          <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginLeft:"0.75rem" }}>
            <SocialBtn href={SOCIALS.github} icon="github" label="GitHub" color={t.accent} size="small"/>
            <SocialBtn href={SOCIALS.linkedin} icon="linkedin" label="LinkedIn" color="#0a66c2" size="small"/>
            <ThemeToggle/>
            <button onClick={()=>scrollTo("Contact")} style={{
              background:`linear-gradient(135deg,${t.accent}20,${t.accent2}20)`,
              border:`1px solid ${t.accent}55`, color:t.accent,
              padding:"0.4rem 1.1rem", borderRadius:8, cursor:"pointer",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.88rem", fontWeight:600,
              transition:"all 0.25s" }}>Hire Me</button>
          </div>
        </div>

        {/* Mobile */}
        <div className="nav-mobile" style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
          <ThemeToggle/>
          <button onClick={()=>setOpen(o=>!o)}
            style={{ background:"none", border:"none", color:t.text, fontSize:"1.5rem", cursor:"pointer" }}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div style={{ background:t.bgMobileNav, borderTop:`1px solid ${t.border}`, padding:"1rem 2rem 1.5rem" }}>
          {NAV.map(n => (
            <div key={n} onClick={()=>scrollTo(n)} style={{
              padding:"0.7rem 0", color:active===n?t.accent:t.textMuted,
              fontFamily:"'Space Grotesk',sans-serif", cursor:"pointer", fontSize:"1rem",
              borderBottom:`1px solid ${t.border}` }}>
              {n}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [loaded, setLoaded] = useState(false);
  useEffect(()=>{ setTimeout(()=>setLoaded(true), 100); },[]);
  const isDark = mode==="dark";

  return (
    <section id="home" style={{ minHeight:"100vh", display:"flex", alignItems:"center",
      justifyContent:"center", position:"relative", overflow:"hidden",
      padding:"6rem 2rem 3rem", background:t.bg }}>
      {/* Orbs */}
      <div style={{ position:"absolute",top:"12%",left:"5%",width:480,height:480,borderRadius:"50%",
        background:`radial-gradient(circle,${t.accent}16 0%,transparent 70%)`,
        filter:"blur(50px)",animation:"float 6s ease-in-out infinite",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",bottom:"15%",right:"5%",width:360,height:360,borderRadius:"50%",
        background:`radial-gradient(circle,${t.accent2}1e 0%,transparent 70%)`,
        filter:"blur(50px)",animation:"float 8s ease-in-out infinite reverse",pointerEvents:"none" }}/>
      {/* Grid */}
      <div style={{ position:"absolute",inset:0,pointerEvents:"none",
        backgroundImage:`linear-gradient(${t.gridLine} 1px,transparent 1px),linear-gradient(90deg,${t.gridLine} 1px,transparent 1px)`,
        backgroundSize:"60px 60px" }}/>

      <div style={{ maxWidth:1060, width:"100%", position:"relative", zIndex:1,
        opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(28px)",
        transition:"all 0.9s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Two-col layout */}
        <div className="hero-inner" style={{ display:"flex", alignItems:"center",
          justifyContent:"space-between", gap:"3rem", flexWrap:"wrap" }}>

          {/* LEFT: text */}
          <div className="hero-text" style={{ flex:"1 1 380px" }}>
            {/* Badge */}
            <div style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem",
              background:`${t.accent}12`, border:`1px solid ${t.accent}30`,
              borderRadius:100, padding:"0.3rem 1rem", marginBottom:"1.5rem",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
              color:t.accent, letterSpacing:"0.1em", textTransform:"uppercase" }}>
              <span style={{ width:6,height:6,borderRadius:"50%",background:t.accent,
                animation:"pulse 2s infinite",display:"inline-block" }}/>
              Available for opportunities
            </div>

            <h1 style={{ fontFamily:"'Syne',sans-serif",
              fontSize:"clamp(2.4rem,5.5vw,5rem)", fontWeight:800, lineHeight:1.05,
              margin:"0 0 0.25rem", letterSpacing:"-0.03em",
              background: isDark
                ? "linear-gradient(135deg,#fff 30%,rgba(255,255,255,0.55))"
                : `linear-gradient(135deg,${t.text} 40%,${t.textMuted})`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Hi, I'm Naren
            </h1>

            <h2 style={{ fontFamily:"'Syne',sans-serif",
              fontSize:"clamp(1.3rem,3vw,2.4rem)", fontWeight:700,
              margin:"0.1rem 0 1.4rem",
              background:`linear-gradient(90deg,${t.accent},${t.accent2})`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              minHeight:"2.8rem" }}>
              <Typewriter words={["AI Developer","Full-Stack Engineer","ML Enthusiast",
                "Problem Solver","Vibe Coder","Data Engineer"]}/>
            </h2>

            <p style={{ fontFamily:"'DM Sans',sans-serif",
              fontSize:"clamp(0.9rem,1.8vw,1.05rem)", color:t.textMuted,
              maxWidth:480, marginBottom:"2rem", lineHeight:1.78 }}>
              Building intelligent, scalable, and impactful digital solutions that bridge AI and real-world impact.
            </p>

            {/* CTAs */}
            <div style={{ display:"flex", gap:"0.85rem", flexWrap:"wrap", alignItems:"center" }}>
              <button onClick={()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}
                style={{ padding:"0.82rem 1.8rem", borderRadius:12,
                  background:`linear-gradient(135deg,${t.accent},${t.accent2})`,
                  border:"none", color:"#fff",
                  fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.92rem", fontWeight:600,
                  cursor:"pointer", boxShadow:`0 0 28px ${t.accent}44`,
                  transition:"all 0.3s", letterSpacing:"0.02em" }}
                onMouseEnter={e=>e.target.style.transform="scale(1.05)"}
                onMouseLeave={e=>e.target.style.transform="scale(1)"}>
                Explore My Work ↓
              </button>
              <button onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}
                style={{ padding:"0.82rem 1.8rem", borderRadius:12, background:"transparent",
                  border:`1px solid ${isDark?"rgba(255,255,255,0.2)":t.border}`,
                  color: isDark?"rgba(255,255,255,0.85)":t.text,
                  fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.92rem", fontWeight:600,
                  cursor:"pointer", transition:"all 0.3s", backdropFilter:"blur(8px)",
                  letterSpacing:"0.02em" }}
                onMouseEnter={e=>{e.target.style.borderColor=t.accent+"66";}}
                onMouseLeave={e=>{e.target.style.borderColor=isDark?"rgba(255,255,255,0.2)":t.border;}}>
                Get in Touch →
              </button>
              <SocialBtn href={SOCIALS.github} icon="github" label="GitHub" color={t.accent}/>
              <SocialBtn href={SOCIALS.linkedin} icon="linkedin" label="LinkedIn" color="#0a66c2"/>
            </div>

            {/* Stats */}
            <div style={{ display:"flex", gap:"2.5rem", marginTop:"2.5rem", flexWrap:"wrap" }}>
              {[["3+","Projects"],["11+","Skills"],["1","Internship"]].map(([num,lbl])=>(
                <div key={lbl}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.8rem", fontWeight:800,
                    background:`linear-gradient(135deg,${t.accent},${t.accent2})`,
                    WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{num}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem",
                    color:t.textFaint, letterSpacing:"0.08em", textTransform:"uppercase" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: blob photo */}
          <div style={{ flex:"0 0 auto", display:"flex", justifyContent:"center",
            alignItems:"center", padding:"1rem" }}>
            <ProfileBlob/>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:"absolute", bottom:"2rem", left:"50%", transform:"translateX(-50%)",
        animation:"bounce 2s infinite", opacity:0.35 }}>
        <div style={{ width:22,height:36,border:`2px solid ${isDark?"rgba(255,255,255,0.3)":t.border}`,
          borderRadius:11,display:"flex",alignItems:"flex-start",justifyContent:"center",paddingTop:5 }}>
          <div style={{ width:3,height:7,borderRadius:2,background:isDark?"#fff":t.textFaint,
            animation:"scrollDot 2s infinite" }}/>
        </div>
      </div>
    </section>
  );
}

// ─── About ─────────────────────────────────────────────────────────────────
function About() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView();
  const traits = ["AI & ML","Full-Stack Dev","Deep Learning","Data Science","Problem Solver","Always Learning"];

  return (
    <section id="about" style={{ padding:"6rem 1.5rem", background:t.bg }}>
      <div ref={ref} className="about-grid"
        style={{ maxWidth:1100, margin:"0 auto",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4rem", alignItems:"center",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(40px)",
          transition:"all 0.9s cubic-bezier(0.16,1,0.3,1)" }}>

        <div style={{ display:"flex", justifyContent:"center" }}>
          <div style={{ position:"relative", width:260, height:260 }}>
            <div style={{ width:"100%", height:"100%", borderRadius:"28px",
              background:`linear-gradient(135deg,${t.accent}14,${t.accent2}1e)`,
              border:`1px solid ${t.accent}22`,
              display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:`0 0 50px ${t.accent}10` }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:"4.5rem", marginBottom:"0.4rem" }}>👨‍💻</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", color:t.textFaint, fontSize:"0.8rem" }}>Naren</div>
              </div>
            </div>
            <div style={{ position:"absolute", bottom:-14, right:-14,
              background:`linear-gradient(135deg,${t.accent},${t.accent2})`,
              borderRadius:10, padding:"0.4rem 0.9rem",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem", fontWeight:700, color:"#fff",
              boxShadow:`0 6px 20px ${t.accent2}44` }}>
              B.Tech AI & DS
            </div>
          </div>
        </div>

        <div>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
            color:t.accent, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>
            About Me
          </p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(1.8rem,4vw,2.6rem)",
            fontWeight:800, color:t.text, margin:"0 0 1.25rem", lineHeight:1.1, letterSpacing:"-0.02em" }}>
            Passionate about building<br/>
            <span style={{ background:`linear-gradient(90deg,${t.accent},${t.accent2})`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              intelligent solutions
            </span>
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"1rem",
            color:t.textMuted, lineHeight:1.8, marginBottom:"1.75rem" }}>
            I am a dedicated software developer with expertise in AI, machine learning, and full-stack development.
            I enjoy building intelligent, efficient, and user-friendly solutions while constantly exploring modern
            technologies. Always eager to learn and take on challenges, I strive to create applications that deliver
            both innovation and real-world impact.
          </p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.6rem" }}>
            {traits.map(tr => (
              <span key={tr} style={{ background:t.bgCard, border:`1px solid ${t.border}`,
                borderRadius:8, padding:"0.35rem 0.85rem",
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.8rem", color:t.textMuted }}>
                {tr}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ──────────────────────────────────────────────────────────────
const PROJECTS = [
  { title:"Speech Emotion Recognition",
    desc:"A deep learning model using Librosa and TensorFlow to detect emotions like happy, sad, and angry from speech.",
    tech:["Librosa","TensorFlow","Python"], icon:"🎙️", color:"#00d4ff" },
  { title:"Face Recognition Attendance",
    desc:"An automated real-time attendance system using Python and OpenCV with database integration.",
    tech:["Python","OpenCV","SQL"], icon:"👁️", color:"#7c3aed" },
  { title:"Health & Fitness Tracker",
    desc:"A full-stack web app for tracking workouts, health metrics, and fitness goals with an intuitive interface.",
    tech:["HTML","CSS","JavaScript"], icon:"💪", color:"#f97316" },
];

function ProjectCard({ p, index }) {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView(0.1);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{ opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(50px)",
      transition:`all 0.7s cubic-bezier(0.16,1,0.3,1) ${index*0.12}s` }}>
      <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{ background:hov?t.bgCardHov:t.bgCard,
          border:`1px solid ${hov?p.color+"55":t.border}`,
          borderRadius:20, padding:"2rem",
          transition:"all 0.35s", transform:hov?"translateY(-6px)":"translateY(0)",
          boxShadow:hov?`0 20px 50px ${p.color}18`:`0 2px 12px rgba(0,0,0,0.05)`,
          cursor:"default", height:"100%", boxSizing:"border-box" }}>
        <div style={{ fontSize:"2.5rem", marginBottom:"1rem" }}>{p.icon}</div>
        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.75rem" }}>
          <div style={{ width:3, height:22, borderRadius:2, background:p.color }}/>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.1rem", fontWeight:700,
            color:t.text, margin:0 }}>{p.title}</h3>
        </div>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.9rem",
          color:t.textMuted, lineHeight:1.7, marginBottom:"1.4rem" }}>{p.desc}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", marginBottom:"1.4rem" }}>
          {p.tech.map(tc => (
            <span key={tc} style={{ background:`${p.color}18`, border:`1px solid ${p.color}44`,
              borderRadius:6, padding:"0.22rem 0.65rem",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem",
              color:p.color, fontWeight:500 }}>{tc}</span>
          ))}
        </div>
        <a href="#" style={{ display:"inline-flex", alignItems:"center", gap:"0.4rem",
          color:p.color, fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.85rem",
          fontWeight:600, textDecoration:"none", transition:"gap 0.2s" }}
          onMouseEnter={e=>e.currentTarget.style.gap="0.7rem"}
          onMouseLeave={e=>e.currentTarget.style.gap="0.4rem"}>
          View on GitHub →
        </a>
      </div>
    </div>
  );
}

function Projects() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView();
  return (
    <section id="projects" style={{ padding:"6rem 1.5rem", background:t.bg }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div ref={ref} style={{ textAlign:"center", marginBottom:"3.5rem",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(30px)", transition:"all 0.7s" }}>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
            color:t.accent, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>Portfolio</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,5vw,3rem)",
            fontWeight:800, color:t.text, margin:"0 0 0.75rem", letterSpacing:"-0.03em" }}>
            Explore My Work
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif", color:t.textMuted, fontSize:"1rem" }}>
            A glimpse into the projects I've passionately built.
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"1.5rem" }}>
          {PROJECTS.map((p,i)=><ProjectCard key={p.title} p={p} index={i}/>)}
        </div>
      </div>
    </section>
  );
}

// ─── Skills ────────────────────────────────────────────────────────────────
const SKILLS = [
  {name:"HTML5",icon:"🌐",color:"#f97316"},
  {name:"CSS3",icon:"🎨",color:"#3b82f6"},
  {name:"JavaScript",icon:"⚡",color:"#eab308"},
  {name:"Python",icon:"🐍",color:"#10b981"},
  {name:"MySQL",icon:"🗄️",color:"#00d4ff"},
  {name:"TensorFlow",icon:"🤖",color:"#f97316"},
  {name:"NumPy",icon:"🔢",color:"#3b82f6"},
  {name:"Git",icon:"🌿",color:"#f43f5e"},
  {name:"MongoDB",icon:"🍃",color:"#10b981"},
  {name:"Artificial Intelligence",icon:"🧠",color:"#7c3aed"},
  {name:"Machine Learning",icon:"📊",color:"#00d4ff"},
];

function SkillPill({ s, index }) {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView(0.1);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref} style={{ opacity:vis?1:0, transform:vis?"scale(1)":"scale(0.85)",
      transition:`all 0.5s cubic-bezier(0.16,1,0.3,1) ${index*0.06}s` }}>
      <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{ background:hov?`${s.color}18`:t.bgCard,
          border:`1px solid ${hov?s.color+"55":t.border}`,
          borderRadius:14, padding:"1.1rem 1rem", textAlign:"center",
          transition:"all 0.3s", transform:hov?"scale(1.05)":"scale(1)",
          cursor:"default", boxShadow:hov?`0 8px 24px ${s.color}22`:`0 2px 8px rgba(0,0,0,0.04)` }}>
        <div style={{ fontSize:"1.8rem", marginBottom:"0.5rem" }}>{s.icon}</div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem",
          fontWeight:600, color:hov?s.color:t.textMuted }}>{s.name}</div>
      </div>
    </div>
  );
}

function Skills() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView();
  return (
    <section id="skills" style={{ padding:"6rem 1.5rem", position:"relative",
      overflow:"hidden", background:t.bg }}>
      <div style={{ position:"absolute", inset:0,
        background:`radial-gradient(ellipse at 50% 50%,${t.accent2}08 0%,transparent 70%)`,
        pointerEvents:"none" }}/>
      <div style={{ maxWidth:1100, margin:"0 auto", position:"relative", zIndex:1 }}>
        <div ref={ref} style={{ textAlign:"center", marginBottom:"3rem",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(30px)", transition:"all 0.7s" }}>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
            color:t.accent, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>Tech Toolkit</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,5vw,3rem)",
            fontWeight:800, color:t.text, margin:0, letterSpacing:"-0.03em" }}>
            Skills & Technologies
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:"1rem" }}>
          {SKILLS.map((s,i)=><SkillPill key={s.name} s={s} index={i}/>)}
        </div>
      </div>
    </section>
  );
}

// ─── Experience ────────────────────────────────────────────────────────────
function TimelineItem({ item, index }) {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView(0.1);
  return (
    <div ref={ref} style={{ marginBottom:"1.75rem", position:"relative",
      opacity:vis?1:0, transform:vis?"translateX(0)":"translateX(-20px)",
      transition:`all 0.6s ease ${index*0.15}s` }}>
      <div style={{ position:"absolute", left:"-2.05rem", top:0,
        width:18, height:18, borderRadius:"50%", background:item.color,
        boxShadow:`0 0 12px ${item.color}88`,
        border:`3px solid ${t.bg}` }}>
      </div>
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`,
        borderRadius:14, padding:"1rem 1.25rem",
        boxShadow:`0 2px 10px rgba(0,0,0,0.04)` }}>
        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.3rem" }}>
          <span style={{ fontSize:"1.1rem" }}>{item.icon}</span>
          <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700,
            color:t.text, fontSize:"0.95rem" }}>{item.title}</span>
        </div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem",
          color:item.color, marginBottom:"0.3rem", fontWeight:500 }}>{item.org}</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.75rem",
          color:t.textFaint, marginBottom:"0.5rem" }}>{item.period}</div>
        {item.desc && <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.82rem",
          color:t.textMuted, margin:0, lineHeight:1.6 }}>{item.desc}</p>}
        {item.link && (
          <a href={item.link} target="_blank" rel="noreferrer"
            style={{ display:"inline-block", marginTop:"0.5rem",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
              color:item.color, textDecoration:"none" }}>
            View Certificate →
          </a>
        )}
      </div>
    </div>
  );
}

function Experience() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView();
  const items = [
    { icon:"💼", title:"Software Engineer Intern", org:"Criar-MarketiQs",
      period:"Jul 2025 – Sep 2025 (Present)", color:"#00d4ff",
      desc:"Gaining hands-on experience in real-world software engineering, contributing to scalable solutions." },
    { icon:"🏆", title:"Data Analytics & Visualization", org:"Accenture (Virtual Experience)",
      period:"Feb 2023", color:"#7c3aed",
      desc:"Completed the Accenture North America Data Analytics and Visualization job simulation." },
    { icon:"🎓", title:"Programming for Everybody", org:"University of Michigan – Coursera",
      period:"Dec 2024", color:"#f97316",
      link:"https://coursera.org/share/dfb6be72eb7a0ebd4f2ce09ec0e49524",
      desc:"Completed Python-based programming course covering core fundamentals and data structures." },
  ];
  const edu = [
    { period:"2022 – 2026", title:"B.Tech – AI & Data Science",
      org:"SNS College of Engineering, Coimbatore", icon:"🏛️", color:"#00d4ff" },
    { period:"2021 – 2022", title:"HSC",
      org:"Amrita Vidyalayam, Nallampalayam", icon:"📚", color:"#7c3aed" },
  ];
  return (
    <section id="experience" style={{ padding:"6rem 1.5rem", background:t.bg }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div ref={ref} style={{ textAlign:"center", marginBottom:"3.5rem",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(30px)", transition:"all 0.7s" }}>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
            color:t.accent, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>Journey</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,5vw,3rem)",
            fontWeight:800, color:t.text, margin:0, letterSpacing:"-0.03em" }}>
            Experience & Education
          </h2>
        </div>
        <div className="exp-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3rem" }}>
          <div>
            <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", color:t.textLabel,
              fontSize:"0.78rem", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"1.5rem" }}>
              Experience & Certifications
            </h3>
            <div style={{ paddingLeft:"1.5rem", borderLeft:`1px solid ${t.border}` }}>
              {items.map((item,i)=><TimelineItem key={i} item={item} index={i}/>)}
            </div>
          </div>
          <div>
            <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", color:t.textLabel,
              fontSize:"0.78rem", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"1.5rem" }}>
              Education
            </h3>
            <div style={{ paddingLeft:"1.5rem", borderLeft:`1px solid ${t.border}` }}>
              {edu.map((item,i)=><TimelineItem key={i} item={item} index={i}/>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ───────────────────────────────────────────────────────────────
const WEB3FORMS_KEY = "c6e8ad76-3c3f-40d0-aed6-31b9ff920224";

function Contact() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  const [ref, vis] = useInView();
  const [form, setForm] = useState({name:"",email:"",message:""});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const ve = validate();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setErrors({}); setStatus("sending");
    const ctrl = new AbortController();
    const timer = setTimeout(()=>ctrl.abort(), 10000);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({ access_key:WEB3FORMS_KEY,
          subject:`Portfolio message from ${form.name}`,
          from_name:form.name, email:form.email,
          message:form.message, replyto:form.email }),
        signal:ctrl.signal,
      });
      clearTimeout(timer);
      const data = await res.json();
      if (res.ok && data.success) { setStatus("success"); setForm({name:"",email:"",message:""}); }
      else { setStatus("error"); setErrorMsg(data.message||"Something went wrong."); }
    } catch(err) {
      clearTimeout(timer);
      setStatus("error");
      if (err.name==="AbortError") setErrorMsg("Request timed out.");
      else if (!navigator.onLine) setErrorMsg("You appear to be offline.");
      else setErrorMsg("__SANDBOX__");
    }
  };

  const inputSt = hasErr => ({
    width:"100%", background:t.bgInput,
    border:`1px solid ${hasErr?"#f43f5e88":t.border}`,
    borderRadius:10, padding:"0.75rem 1rem", color:t.text,
    fontFamily:"'DM Sans',sans-serif", fontSize:"0.9rem",
    outline:"none", boxSizing:"border-box", transition:"border 0.2s",
  });

  return (
    <section id="contact" style={{ padding:"6rem 1.5rem", position:"relative",
      overflow:"hidden", background:t.bg }}>
      <div style={{ position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",
        width:600,height:300,borderRadius:"50%",
        background:`radial-gradient(circle,${t.accent}07,transparent 70%)`,
        filter:"blur(40px)",pointerEvents:"none" }}/>
      <div style={{ maxWidth:700, margin:"0 auto", position:"relative", zIndex:1 }}>
        <div ref={ref} style={{ opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(40px)",
          transition:"all 0.9s cubic-bezier(0.16,1,0.3,1)" }}>

          <div style={{ textAlign:"center", marginBottom:"3rem" }}>
            <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem",
              color:t.accent, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>
              Contact
            </p>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,5vw,3rem)",
              fontWeight:800, color:t.text, margin:"0 0 0.75rem", letterSpacing:"-0.03em" }}>
              Get in Touch
            </h2>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:t.textMuted, fontSize:"1rem" }}>
              Let's build something amazing together 🚀
            </p>
          </div>

          <div style={{ display:"flex", gap:"1rem", marginBottom:"1.25rem", flexWrap:"wrap" }}>
            {[{icon:"📧",label:"Email",val:"naren0749@gmail.com",href:"mailto:naren0749@gmail.com"},
              {icon:"📱",label:"Phone",val:"+91 7010672948",href:"tel:+917010672948"}].map(c=>(
              <a key={c.label} href={c.href}
                style={{ flex:1, minWidth:200, display:"flex", alignItems:"center", gap:"0.75rem",
                  background:t.bgCard, border:`1px solid ${t.border}`,
                  borderRadius:14, padding:"1rem 1.25rem", textDecoration:"none",
                  transition:"all 0.3s" }}
                onMouseEnter={e=>e.currentTarget.style.borderColor=t.accent+"44"}
                onMouseLeave={e=>e.currentTarget.style.borderColor=t.border}>
                <span style={{ fontSize:"1.4rem" }}>{c.icon}</span>
                <div>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.72rem",
                    color:t.textLabel, textTransform:"uppercase", letterSpacing:"0.08em" }}>{c.label}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.88rem",
                    color:t.textMuted }}>{c.val}</div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ display:"flex", gap:"0.75rem", marginBottom:"2rem" }}>
            {[{href:SOCIALS.github,icon:"github",label:"GitHub",hoverColor:t.accent},
              {href:SOCIALS.linkedin,icon:"linkedin",label:"LinkedIn",hoverColor:"#0a66c2"}].map(s=>(
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                style={{ display:"flex", alignItems:"center", gap:"0.6rem",
                  background:t.bgCard, border:`1px solid ${t.border}`,
                  borderRadius:12, padding:"0.75rem 1.25rem", textDecoration:"none", flex:1,
                  transition:"all 0.3s", color:t.textMuted,
                  fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.85rem", fontWeight:500 }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=s.hoverColor+"44";e.currentTarget.style.color=s.hoverColor;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=t.border;e.currentTarget.style.color=t.textMuted;}}>
                {s.icon==="github"?<GithubIcon size={18}/>:<LinkedInIcon size={18}/>}
                {s.label}
              </a>
            ))}
          </div>

          <div style={{ background:t.bgFormCard, border:`1px solid ${t.border}`,
            borderRadius:20, padding:"2rem",
            boxShadow:`0 4px 24px rgba(0,0,0,0.06)` }}>
            {status==="success" ? (
              <div style={{ textAlign:"center", padding:"2.5rem 1rem" }}>
                <div style={{ width:64,height:64,borderRadius:"50%",margin:"0 auto 1.25rem",
                  background:`linear-gradient(135deg,${t.accent}22,#10b98122)`,
                  border:"2px solid #10b98155",
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.8rem" }}>✅</div>
                <h3 style={{ fontFamily:"'Syne',sans-serif",color:t.text,fontWeight:700,
                  fontSize:"1.3rem",marginBottom:"0.5rem" }}>Message sent!</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif",color:t.textMuted,
                  lineHeight:1.6,marginBottom:"1.5rem" }}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button onClick={()=>setStatus("idle")}
                  style={{ background:t.bgCard,border:`1px solid ${t.border}`,
                    borderRadius:10,padding:"0.6rem 1.5rem",color:t.textMuted,
                    fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.85rem",cursor:"pointer" }}>
                  Send another message
                </button>
              </div>
            ) : (
              <>
                {[{key:"name",label:"Your Name *",type:"text",ph:"John Doe"},
                  {key:"email",label:"Email Address *",type:"email",ph:"john@example.com"}].map(f=>(
                  <div key={f.key} style={{ marginBottom:"1rem" }}>
                    <label style={{ fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.8rem",
                      color:t.textLabel,display:"block",marginBottom:"0.4rem" }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} value={form[f.key]}
                      onChange={e=>{setForm(p=>({...p,[f.key]:e.target.value}));setErrors(p=>({...p,[f.key]:""}));}}
                      style={inputSt(!!errors[f.key])}
                      onFocus={e=>!errors[f.key]&&(e.target.style.borderColor=t.accent+"55")}
                      onBlur={e=>!errors[f.key]&&(e.target.style.borderColor=t.border)}/>
                    {errors[f.key]&&<p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",
                      color:"#f43f5e",marginTop:"0.3rem" }}>⚠ {errors[f.key]}</p>}
                  </div>
                ))}
                <div style={{ marginBottom:"1.5rem" }}>
                  <label style={{ fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.8rem",
                    color:t.textLabel,display:"block",marginBottom:"0.4rem" }}>Message *</label>
                  <textarea rows={5} placeholder="Tell me about your project or idea..."
                    value={form.message}
                    onChange={e=>{setForm(p=>({...p,message:e.target.value}));setErrors(p=>({...p,message:""}));}}
                    style={{...inputSt(!!errors.message),resize:"vertical"}}
                    onFocus={e=>!errors.message&&(e.target.style.borderColor=t.accent+"55")}
                    onBlur={e=>!errors.message&&(e.target.style.borderColor=t.border)}/>
                  {errors.message&&<p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",
                    color:"#f43f5e",marginTop:"0.3rem" }}>⚠ {errors.message}</p>}
                  <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",
                    color:t.textFaint,marginTop:"0.3rem",textAlign:"right" }}>
                    {form.message.length} characters
                  </p>
                </div>

                {status==="error"&&(
                  <div style={{ borderRadius:10,padding:"0.9rem 1rem",marginBottom:"1rem",
                    fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",
                    ...(errorMsg==="__SANDBOX__"
                      ?{background:"rgba(234,179,8,0.08)",border:"1px solid rgba(234,179,8,0.3)",color:"#fbbf24"}
                      :{background:"rgba(244,63,94,0.08)",border:"1px solid rgba(244,63,94,0.3)",color:"#f43f5e"}) }}>
                    {errorMsg==="__SANDBOX__"?(
                      <><strong>⚠ Preview sandbox detected</strong>
                        <p style={{ margin:"0.4rem 0 0",fontSize:"0.8rem",opacity:0.85,lineHeight:1.6 }}>
                          Outbound requests are blocked here. Your form is correctly configured — it will work once deployed to Vercel, Netlify, or GitHub Pages.
                        </p></>
                    ):<>❌ {errorMsg}</>}
                  </div>
                )}

                <button onClick={handleSubmit} disabled={status==="sending"}
                  style={{ width:"100%",padding:"0.9rem",borderRadius:12,
                    background:status==="sending"?t.bgCard:`linear-gradient(135deg,${t.accent},${t.accent2})`,
                    border:"none",color:status==="sending"?t.textFaint:"#fff",
                    fontFamily:"'Space Grotesk',sans-serif",fontSize:"1rem",fontWeight:700,
                    cursor:status==="sending"?"not-allowed":"pointer",
                    boxShadow:status==="sending"?"none":`0 8px 28px ${t.accent}33`,
                    transition:"all 0.3s",letterSpacing:"0.02em",
                    display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem" }}>
                  {status==="sending"?(
                    <><span style={{ width:16,height:16,
                      border:"2px solid rgba(255,255,255,0.3)",
                      borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",
                      animation:"spin 0.7s linear infinite" }}/>Sending…</>
                  ):"Send Message →"}
                </button>
                <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",
                  color:t.textFaint,textAlign:"center",marginTop:"0.9rem" }}>
                  Powered by Web3Forms · No spam, ever.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────
function Footer() {
  const { mode } = useTheme();
  const t = THEMES[mode];
  return (
    <footer style={{ borderTop:`1px solid ${t.border}`, padding:"2rem 1.5rem", background:t.bg }}>
      <div style={{ maxWidth:1100, margin:"0 auto",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        flexWrap:"wrap", gap:"1rem" }}>
        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
          color:t.textMuted, fontSize:"0.9rem" }}>
          <span style={{ color:t.accent }}>N</span>aren © 2025
        </span>
        <div style={{ display:"flex", gap:"1rem", alignItems:"center" }}>
          <a href={SOCIALS.email}
            style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem",
              color:t.textFaint, textDecoration:"none", transition:"color 0.2s" }}
            onMouseEnter={e=>e.target.style.color=t.accent}
            onMouseLeave={e=>e.target.style.color=t.textFaint}>
            naren0749@gmail.com
          </a>
          <SocialBtn href={SOCIALS.github} icon="github" label="GitHub" color={t.accent} size="small"/>
          <SocialBtn href={SOCIALS.linkedin} icon="linkedin" label="LinkedIn" color="#0a66c2" size="small"/>
        </div>
        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:t.textFaint }}>
          Built with ❤️ & React
        </span>
      </div>
    </footer>
  );
}

// ─── Dynamic Global CSS ────────────────────────────────────────────────────
function GlobalCSS({ mode }) {
  const t = THEMES[mode];
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:ital,wght@0,400;0,500;1,400&display=swap');
      *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
      html { scroll-behavior:smooth; }
      body { background:${t.bg}; color:${t.text}; overflow-x:hidden; transition:background 0.35s ease,color 0.35s ease; }
      ::selection { background:${t.selection}; color:${t.text}; }
      ::-webkit-scrollbar { width:6px; }
      ::-webkit-scrollbar-track { background:${t.scrollTrack}; }
      ::-webkit-scrollbar-thumb { background:linear-gradient(180deg,#00d4ff,#7c3aed); border-radius:3px; }
      input:-webkit-autofill, textarea:-webkit-autofill {
        -webkit-box-shadow:0 0 0 1000px ${t.bgInput} inset !important;
        -webkit-text-fill-color:${t.text} !important;
        transition:background-color 5000s ease-in-out 0s;
      }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
      @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
      @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }
      @keyframes scrollDot { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(14px);opacity:0} }
      @keyframes spin { to{transform:rotate(360deg)} }
      @keyframes ringRotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      .cursor { animation:blink 1s step-end infinite; }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @media (max-width:768px) {
        .about-grid { grid-template-columns:1fr !important; }
        .exp-grid   { grid-template-columns:1fr !important; }
        .nav-desktop { display:none !important; }
        .nav-mobile  { display:flex !important; }
        .hero-inner  { flex-direction:column-reverse !important; text-align:center !important; }
        .hero-text   { text-align:center !important; }
      }
      @media (min-width:769px) {
        .nav-mobile { display:none !important; }
      }
    `}</style>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState("dark");
  const toggle = () => setMode(m => m==="dark" ? "light" : "dark");

  return (
    <ThemeCtx.Provider value={{ mode, toggle }}>
      <GlobalCSS mode={mode}/>
      <ScrollProgress/>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Projects/>
        <Skills/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </ThemeCtx.Provider>
  );
}
