import React, { useEffect, useRef, useState } from "react";
import {
  Blocks,
  Boxes,
  Braces,
  DatabaseZap,
  Download,
  PanelsTopLeft,
  Webhook,
} from "lucide-react";
import resumeUrl from "../resume.pdf";
import "./../styles.css";

const skillGroups = [
  {
    title: <>Frontend<br />Technologies</>,
    skills: [
      ["HTML5", "devicon-html5-plain colored"],
      ["CSS3", "devicon-css3-plain colored"],
      ["JavaScript", "devicon-javascript-plain colored"],
      ["AngularJS", "devicon-angularjs-plain colored"],
      ["React", "devicon-react-original colored"],
      ["Bootstrap", "devicon-bootstrap-plain colored"],
    ],
  },
  {
    title: <>Backend<br />Technologies</>,
    skills: [
      ["PHP", "devicon-php-plain colored"],
      ["RESTful APIs", Braces],
      ["Webhooks", Webhook],
      ["MVC", Boxes],
    ],
  },
  {
    title: <>Database<br />Technologies</>,
    skills: [
      ["MySQL", "devicon-mysql-original colored"],
      ["PostgreSQL", "devicon-postgresql-plain colored"],
      ["MongoDB", "devicon-mongodb-plain colored"],
    ],
  },
  {
    title: "Tools",
    skills: [["Git", "devicon-git-plain colored"]],
  },
];

const experience = [
  {
    date: "SEP 2023 — PRESENT",
    name: "Product Developer",
    organization: "Lepide",
    details: [
      "Work as a Software Developer in Lepide's product development team, building and enhancing Lepide software.",
      "Develop responsive user interfaces with HTML, CSS, JavaScript, and React, ensuring consistent performance across devices and browsers.",
      "Build and maintain server-side features with PHP and integrate applications with MySQL and PostgreSQL databases.",
      "Design and consume RESTful APIs to enable secure, reliable communication between frontend and backend systems.",
      "Implement JWT-based authentication and authorization to protect user sessions and application resources.",
      "Collaborate with UI/UX and cross-functional teams to convert product requirements into user-friendly, high-quality features.",
      "Debug complex issues, fix bugs, and optimize application performance while following clean and maintainable coding practices.",
      "Use Git for version control, branch management, code reviews, and collaborative development throughout the software lifecycle.",
    ],
  },
  {
    date: "NOV 2022 — MAY 2023",
    name: "Frontend Developer",
    organization: "Dimension Angle Technosolutions",
    detail:
      "Converted PSD designs to responsive interfaces using HTML, CSS, JavaScript, Bootstrap, and PHP. Improved page speed and SEO through code optimization.",
  },
  {
    date: "MAR 2022 — JUL 2022",
    name: "Frontend Developer",
    organization: "Techsyneric Technologies",
    detail:
      "Updated interfaces and built responsive pages across browsers and devices using HTML, CSS, JavaScript, and Bootstrap.",
  },
];

const education = [
  {
    date: "2022 — 2024",
    name: "Master of Business Administration",
    organization: "Swami Vivekanand Subharti University",
    detail:
      "Meerut, Uttar Pradesh. Business and management studies supporting a stronger foundation in product and team environments.",
  },
  {
    date: "JAN 2017 — JAN 2021",
    name: "Bachelor of Computer Applications",
    organization: "Swami Vivekanand Subharti University",
    detail:
      "Meerut, Uttar Pradesh. A foundation in computer applications, software development, and technical problem-solving.",
  },
];

function SectionKicker({ number, children }) {
  return (
    <div className="section-kicker">
      <span>{number}</span>
      <span className="kicker-rule" />
      <span>{children}</span>
    </div>
  );
}

function SkillTag({ name, icon }) {
  const isIconClass = typeof icon === "string";
  const Icon = icon;
  return (
    <span className="skill-tag">
      {isIconClass ? (
        <i className={icon} aria-hidden="true" />
      ) : (
        <Icon aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  );
}

function Timeline({ items, label }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="timeline" aria-label={label}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const detailsId = `${label.replace(/\s+/g, "-").toLowerCase()}-${index}`;
        return (
          <article
            className={`timeline-item editorial-row${isOpen ? " is-open" : ""}`}
            data-index={String(index + 1).padStart(2, "0")}
            key={`${item.date}-${item.name}`}
          >
            <button
              className="timeline-trigger"
              type="button"
              aria-expanded={isOpen}
              aria-controls={detailsId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className="timeline-date">{item.date}</span>
              <span className="timeline-name">
                {item.name} <small>· {item.organization}</small>
              </span>
              <span className="timeline-chevron" aria-hidden="true">+</span>
            </button>
            <div className="timeline-details" id={detailsId} hidden={!isOpen}>
              {item.details ? (
                <ul>
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              ) : (
                <p>{item.detail}</p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function TalkToAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("");
  const [listening, setListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const recognitionRef = useRef(null);

  const stopAudio = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const ask = async (prompt) => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) {
      setStatus("Enter a question first.");
      return;
    }

    setStatus("Thinking...");
    setAnswer("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmedPrompt }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to reach the AI service.");
      }

      setAnswer(result.answer);
      setStatus("");

      if (speechEnabled && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(result.answer);
        utterance.onstart = () => setSpeaking(true);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utterance);
      }
    } catch (error) {
      setStatus(error.message || "Something went wrong. Please try again.");
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setStatus("Listening...");
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      ask(transcript);
    };
    recognition.onerror = (event) => {
      setListening(false);
      setStatus(
        event.error === "not-allowed"
          ? "Microphone access was denied."
          : "Voice input could not start. Please type your question.",
      );
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };
    recognition.start();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    ask(question);
  };

  return (
    <>
      <button
        className="ai-launcher"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <span className="ai-launcher-dot" aria-hidden="true" />
        <span>Talk to my AI</span>
        <span aria-hidden="true">↗</span>
      </button>

      {isOpen && (
        <div
          className="ai-widget-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            className="ai-chat"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-chat-title"
          >
            <div className="ai-chat-heading">
              <div>
                <span className="ai-kicker">ASK ABOUT MY WORK</span>
                <h3 id="ai-chat-title">Talk to my AI</h3>
              </div>
              <button
                className="ai-close"
                type="button"
                aria-label="Close AI chat"
                onClick={() => {
                  stopAudio();
                  setIsOpen(false);
                }}
              >
                ×
              </button>
            </div>
            <p>Ask about my experience, skills, education, or approach to building products.</p>
            <form className="ai-chat-form" onSubmit={handleSubmit}>
              <label htmlFor="ai-question">Your question</label>
              <div className="ai-input-row">
                <input
                  id="ai-question"
                  type="text"
                  value={question}
                  maxLength={500}
                  placeholder="What technologies does Pankaj use?"
                  onChange={(event) => setQuestion(event.target.value)}
                  autoFocus
                />
                <button
                  className={`voice-button${listening ? " is-listening" : ""}`}
                  type="button"
                  aria-label={listening ? "Listening" : "Ask with voice"}
                  onClick={startListening}
                >
                  <span aria-hidden="true">●</span>
                </button>
                <button className="ai-submit" type="submit">Ask <span aria-hidden="true">↗</span></button>
              </div>
            </form>
            <div className="ai-response" aria-live="polite">
              {status && <p className="ai-status">{status}</p>}
              {answer && <p>{answer}</p>}
            </div>
            <div className="ai-chat-tools">
              <button
                className="stop-button"
                type="button"
                disabled={!listening && !speaking}
                onClick={stopAudio}
              >
                <span aria-hidden="true">■</span> Stop
              </button>
              <button
                className={`speech-toggle${speechEnabled ? " is-active" : ""}`}
                type="button"
                aria-pressed={speechEnabled}
                onClick={() => {
                  setSpeechEnabled((enabled) => {
                    if (enabled) stopAudio();
                    return !enabled;
                  });
                }}
              >
                {speechEnabled ? "Voice responses on" : "Voice responses off"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return undefined;

    const elements = document.querySelectorAll(
      ".section-kicker, .section-title, .about-copy, .skill-group, .contact-grid",
    );
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <a className="wordmark" href="#top" aria-label="Pankaj Panchal home">
          <span>PP</span><span className="wordmark-name">Pankaj Panchal</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-nav" aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact us <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER <span className="eyebrow-divider">/</span> INDIA</p>
            <div className="hero-name-wrap">
              <span className="hero-monogram" aria-hidden="true">P/P</span>
              <h1 id="hero-title"><span>PANKAJ</span><br />PANCHAL<span className="title-dot">.</span></h1>
              <p className="hero-profession">Software developer crafting reliable products, thoughtful interfaces, and scalable solutions.</p>
              <a className="hero-resume" href={resumeUrl} download="Pankaj-Panchal-Resume.pdf">
                <span className="resume-icon"><Download aria-hidden="true" /></span>
                <span className="resume-label">Download résumé</span>
                <span className="resume-format">PDF</span>
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer working on code at a laptop">
            <img className="hero-photo" src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=90" alt="A developer working with code on a laptop" />
            <div className="hero-stamp"><span>DESIGN</span><span className="stamp-cross" aria-hidden="true">✳</span><span>TO CODE</span></div>
          </div>
          <aside className="hero-rail" aria-label="Hero details">
            <span>03 YEARS EXPERIENCE</span><span>PHP / ANGULAR / REACT</span><span>NOIDA, INDIA</span>
          </aside>
          <div className="hero-index"><span>01</span><span className="index-rule" /><span>SCROLL TO EXPLORE</span></div>
        </section>

        <section className="about section-wrap section-pad" id="about" aria-labelledby="about-title">
          <SectionKicker number="01">A LITTLE ABOUT ME</SectionKicker>
          <div className="about-grid">
            <h2 className="section-title" id="about-title">Building products<br /><span>that work.</span> <span className="accent-mark">✳</span></h2>
            <div className="about-copy">
              <p className="about-lede">Software developer with 3 years of experience building reliable, user-focused web products.</p>
              <p>I develop scalable features across the stack using PHP, AngularJS, React, RESTful APIs, Webhooks, and MVC architecture. My experience includes responsive frontend development, database integration with MySQL, PostgreSQL, and MongoDB, and improving application performance through thoughtful debugging and optimization.</p>
              <p>I enjoy collaborating with cross-functional teams, translating complex requirements into practical solutions, and delivering clean, maintainable code that supports both user experience and long-term product growth.</p>
              <div className="about-highlights" aria-label="Core capabilities">
                <div className="about-highlight editorial-row"><span className="highlight-icon"><Blocks aria-hidden="true" /></span><div><span className="highlight-label">BUILD</span><strong>Products that solve real problems</strong></div></div>
                <div className="about-highlight editorial-row"><span className="highlight-icon"><PanelsTopLeft aria-hidden="true" /></span><div><span className="highlight-label">CONNECT</span><strong>Interfaces with reliable APIs</strong></div></div>
                <div className="about-highlight editorial-row"><span className="highlight-icon"><DatabaseZap aria-hidden="true" /></span><div><span className="highlight-label">OPTIMIZE</span><strong>Data-driven, performant systems</strong></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills" aria-labelledby="skills-title">
          <div className="section-wrap">
            <SectionKicker number="02">TOOLS &amp; TECHNOLOGIES</SectionKicker>
            <div className="skills-layout">
              <div><h2 className="section-title" id="skills-title">Skills that<br /><span>ship work.</span></h2><p>Tools I use to design, build, optimize, and maintain reliable web products.</p></div>
              <div className="skills-grid">
                {skillGroups.map((group, index) => (
                  <article className="skill-group" data-index={String(index + 1).padStart(2, "0")} key={index}>
                    <h3><span>{String(index + 1).padStart(2, "0")}</span>{group.title}</h3>
                    <div className="skill-list">{group.skills.map(([name, icon]) => <SkillTag key={name} name={name} icon={icon} />)}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-wrap section-pad" id="experience" aria-labelledby="experience-title">
          <SectionKicker number="03">WORK EXPERIENCE</SectionKicker>
          <div className="career-layout">
            <div className="career-intro"><h2 className="section-title" id="experience-title">Experience<br /><span>in action.</span></h2><p>Building features, solving problems, and improving products across the full development flow.</p></div>
            <Timeline items={experience} label="Work experience timeline" />
          </div>
        </section>

        <section className="education section-pad" id="education" aria-labelledby="education-title">
          <div className="section-wrap">
            <SectionKicker number="04">EDUCATION</SectionKicker>
            <div className="career-layout">
              <div className="career-intro"><h2 className="section-title" id="education-title">Learning<br /><span>continues.</span></h2><p>A foundation in computer applications, strengthened by business and management studies.</p></div>
              <Timeline items={education} label="Education timeline" />
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-wrap">
            <SectionKicker number="05">HAVE A GOOD ONE IN MIND?</SectionKicker>
            <div className="contact-grid">
              <div className="contact-copy">
                <h2 className="section-title" id="contact-title">Let’s make<br /><span>it happen.</span></h2>
                <p>Have a project, a role, or just a good idea? I’d love to hear about it.</p>
              </div>
              <div className="contact-details" aria-label="Contact details">
                <div className="contact-detail editorial-row">
                  <span>LOCATION</span>
                  <strong>Faridabad, Haryana</strong>
                </div>
                <a className="contact-detail editorial-row" href="mailto:panchal.pankaj1997@gmail.com">
                  <span>EMAIL</span>
                  <strong>panchal.pankaj1997@gmail.com <span aria-hidden="true">↗</span></strong>
                </a>
                <a className="contact-detail editorial-row" href="https://www.linkedin.com/in/pankaj-panchal-0666a1219/" target="_blank" rel="noreferrer">
                  <span>LINKEDIN</span>
                  <strong>Pankaj Panchal <span aria-hidden="true">↗</span></strong>
                </a>
              </div>
            </div>
            <footer className="site-footer">
              <a className="footer-mark" href="#top">PP</a>
              <span>© {new Date().getFullYear()} PANKAJ PANCHAL</span>
              <a href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
            </footer>
          </div>
        </section>
      </main>
      <TalkToAI />
    </>
  );
}

export default App;
