"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Full Stack Developer | MCA | BCA";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Mouse Blob Follower
    const blob = document.getElementById("cursor-blob");
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (blob) {
        blob.style.transform = `translate(${x - 200}px, ${y - 200}px)`;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);

    // Parallax Effect
    const handleScroll = () => {
      const scroll = window.pageYOffset;

      // Hero parallax
      const parallaxTexts = document.querySelectorAll(".parallax-text");
      parallaxTexts.forEach((text) => {
        const speed = text.getAttribute("data-speed");
        if (speed) {
          (text as HTMLElement).style.transform =
            `translateX(${scroll * Number.parseFloat(speed) * 0.1}px)`;
        }
      });

      const heroImg = document.getElementById("hero-img");
      if (heroImg) {
        heroImg.style.transform = `translate(-50%, calc(-50% + ${scroll * 0.2}px)) scale(${1 + scroll * 0.0005})`;
      }

      // Floating labels in project section
      const labels = document.querySelectorAll(".floating-label");
      labels.forEach((label, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        (label as HTMLElement).style.transform =
          `translateY(${scroll * 0.1 * direction}px)`;
      });
    };
    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -25% 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal-text, .project-row").forEach((el) => {
      observer.observe(el);
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute(
          "href",
        );
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
          });
        }
      });
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="blob" id="cursor-blob"></div>

      <nav>
        <div className="logo">NIKHIL SHARMA</div>
        <ul className="nav-links">
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#work">Projects</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section id="hero ">
          <div className="hero-title-container container">
            <span
              className="huge-type parallax-text mt-[200px]"
              data-speed="-10"
            >
              NIKHIL
            </span>
            <span
              className="huge-type outline-text parallax-text"
              data-speed="10"
              style={{ paddingLeft: "100px" }}
            >
              SHARMA
            </span>
            <div style={{ marginTop: "30px", minHeight: "60px" }}>
              <h1
                style={{
                  fontSize: "2.5rem",
                  fontFamily: "var(--inter)",
                  fontWeight: 300,
                  color: "var(--accent)",
                  letterSpacing: "0.05em",
                }}
              >
                {displayText}
                <span style={{ animation: "blink 1s infinite" }}>|</span>
              </h1>
            </div>
            <div style={{ marginTop: "40px", display: "flex", gap: "30px" }}>
              <a
                href="#work"
                className="cta-button"
                style={{
                  padding: "15px 40px",
                  border: "2px solid var(--accent)",
                  color: "var(--accent)",
                  textDecoration: "none",
                  fontFamily: "var(--syne)",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--bg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "var(--accent)";
                }}
              >
                View Work
              </a>
              <a
                href=" /cv/NikhilCV (1).pdf"
                className="cta-button secondary"
                style={{
                  padding: "15px 40px",
                  border: "2px solid #555",
                  color: "#888",
                  textDecoration: "none",
                  fontFamily: "var(--syne)",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#fff";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#555";
                  e.currentTarget.style.color = "#888";
                }}
              >
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="scrolling-marquee" style={{ paddingTop: "70px" }}>
          <div className="marquee-inner">
            <span className="huge-type outline-text">
              MERN STACK — MODERN WEB — FULL STACK — DEVELOPER —{" "}
            </span>
            <span className="huge-type outline-text">
              MERN STACK — MODERN WEB — FULL STACK — DEVELOPER —{" "}
            </span>
          </div>
        </div>

        {/* SKILLS SECTION */}
        <section id="skills">
          <div className="container">
            <div style={{ maxWidth: "900px" }}>
              <h2
                style={{
                  fontSize: "3rem",
                  fontFamily: "var(--syne)",
                  marginBottom: "40px",
                }}
              >
                TECHNICAL EXPERTISE
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "40px",
                  marginBottom: "50px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Frontend
                  </h3>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}
                  >
                    {[
                      "Next.js",
                      "TypeScript",
                      "Tailwind CSS",
                      "React.js",
                      "JavaScript",
                      "Framer Motion",
                    ].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Backend
                  </h3>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}
                  >
                    {["LARAVEL", "PHP", "CRM Development", "Admin Portals"].map(
                      (skill) => (
                        <div
                          key={skill}
                          style={{
                            padding: "10px 20px",
                            border: "1px solid #333",
                            borderRadius: "4px",
                            fontSize: "0.9rem",
                            fontFamily: "var(--inter)",
                          }}
                        >
                          {skill}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Tools &amp; Platforms
                  </h3>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}
                  >
                    {[
                      "Git",
                      "Github",
                      "Vercel",
                      "Firebase",
                      "MySQL",
                      "Figma",
                      "VS Code",
                    ].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontFamily: "var(--syne)",
                      color: "var(--accent)",
                      marginBottom: "20px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Languages
                  </h3>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}
                  >
                    {[
                      "PHP",
                      "JavaScript",
                      "SQL",
                      "Java",
                      "HTML5",
                      "Python",
                    ].map((skill) => (
                      <div
                        key={skill}
                        style={{
                          padding: "10px 20px",
                          border: "1px solid #333",
                          borderRadius: "4px",
                          fontSize: "0.9rem",
                          fontFamily: "var(--inter)",
                        }}
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SUMMARY SECTION */}
        <section id="summary" style={{ backgroundColor: "rgba(255, 255, 255, 0.02)", padding: "100px 0", marginTop: "50px" }}>
          <div className="container">
            <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
              <h2
                style={{
                  fontSize: "3rem",
                  fontFamily: "var(--syne)",
                  marginBottom: "40px",
                  color: "var(--fg)"
                }}
              >
                PROFESSIONAL SUMMARY
              </h2>
              <p
                style={{
                  fontSize: "1.2rem",
                  lineHeight: "1.8",
                  color: "#aaa",
                  fontFamily: "var(--inter)",
                }}
              >
                I am a passionate <strong style={{ color: "var(--accent)" }}>Full Stack Web Developer</strong> and MCA Student with specialized expertise in Next.js and Laravel. I thrive on crafting modern, high-performance web applications and scalable backend architectures. With a strong foundation in both frontend aesthetics and robust backend logic, I bridge the gap between design and functionality to deliver comprehensive digital solutions.
              </p>
              <div style={{ marginTop: "50px", display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
                <div style={{ padding: "30px", border: "1px solid #333", borderRadius: "4px", minWidth: "200px" }}>
                  <h4 style={{ fontSize: "2rem", color: "var(--fg)", fontFamily: "var(--syne)", marginBottom: "10px", lineHeight: 1.2 }}>Next.js &amp; Laravel</h4>
                  <p style={{ fontSize: "0.9rem", color: "#666", textTransform: "uppercase", letterSpacing: "1px" }}>Specialist</p>
                </div>
                <div style={{ padding: "30px", border: "1px solid #333", borderRadius: "4px", minWidth: "200px" }}>
                  <h4 style={{ fontSize: "3rem", color: "var(--fg)", fontFamily: "var(--syne)", marginBottom: "10px", lineHeight: 1 }}>10+</h4>
                  <p style={{ fontSize: "0.9rem", color: "#666", textTransform: "uppercase", letterSpacing: "1px" }}>Projects Built</p>
                </div>
                <div style={{ padding: "30px", border: "1px solid #333", borderRadius: "4px", minWidth: "200px" }}>
                  <h4 style={{ fontSize: "3rem", color: "var(--fg)", fontFamily: "var(--syne)", marginBottom: "10px", lineHeight: 1 }}>MCA</h4>
                  <p style={{ fontSize: "0.9rem", color: "#666", textTransform: "uppercase", letterSpacing: "1px" }}>Post Graduate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK SECTION */}
        <section id="work" className="container">
          <div className="sticky-type">PORTFOLIO</div>

          {/* Project 1 */}
          <div className="project-row slide-left">
            <div className="project-media">
              <img
                src="engineer.png"
                alt="Industrial Machinery Platform"
                className="project-image"
              />
              <div
                className="floating-label huge-type outline-text"
                style={{ fontSize: "6rem", right: "auto", left: "-100px" }}
              >
                Excellence
              </div>
            </div>
            <div className="project-info">
              <span
                style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}
              >
                001 / Industrial Machinery Platform
              </span>
              <h3
                className="huge-type"
                style={{
                  fontSize: "4.2rem",
                  margin: "20px 0",
                  lineHeight: "1.1",
                }}
              >
                INDUSTRIAL MACHINERY
              </h3>
              <p>
                Developed a full-stack web application using Next.js,
                TypeScript, and MySQL. Built dealer onboarding, lead management,
                and admin dashboard modules. Implemented dynamic product pages
                and SEO optimization.
              </p>
              <div className="divider"></div>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                }}
              >
                <span style={{ fontSize: "0.9rem", color: "#888" }}>
                  Next.js
                </span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>
                  TypeScript
                </span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>MySQL</span>
              </div>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>YEAR: 2024</p>
            </div>
          </div>

          {/* Project 1 */}
          <div className="project-row slide-right">
            <div className="project-media">
              <img
                src="mfsip.png"
                alt="Mutual Fund SIP CRM"
                className="project-image"
              />
              
            </div>
            <div className="project-info">
              <span
                style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}
              >
                002 / Mutual Fund Management System
              </span>
              <h3
                className="huge-type"
                style={{
                  fontSize: "4.5rem",
                  margin: "20px 0",
                  lineHeight: "1.1",
                }}
              >
                MF SIP CRM
              </h3>
              <ul
                style={{
                  listStyleType: "disc",
                  paddingLeft: "20px",
                  color: "#ccc",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "0.95rem",
                  lineHeight: "1.5",
                }}
              >
                <li>
                  Developed CRM modules for managing investors, mutual funds,
                  SIPs, NFOs, and portfolio data.
                </li>
                <li>
                  Implemented CRUD operations, dynamic filters, reporting
                  features, and workflow automation.
                </li>
                <li>
                  Built responsive admin dashboards and optimized
                  database-driven functionalities.
                </li>
                <li>
                  Worked on Laravel backend development, MySQL integration, and
                  UI enhancements.
                </li>
              </ul>
              <div className="divider"></div>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                }}
              >
                <span style={{ fontSize: "0.9rem", color: "#888" }}>
                  Laravel
                </span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>PHP</span>
                <span style={{ fontSize: "0.9rem", color: "#888" }}>MySQL</span>
              </div>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>YEAR: 2024</p>
            </div>
          </div>

          {/* Project 1 */}
          <div className="project-row slide-left">
            <div className="project-media">
              <img
                src="royals.png"
                alt="RoyalRentals Project"
                className="project-image"
              />
              <div
                className="floating-label huge-type outline-text"
                style={{ fontSize: "6rem", right: "auto", left: "-100px" }}
              >
                Excellence
              </div>
            </div>
            <div className="project-info">
              <span
                style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}
              >
                001 / Car Rental Platform
              </span>
              <h3
                className="huge-type"
                style={{ fontSize: "5rem", margin: "20px 0" }}
              >
                ROYALRENTALS
              </h3>
              <p>
                A comprehensive e-commerce platform for luxury car rentals.
                Built with React, Node.js, and MongoDB. Features include
                real-time booking, payment integration, and an intuitive user
                dashboard.
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginTop: "30px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "10px",
                    }}
                  >
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      React
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      Node.js
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      MongoDB
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      Stripe API
                    </span>
                  </div>
                  <p style={{ color: "#666", fontSize: "0.9rem" }}>
                    YEAR: 2024
                  </p>
                </div>
                <div>
                  <a
                    href="https://royalrentals.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-button"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "12px 28px",
                      border: "1px solid var(--accent)",
                      color: "var(--accent)",
                      textDecoration: "none",
                      fontFamily: "var(--syne)",
                      fontSize: "0.85rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: 600,
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "var(--accent)";
                      e.currentTarget.style.color = "var(--bg)";
                      const svg = e.currentTarget.querySelector("svg");
                      if (svg) svg.style.transform = "translate(3px, -3px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--accent)";
                      const svg = e.currentTarget.querySelector("svg");
                      if (svg) svg.style.transform = "none";
                    }}
                  >
                    Visit Website
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ transition: "transform 0.3s ease" }}
                    >
                      <path
                        d="M1 11L11 1M11 1H3M11 1V9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 1 */}
          <div
            className="project-row slide-left"
            style={{ flexDirection: "row-reverse" }}
          >
            <div className="project-info">
              <span
                style={{ fontFamily: "var(--syne)", color: "var(--accent)" }}
              >
                002 / FURNITURE Wordpress Site
              </span>
              <h3
                className="huge-type"
                style={{ fontSize: "5rem", margin: "20px 0" }}
              >
                WOODCRAFTED
              </h3>
              <p>
                A sophisticated furniture e-commerce platform showcasing
                handcrafted wooden pieces. Full-stack implementation with
                product catalog, advanced filtering, wishlist, and seamless
                checkout experience.
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginTop: "30px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "10px",
                    }}
                  >
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      Next.js
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      TypeScript
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      PostgreSQL
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#888" }}>
                      Tailwind CSS
                    </span>
                  </div>
                  <p style={{ color: "#666", fontSize: "0.9rem" }}>
                    YEAR: 2024
                  </p>
                </div>
                <div>
                  <a
                    href="https://woodcrafted.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-button"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "12px 28px",
                      border: "1px solid var(--accent)",
                      color: "var(--accent)",
                      textDecoration: "none",
                      fontFamily: "var(--syne)",
                      fontSize: "0.85rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontWeight: 600,
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "var(--accent)";
                      e.currentTarget.style.color = "var(--bg)";
                      const svg = e.currentTarget.querySelector("svg");
                      if (svg) svg.style.transform = "translate(3px, -3px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--accent)";
                      const svg = e.currentTarget.querySelector("svg");
                      if (svg) svg.style.transform = "none";
                    }}
                  >
                    Visit Website
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ transition: "transform 0.3s ease" }}
                    >
                      <path
                        d="M1 11L11 1M11 1H3M11 1V9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="project-media">
              <img
                src="\IMG_1326.PNG"
                alt="Woodcrafted Project"
                className="project-image"
              />
              <div
                className="floating-label huge-type outline-text"
                style={{
                  fontSize: "6rem",
                  right: "auto",
                  left: "-100px",
                  margin: "100px",
                }}
              >
                PERFECTION
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education">
          <div className="container">
            <h2
              style={{
                fontSize: "3rem",
                fontFamily: "var(--syne)",
                marginBottom: "50px",
              }}
            >
              EDUCATION &amp; CERTIFICATIONS
            </h2>

            <div style={{ display: "grid", gap: "40px" }}>
              {/* MCA */}
              <div
                style={{
                  paddingBottom: "40px",
                  borderBottom: "1px solid #333",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p
                    style={{
                      color: "var(--accent)",
                      fontFamily: "var(--syne)",
                      fontSize: "2rem",
                    }}
                  >
                    2024 — 2026
                  </p>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.8rem",
                      fontFamily: "var(--syne)",
                      marginBottom: "10px",
                    }}
                  >
                    Master of Computer Applications
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>
                    Geetanjali Institute Of Technical Studies, Udaipur
                  </p>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    Grade: 7.5 current CGPA <br />
                    Activities and societies:
                    <br /> • Led BCA & MCA student teams for the Smart India
                    Hackathon (SIH) <br />• Mentored and guided team members in
                    project ideation, development, and presentation <br />•
                    Actively participated in public speaking, presentations, and
                    technical discussions <br />• Collaborated in team-based
                    projects and academic assignments
                    <br />• Gaining advanced knowledge in Data Structures, DBMS,
                    and Object-Oriented Programming (OOP) <br />• Developing
                    full-stack web applications using HTML, CSS, JavaScript,
                    PHP, and MySQL
                    <br />• Working on real-world projects involving Frontend
                    Development, Backend Development, and Database Integration{" "}
                    <br />• Applying concepts of Software Development Lifecycle
                    (SDLC), API Basics, and Debugging <br />• Exploring modern
                    technologies including C#, .NET Framework, and Angular
                    (Learning) <br />• Strengthening Problem Solving, Team
                    Collaboration, Leadership, and Communication skills through
                    academic and extracurricular activities
                  </p>
                </div>
              </div>

              {/* BCA */}
              <div
                style={{
                  paddingBottom: "40px",
                  borderBottom: "1px solid #333",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p
                    style={{
                      color: "var(--accent)",
                      fontFamily: "var(--syne)",
                      fontSize: "2rem",
                    }}
                  >
                    2021 — 2024
                  </p>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.8rem",
                      fontFamily: "var(--syne)",
                      marginBottom: "10px",
                    }}
                  >
                    Bachelor of Computer Applications
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>
                    Aishwarya College, Udaipur
                  </p>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    Grade: 65 <br />
                    Activities and societies: <br />• Worked on academic
                    projects involving web development and database management{" "}
                    <br />• Participated in technical and practical lab sessions{" "}
                    <br />• Developed problem-solving and logical thinking
                    skills <br />• Gained foundational knowledge in programming,
                    databases, and web technologies <br />• Built projects using
                    HTML, CSS, JavaScript, PHP, and MySQL <br />• Developed
                    interest in software development and real-world applications
                  </p>
                </div>
              </div>

              {/* Certification */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <p
                    style={{
                      color: "var(--accent)",
                      fontFamily: "var(--syne)",
                      fontSize: "2rem",
                    }}
                  >
                    2025
                  </p>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.8rem",
                      fontFamily: "var(--syne)",
                      marginBottom: "10px",
                    }}
                  >
                    FullStack Development (MERN Stack)
                  </h3>
                  <p style={{ color: "#888", marginBottom: "20px" }}>
                    Grras Solutions (Issued: Sep 2025)
                  </p>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    Completed comprehensive training with distinction in MERN
                    stack development (MongoDB, Express.js, React.js, Node.js).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact">
          <div className="container">
            <div className="footer-cta">
              <a
                href="mailto:nikhil.sharma@example.com"
                className="footer-shimmer"
              >
                LET&apos;S CONNECT
              </a>
              <div style={{ marginTop: "5px" }}>
                <a
                  href="tel:+916377414779"
                  style={{
                    fontSize: "2.5rem",
                    fontFamily: "var(--syne)",
                    color: "var(--accent)",
                    textDecoration: "none",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    display: "inline-block",
                  }}
                >
                  +91 6377414779
                </a>
              </div>
            </div>
            <div className="divider"></div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--syne)",
                fontSize: "2rem",
                textTransform: "uppercase",
                color: "#555",
                flexWrap: "wrap",
                gap: "30px",
              }}
            >
              <div>© 2026 NIKHIL SHARMA</div>
              <div style={{ display: "flex", gap: "30px" }}>
                <a
                  href="https://github.com/geeknixo/"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  GITHUB
                </a>
                <a
                  href="https://linkedin.com/in/ns5762/"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes submarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </>
  );
}
