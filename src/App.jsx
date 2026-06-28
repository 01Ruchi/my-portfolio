import React, { useState, useEffect, useLayoutEffect, useRef } from "react";

/*
  Ruchi Dwivedi — Portfolio  (paste into src/App.jsx)
  Single component, no external deps.

  EDIT ME:
   • LINKS below  → GitHub + Email are still placeholders, add them later.
   • Project images → replace each <Placeholder/> with <img className="ph-img" src="..." />
*/

const LINKS = {
  resume:
    "https://drive.google.com/file/d/1FsMyMG1uJZ11NjqdCduP0zbgMJyinP6I/view",
  linkedin: "https://www.linkedin.com/in/ruchi-dwivedi-ba02a7281/",
  drive:
    "https://drive.google.com/drive/folders/1sEQCag_dYq_NFQwrLq0ZrnZBqU47pzQp", // work / project files
  github: "https://github.com/01Ruchi/", // ← add later
  email: "https://mail.google.com/mail/?view=cm&to=xibruchidwivedi@gmail.com", // ← add later
};

const ROLES = [
  "Embedded Systems",
  "Custom PCBs",
  "VLSI & Compact Modeling",
  "EV Telemetry",
  "IoT Pipelines",
];

const SKILLS = [
  { group: "Languages", items: ["Embedded C", "Python (ML)", "Verilog"] },
  {
    group: "MCUs & Silicon",
    items: ["AVR · ATtiny / ATmega2560", "ARM", "ESP32", "FPGA · Tang Nano"],
  },
  { group: "Interfaces", items: ["I²C", "SPI", "UART", "CAN", "MQTT"] },
  {
    group: "Tools",
    items: [
      "Proteus",
      "LTspice",
      "Keysight ADS",
      "Node-RED",
      "Grafana",
      "MySQL",
    ],
  },
  {
    group: "Domains",
    items: [
      "PCB Design",
      "Power Electronics",
      "IoT",
      "VLSI / Compact Modeling",
      "EV Telemetry",
    ],
  },
];

const FILTERS = ["All", "PCB", "Embedded", "FPGA", "IoT"];

const PROJECTS = [
  {
    id: "attiny",
    kicker: "Custom PCB",
    title: "ATtiny Development Board",
    img: "3D render of the fabricated ATtiny board",
    image: "/attiny.jpeg",
    tags: ["PCB", "AVR", "Embedded"],
    blurb:
      "A compact, breadboard-friendly dev board for the ATtiny — taken from schematic all the way to a fabricated PCB.",
    features: [
      "USB-C interface with proper CC configuration",
      "External clock and decoupling for stable operation",
      "GPIO, ADC, and SPI broken out to headers",
      "Compact, modular board layout",
    ],
    learned: [
      "MCU hardware design & pin mapping",
      "Power decoupling and signal routing",
    ],
  },
  {
    id: "esp32-relay",
    kicker: "Custom PCB · Power",
    title: "ESP32 16-Channel Relay Control System",
    img: "Populated 16-channel relay control PCB",
    image: "/relaypcb.jpeg",
    tags: ["PCB", "Embedded"],
    blurb:
      "An industrial-style relay controller that drives 16 outputs over CAN and I²C, with a clean three-rail power tree.",
    features: [
      "16-channel relay control via MCP23017 + ULN2803A",
      "CAN communication using SN65HVD230",
      "USB-UART programming over CP2102",
      "Multi-stage power: 12 V → 5 V → 3.3 V",
      "I²C-based GPIO expansion",
    ],
    learned: [
      "Multi-voltage power system design",
      "Communication protocols — I²C, UART, CAN",
    ],
  },
  {
    id: "telemetry-fpga",
    kicker: "System · FPGA + ESP32 co-design",
    title: "Advanced Vehicle Telemetry & FPGA Alert System",
    img: "Telemetry breadboard, Grafana dashboard & Node-RED flow",
    image: "/fpga.jpeg",
    tags: ["FPGA", "IoT", "Embedded"],
    blurb:
      "A real-time vehicle telemetry platform: sensor data is published over MQTT, stored in MySQL, charted in Grafana, and an FPGA + ESP32 pair fires instant hardware safety alerts.",
    stack: [
      "ESP32",
      "FPGA",
      "Verilog",
      "MQTT",
      "Node-RED",
      "MySQL",
      "Grafana",
      "Embedded C",
    ],
    result:
      "Deployed the full telemetry pipeline with FPGA-based real-time alerts.",
  },
  {
    id: "nrz",
    kicker: "Signals",
    title: "NRZ Line Coding on ATmega2560",
    img: "Oscilloscope trace of the NRZ bitstream",
    image: "/nrz.jpeg",
    tags: ["Embedded", "Signals"],
    blurb:
      "Generated and validated digital line-coding signals with timing-critical GPIO control, verified on a scope.",
    features: [
      "Digital bitstream generated via GPIO pins",
      "Precise timing control using delays",
      "Real-time signal observation on an oscilloscope",
    ],
    learned: [
      "Line-coding fundamentals + Proteus",
      "ATmega2560 programming in Embedded C",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "VLSI Intern",
    org: "IIT Kanpur",
    date: "May – Jul 2026",
    status: "Ongoing",
    image: "",
    points: [
      "Parameter extraction and compact modeling of semiconductor devices",
      "Working with BSIM4 model cards in Keysight Advanced Design System",
    ],
  },
  {
    role: "Data Analysis Intern",
    org: "Linde Engineering Pvt. Ltd.",
    date: "Jun – Jul 2025",
    image: "",
    points: [
      "Built a Python automation pipeline to extract and structure multi-invoice BOE PDF data",
      "Generated automated reports with 100+ mapped fields",
      "Stack: Pandas, OpenPyXL, PyMuPDF",
    ],
    link: {
      label: "View project",
      href: "https://drive.google.com/drive/folders/15cUOnUf6YQJWqLKzRkY2TvEaeDatCT8c",
    },
  },
  {
    role: "Telemetry & Cost — Team Sovereign",
    org: "eBAJA · National EV Motorsport",
    date: "Competition team",
    image: "",
    points: [
      "Calibrated a shunt-based current sensor (op-amp amplified) and a Hall-effect RPM sensor for EV telemetry",
      "Delivered the cost presentation at the national competition",
    ],
    awards: ["AIR 6 — Cost Event", "AIR 5 — CAE Event"],
  },
];

const WORKSHOPS = [
  {
    title: "50-hour EV Skill Development Program",
    image: "",
    body: "Completed the full program and delivered the closing technical presentation to the HoD and Director — as the sole speaker.",
  },
  {
    title: "Semicon @ 2030 — 55th Mid-term Symposium",
    image: "",
    body: "Two days of sessions with experts from ISRO, Synopsys, Micron, and Siemens on semiconductor trends and India's global position.",
  },
  {
    title: "Drone Technology Workshop",
    image: "",
    body: "Hands-on UAV build: assembled an F450 quadcopter with Ardupilot / NAZA-M V2 — motor mounting, GPS integration, and ESC soldering.",
  },
  {
    title: "IoT Telemetry Workshop",
    image: "",
    body: "Built an end-to-end pipeline — ESP32 + DHT11 → MQTT → Node-RED → Grafana — covering brokers, clients, and cloud.",
  },
];

const NAV = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "workshops", label: "Workshops" },
  { id: "contact", label: "Contact" },
];

const TRACE =
  "M0 40 H120 L150 40 L165 14 L195 66 L225 40 H360 L390 40 L405 16 L435 64 L465 40 H620 L650 40 L665 18 L695 62 L725 40 H1000";

/* ── inline icons (no deps) ── */
const Ico = {
  resume: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
  linkedin: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-4 0v6h-4v-9h4v1.5" />
      <rect x="2" y="9" width="4" height="11" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  github: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  drive: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="m8 3 8 0 5 9-8 0zM8 3 3 12l4 7 4-7zM7 19h10l-2.5-4H9.5z" />
    </svg>
  ),
  arrow: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  sun: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (p) => (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  ),
};

function usePrefersReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(m.matches);
    on();
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return r;
}

function Placeholder({ label }) {
  return (
    <div className="ph" role="img" aria-label={"Placeholder for " + label}>
      <span className="ph-tick ph-tl" />
      <span className="ph-tick ph-tr" />
      <span className="ph-tick ph-bl" />
      <span className="ph-tick ph-br" />
      <span className="ph-cap">
        IMG · replace<em>{label}</em>
      </span>
    </div>
  );
}

export default function Portfolio() {
  const reduce = usePrefersReducedMotion();
  const [theme, setTheme] = useState(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t) return t;
    } catch {}
    try {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches)
        return "dark";
    } catch {}
    return "light";
  });
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState("");
  const reticle = useRef(null);
  const progress = useRef(null);
  const navRef = useRef(null);

  /* apply theme */
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  /* scroll reveal (sections only — projects animate on their own) */
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    if (reduce) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.14 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [reduce]);

  /* active nav */
  useEffect(() => {
    const secs = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* scroll: progress trace + nav state */
  useEffect(() => {
    const bar = progress.current,
      nav = navRef.current;
    let ticking = false;
    const update = () => {
      const h = document.documentElement,
        y = h.scrollTop;
      const p = y / (h.scrollHeight - h.clientHeight || 1);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      if (nav) nav.classList.toggle("scrolled", y > 14);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* EC cursor reticle (desktop, motion-on only) */
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;
    const el = reticle.current;
    if (!el) return;
    document.body.classList.add("reticle-on");
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      raf;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      el.style.opacity = "";
    };
    const leave = () => {
      el.style.opacity = "0";
    };
    const over = (e) => {
      if (e.target.closest("a,button,.card,.chip")) el.classList.add("big");
    };
    const out = (e) => {
      if (e.target.closest("a,button,.card,.chip")) el.classList.remove("big");
    };
    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      el.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("reticle-on");
    };
  }, [reduce]);

  const shown = PROJECTS.filter(
    (p) => filter === "All" || p.tags.includes(filter),
  );
  const nodes = [...Array(6)].map((_, i) => ({
    l: [12, 78, 30, 64, 46, 88][i],
    t: [22, 16, 70, 60, 38, 80][i],
    d: i * 0.7,
  }));

  return (
    <div className="page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="progress" ref={progress} aria-hidden="true" />
      <div className="reticle" ref={reticle} aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="13" />
          <line x1="20" y1="2" x2="20" y2="8" />
          <line x1="20" y1="32" x2="20" y2="38" />
          <line x1="2" y1="20" x2="8" y2="20" />
          <line x1="32" y1="20" x2="38" y2="20" />
          <circle className="dot" cx="20" cy="20" r="1.6" />
        </svg>
      </div>

      {/* NAV */}
      <header className="nav" ref={navRef}>
        <div className="nav-in">
          <a className="brand" href="#top">
            <span className="brand-dot" />
            Ruchi&nbsp;Dwivedi
          </a>
          <nav className="nav-links">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={"#" + n.id}
                className={active === n.id ? "on" : ""}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark"
                ? Ico.sun({ className: "i18" })
                : Ico.moon({ className: "i18" })}
            </button>
            <a
              className="btn btn-sm"
              href={LINKS.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé {Ico.arrow({ className: "i12" })}
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="hero">
        <div className="hero-bg" aria-hidden="true">
          {nodes.map((n, i) => (
            <span
              key={i}
              className="node"
              style={{
                left: n.l + "%",
                top: n.t + "%",
                animationDelay: n.d + "s",
              }}
            />
          ))}
        </div>
        <div className="wrap">
          <p className="eyebrow">ECE Undergrad · Embedded · PCB · VLSI</p>
          <h1 className="name">Ruchi Dwivedi</h1>
          <p className="type-line">
            Building <span className="type">{ROLES.join(" · ")}</span>
          </p>
          <p className="lede">
            Electronics &amp; Communication undergrad designing embedded systems
            and custom PCBs — and now modeling the silicon underneath them.
          </p>
          <div className="cta">
            <a
              className="btn btn-primary"
              href={LINKS.resume}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.resume({ className: "i16" })} Résumé
            </a>
            <a
              className="btn"
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.linkedin({ className: "i16" })} LinkedIn
            </a>
            <a
              className="btn"
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.github({ className: "i16" })} GitHub
            </a>
            <a
              className="btn"
              href={LINKS.email}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.mail({ className: "i16" })} Email
            </a>
          </div>
          <svg
            className="trace"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path id="tracePath" className="trace-line" d={TRACE} />
            {!reduce && (
              <circle className="trace-pulse" r="4" cx="0" cy="0">
                <animateMotion dur="3.4s" repeatCount="indefinite">
                  <mpath xlinkHref="#tracePath" />
                </animateMotion>
              </circle>
            )}
          </svg>
          <dl className="spec">
            <div>
              <dt>Focus</dt>
              <dd>Embedded · PCB · Silicon</dd>
            </div>
            <div>
              <dt>Interfaces</dt>
              <dd>I²C · SPI · UART · CAN</dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd>VLSI Intern, IIT Kanpur</dd>
            </div>
          </dl>
          <span className="rev">REV — 2026.06</span>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="band">
        <div className="wrap">
          <SectionHead n="Skills" sub="The toolkit, from firmware to fab." />
          <div className="skill-grid">
            {SKILLS.map((s, i) => (
              <div
                className="skill-col reveal"
                key={s.group}
                style={{ transitionDelay: i * 70 + "ms" }}
              >
                <h3>{s.group}</h3>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="band band-alt">
        <div className="wrap">
          <SectionHead
            n="Projects"
            sub="Hardware designed, built, and verified."
          />
          <div className="filters reveal">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={"chip" + (filter === f ? " is-on" : "")}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="proj-grid" key={filter}>
            {shown.map((p, i) => (
              <article
                className="card"
                key={p.id}
                style={{ animationDelay: i * 80 + "ms" }}
              >
                <div className="card-top">
                  <span className="kicker">{p.kicker}</span>
                  <h3>{p.title}</h3>
                </div>
                {p.image ? (
                  <img
                    className="ph-img"
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                  />
                ) : (
                  <Placeholder label={p.img} />
                )}
                <p className="blurb">{p.blurb}</p>
                {p.stack && (
                  <div className="tagrow">
                    {p.stack.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {p.features && (
                  <div className="cols">
                    <div>
                      <h4>Key features</h4>
                      <ul className="dash">
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    {p.learned && (
                      <div>
                        <h4>What I learned</h4>
                        <ul className="dash">
                          {p.learned.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                {p.result && <p className="result">→ {p.result}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="band">
        <div className="wrap">
          <SectionHead
            n="Experience"
            sub="Internships, teams, and competition wins."
          />
          <div className="timeline">
            {EXPERIENCE.map((e, i) => (
              <div
                className="t-item reveal reveal-left"
                key={i}
                style={{ transitionDelay: i * 90 + "ms" }}
              >
                <div className="t-marker" />
                <div className={"t-body" + (e.image ? " with-img" : "")}>
                  <div className="t-main">
                    <div className="t-head">
                      <h3>
                        {e.role}
                        {e.status && <span className="badge">{e.status}</span>}
                      </h3>
                      <span className="t-date">{e.date}</span>
                    </div>
                    <p className="t-org">{e.org}</p>
                    <ul className="dash">
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    {e.awards && (
                      <div className="tagrow">
                        {e.awards.map((a) => (
                          <span key={a} className="tag tag-gold">
                            {a}
                          </span>
                        ))}
                      </div>
                    )}
                    {e.link && (
                      <a
                        className="inline-link"
                        href={e.link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {e.link.label} {Ico.arrow({ className: "i12" })}
                      </a>
                    )}
                  </div>
                  {e.image && (
                    <img
                      className="t-img"
                      src={e.image}
                      alt={e.role}
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSHOPS */}
      <section id="workshops" className="band band-alt">
        <div className="wrap">
          <SectionHead
            n="Workshops & Learning"
            sub="Where the hands-on practice happened."
          />
          <div className="ws-grid">
            {WORKSHOPS.map((w, i) => (
              <div
                className={"ws reveal" + (w.image ? " has-img" : "")}
                key={w.title}
                style={{ transitionDelay: i * 70 + "ms" }}
              >
                {w.image && (
                  <img
                    className="ws-img"
                    src={w.image}
                    alt={w.title}
                    loading="lazy"
                  />
                )}
                <div className="ws-text">
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="wrap">
          <p className="eyebrow eyebrow-light">Let's build something</p>
          <h2 className="c-title">Open to embedded, PCB &amp; VLSI roles.</h2>
          <div className="cta">
            <a
              className="btn btn-primary"
              href={LINKS.email}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.mail({ className: "i16" })} Email me
            </a>
            <a
              className="btn btn-ghost"
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.linkedin({ className: "i16" })} LinkedIn
            </a>
            <a
              className="btn btn-ghost"
              href={LINKS.drive}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.drive({ className: "i16" })} Project files
            </a>
            <a
              className="btn btn-ghost"
              href={LINKS.resume}
              target="_blank"
              rel="noreferrer"
            >
              {Ico.resume({ className: "i16" })} Résumé
            </a>
          </div>
          <p className="foot">
            Ruchi Dwivedi · Electronics &amp; Communication Engineering ·{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </section>
    </div>
  );
}

function SectionHead({ n, sub }) {
  return (
    <div className="sec-head reveal">
      <span className="sec-rule" />
      <span className="sec-label">{n}</span>
      <p className="sec-sub">{sub}</p>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

:root{
  --paper:#F5F6F8; --surface:#FFFFFF; --ink:#15181E; --ink2:#3A4150; --muted:#5C6573;
  --line:#E5E8ED; --line2:#EDEFF3; --accent:#0B7285; --accent-ink:#0a5e6e; --on-accent:#FFFFFF;
  --tint:#E9F3F4; --gold:#9A6B1F; --gold-tint:#F6EEDD; --accent-glow:rgba(11,114,133,.45);
  --contact-bg:#10141b; --contact-fg:#FFFFFF; --contact-sub:#5fd0dc; --contact-foot:#7d8694;
  --ghost-bd:rgba(255,255,255,.28); --ghost-bd-h:rgba(255,255,255,.6);
  --maxw:1080px; --r:14px;
}
:root.dark{
  --paper:#0C1016; --surface:#141B25; --ink:#EAF0F4; --ink2:#C2CBD6; --muted:#8A95A4;
  --line:#222B37; --line2:#19202B; --accent:#1FB8CE; --accent-ink:#54D0E0; --on-accent:#062029;
  --tint:rgba(31,184,206,.13); --gold:#E2B65C; --gold-tint:rgba(226,182,92,.14); --accent-glow:rgba(31,184,206,.5);
  --contact-bg:#070B11; --contact-fg:#EAF0F4; --contact-sub:#54D0E0; --contact-foot:#8A95A4;
  --ghost-bd:rgba(255,255,255,.16); --ghost-bd-h:rgba(255,255,255,.4);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scrollbar-gutter:stable}
body{margin:0;background:var(--paper);color:var(--ink);transition:background-color .35s ease,color .35s ease}
body.reticle-on{cursor:default}
.page{min-height:100vh;background:var(--paper);
  font-family:'Inter',system-ui,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased;
  transition:background-color .35s ease}
.wrap{max-width:var(--maxw);margin:0 auto;padding:0 28px}
a{color:inherit;text-decoration:none}
h1,h2,h3{font-family:'Space Grotesk',sans-serif;letter-spacing:-.02em;margin:0}

/* scroll progress trace */
.progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:60;transform:scaleX(0);transform-origin:left;
  background:linear-gradient(90deg,var(--accent),var(--accent-ink));box-shadow:0 0 10px var(--accent-glow)}

/* EC reticle cursor */
.reticle{position:fixed;top:0;left:0;width:38px;height:38px;z-index:9999;pointer-events:none;opacity:.7;
  transition:opacity .25s ease;will-change:transform}
.reticle svg{width:100%;height:100%;overflow:visible;transition:transform .2s ease}
.reticle.big svg{transform:scale(1.7)}
.reticle circle,.reticle line{stroke:var(--accent);stroke-width:1.4;fill:none;filter:drop-shadow(0 0 5px var(--accent-glow))}
.reticle .dot{fill:var(--accent);stroke:none}

/* NAV */
.nav{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--paper) 80%,transparent);
  backdrop-filter:blur(12px);border-bottom:1px solid transparent;
  transition:background-color .35s,border-color .35s,box-shadow .3s}
.nav.scrolled{border-bottom-color:var(--line);box-shadow:0 8px 30px rgba(15,18,25,.07)}
:root.dark .nav.scrolled{box-shadow:0 8px 30px rgba(0,0,0,.45)}
.nav-in{max-width:var(--maxw);margin:0 auto;padding:15px 28px;display:flex;align-items:center;
  justify-content:space-between;gap:24px;transition:padding .25s ease}
.nav.scrolled .nav-in{padding:9px 28px}
.brand{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:15.5px;display:flex;align-items:center;gap:10px;flex-shrink:0}
.brand-dot{width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px var(--tint);
  transition:box-shadow .3s}
.brand:hover .brand-dot{box-shadow:0 0 0 5px var(--tint),0 0 10px var(--accent-glow)}
.nav-links{flex:1;display:flex;justify-content:center;gap:4px;font-size:14px}
.nav-links a{color:var(--muted);font-weight:500;padding:8px 15px;border-radius:9px;
  transition:color .18s,background .18s}
.nav-links a:hover{color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent)}
.nav-links a.on{color:var(--accent);background:var(--tint)}
.nav-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
.icon-btn{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:10px;
  border:1px solid var(--line);background:var(--surface);color:var(--ink2);cursor:pointer;transition:all .18s}
.icon-btn:hover{color:var(--accent);border-color:var(--accent);transform:translateY(-1px)}
.icon-btn svg{stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.i18{width:18px;height:18px}

/* buttons */
.btn{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;padding:10px 16px;border-radius:10px;
  border:1px solid var(--line);background:var(--surface);color:var(--ink);transition:transform .15s,border-color .15s,box-shadow .15s,background .2s}
.btn:hover{transform:translateY(-1px);border-color:var(--accent);box-shadow:0 6px 18px var(--accent-glow)}
.btn svg{stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.i16{width:16px;height:16px}.i12{width:13px;height:13px}
.btn-primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btn-primary:hover{filter:brightness(1.06)}
.btn-sm{padding:8px 13px;font-size:13px}
.btn-ghost{background:transparent;border-color:var(--ghost-bd);color:var(--contact-fg)}
.btn-ghost:hover{border-color:var(--ghost-bd-h);background:rgba(255,255,255,.08)}

/* HERO */
.hero{position:relative;padding:96px 0 72px;overflow:hidden}
.hero-bg{position:absolute;inset:0;z-index:0;opacity:.55;
  background-image:linear-gradient(var(--line2) 1px,transparent 1px),linear-gradient(90deg,var(--line2) 1px,transparent 1px);
  background-size:34px 34px;
  -webkit-mask-image:radial-gradient(120% 80% at 20% 12%,#000 0%,transparent 64%);mask-image:radial-gradient(120% 80% at 20% 12%,#000 0%,transparent 64%)}
.node{position:absolute;width:7px;height:7px;border-radius:50%;background:var(--accent);opacity:.32;
  box-shadow:0 0 0 4px var(--tint);animation:float 6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.hero .wrap{position:relative;z-index:1}
.eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:500;margin:0 0 18px}
.name{font-size:clamp(2.7rem,8vw,5.4rem);font-weight:700;line-height:.98;margin:0}
.type-line{font-family:'Space Grotesk',sans-serif;font-size:clamp(1.05rem,2.2vw,1.5rem);font-weight:500;
  color:var(--ink2);margin:18px 0 0;line-height:1.4;max-width:32ch}
.type{color:var(--accent);font-weight:600}
.lede{font-size:clamp(1.02rem,1.8vw,1.18rem);color:var(--muted);max-width:42ch;margin:16px 0 30px;line-height:1.55}
.cta{display:flex;flex-wrap:wrap;gap:11px}
.trace{width:100%;height:64px;margin:46px 0 8px;display:block}
.trace-line{fill:none;stroke:var(--accent);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.85;
  stroke-dasharray:2600;stroke-dashoffset:2600;animation:draw 2.4s .25s ease-out forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.trace-pulse{fill:var(--accent);filter:drop-shadow(0 0 6px var(--accent-glow))}
.spec{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:8px 0 0}
.spec>div{background:var(--surface);padding:16px 18px}
.spec dt{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
.spec dd{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:500;font-size:14px;color:var(--ink)}
.rev{display:inline-block;margin-top:16px;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--muted);letter-spacing:.14em}

/* sections */
.band{padding:80px 0;border-top:1px solid var(--line)}
.band-alt{background:var(--surface)}
.sec-head{margin-bottom:38px}
.sec-rule{display:block;width:0;height:2px;background:var(--accent);margin-bottom:14px;border-radius:2px;transition:width .55s cubic-bezier(.2,.7,.2,1) .15s}
.reveal.in .sec-rule{width:40px}
.sec-label{font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.sec-sub{font-family:'Space Grotesk',sans-serif;font-size:clamp(1.4rem,3vw,2rem);font-weight:600;letter-spacing:-.02em;color:var(--ink);margin:8px 0 0;max-width:24ch}

/* skills */
.skill-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.skill-col{background:var(--paper);padding:22px}
.band-alt .skill-col{background:var(--surface)}
.skill-col h3{font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:.06em;color:var(--accent);text-transform:uppercase;margin-bottom:14px}
.skill-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
.skill-col li{font-size:14px;color:var(--ink2)}

/* filters — fixed: active state always wins, no section override */
.filters{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:26px}
.chip{font-family:'JetBrains Mono',monospace;font-size:12.5px;padding:7px 15px;border-radius:999px;border:1px solid var(--line);
  background:var(--surface);color:var(--muted);cursor:pointer;transition:color .16s,background .16s,border-color .16s,transform .16s;-webkit-appearance:none;appearance:none}
.chip:hover{color:var(--ink);border-color:var(--accent);transform:translateY(-1px)}
.chip.is-on{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}

/* projects — self-contained entrance, remounts per filter via key */
.proj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:20px}
.card{background:var(--paper);border:1px solid var(--line);border-radius:var(--r);padding:22px;display:flex;flex-direction:column;
  opacity:1;animation:cardIn .55s both;transition:transform .2s,box-shadow .2s,border-color .2s}
.band-alt .card{background:var(--surface)}
.card:hover{transform:translateY(-3px);box-shadow:0 14px 32px var(--accent-glow);border-color:var(--accent)}
@keyframes cardIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.card-top .kicker{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.card-top h3{font-size:1.18rem;font-weight:600;margin:7px 0 14px;line-height:1.2;color:var(--ink)}
.blurb{font-size:14px;color:var(--muted);margin:14px 0 0}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:16px}
.cols h4{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink);margin:0 0 9px;font-weight:500}
ul.dash{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
ul.dash li{font-size:13.5px;color:var(--ink2);padding-left:15px;position:relative}
ul.dash li::before{content:"–";position:absolute;left:0;color:var(--accent)}
.tagrow{display:flex;flex-wrap:wrap;gap:7px;margin-top:16px}
.tag{font-family:'JetBrains Mono',monospace;font-size:11.5px;padding:4px 10px;border-radius:6px;background:var(--tint);color:var(--accent-ink)}
.tag-gold{background:var(--gold-tint);color:var(--gold)}
.result{margin:16px 0 0;font-size:14px;font-weight:500;color:var(--accent-ink);background:var(--tint);padding:11px 14px;border-radius:9px}

/* timeline */
.timeline{position:relative;padding-left:26px}
.timeline::before{content:"";position:absolute;left:5px;top:6px;bottom:6px;width:2px;background:var(--line)}
.t-item{position:relative;padding-bottom:34px}
.t-item:last-child{padding-bottom:0}
.t-marker{position:absolute;left:-26px;top:5px;width:12px;height:12px;border-radius:50%;background:var(--surface);border:2px solid var(--accent);box-shadow:0 0 0 4px var(--tint)}
.t-head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;flex-wrap:wrap}
.t-head h3{font-size:1.12rem;font-weight:600;display:flex;align-items:center;gap:10px;color:var(--ink)}
.badge{font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);background:var(--tint);padding:3px 8px;border-radius:6px}
.t-date{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--muted)}
.t-org{color:var(--accent-ink);font-weight:500;font-size:14px;margin:3px 0 11px}
.t-body.with-img{display:grid;grid-template-columns:1fr 220px;gap:24px;align-items:start}
.t-img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;border:1px solid var(--line);background:var(--paper);display:block}
.inline-link{display:inline-flex;align-items:center;gap:5px;color:var(--accent);font-weight:500;font-size:13.5px;margin-top:12px}
.inline-link svg{stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.inline-link:hover{text-decoration:underline}

/* workshops */
.ws-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
.ws{background:var(--paper);border:1px solid var(--line);border-radius:var(--r);padding:22px;border-left:3px solid var(--accent);transition:transform .18s,box-shadow .18s}
.band-alt .ws{background:var(--surface)}
.ws:hover{transform:translateY(-2px);box-shadow:0 10px 26px var(--accent-glow)}
.ws h3{font-size:1.02rem;font-weight:600;margin-bottom:9px;line-height:1.25;color:var(--ink)}
.ws p{font-size:13.5px;color:var(--muted);margin:0}
.ws-img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-bottom:16px;display:block;border:1px solid var(--line)}

/* contact */
.contact{background:var(--contact-bg);color:var(--contact-fg);padding:90px 0;transition:background-color .35s}
.eyebrow-light{color:var(--contact-sub)}
.c-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(1.8rem,4.5vw,3rem);font-weight:600;letter-spacing:-.02em;margin:0 0 30px;max-width:18ch;color:var(--contact-fg)}
.foot{margin:42px 0 0;font-family:'JetBrains Mono',monospace;font-size:12.5px;color:var(--contact-foot);letter-spacing:.04em}

/* placeholder image */
.ph{position:relative;aspect-ratio:16/9;border:1px dashed var(--line);border-radius:10px;margin-top:6px;
  background-color:var(--paper);background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:13px 13px;display:flex;align-items:center;justify-content:center}
.band-alt .ph{background-color:var(--paper)}
.ph-cap{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--muted);text-align:center;padding:0 18px;letter-spacing:.03em}
.ph-cap em{display:block;font-style:normal;opacity:.7;margin-top:3px;font-size:10.5px}
.ph-tick{position:absolute;width:8px;height:8px;border:1px solid var(--muted);opacity:.5}
.ph-tl{top:7px;left:7px;border-right:0;border-bottom:0}.ph-tr{top:7px;right:7px;border-left:0;border-bottom:0}
.ph-bl{bottom:7px;left:7px;border-right:0;border-top:0}.ph-br{bottom:7px;right:7px;border-left:0;border-top:0}
.ph-img{width:100%;aspect-ratio:16/9;object-fit:contain;background:var(--paper);border:1px solid var(--line);border-radius:10px;margin-top:6px;display:block;padding:8px}

/* scroll reveal */
.reveal{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}
.reveal-left{transform:translateX(-26px)}

@media (max-width:760px){
  .nav-links{display:none}
  .spec{grid-template-columns:1fr}
  .cols{grid-template-columns:1fr}
  .t-body.with-img{grid-template-columns:1fr}
  .t-img{max-width:320px}
  .hero{padding:64px 0 54px}
  .band{padding:60px 0}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *{animation:none!important;transition:none!important}
  .reveal{opacity:1;transform:none}
  .trace-line{stroke-dashoffset:0}
}
`;
