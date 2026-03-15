"use client";

import React, { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: "🌿",
    title: "Plant Care",
    desc: "Expert care for your indoor and outdoor plants — watering schedules, fertilization, pruning, and disease management tailored to each species.",
  },
  {
    icon: "🏡",
    title: "Landscape Design",
    desc: "Custom landscape architecture that transforms your outdoor spaces into stunning, functional green retreats reflecting your vision.",
  },
  {
    icon: "🌳",
    title: "Garden Maintenance",
    desc: "Regular maintenance packages including lawn mowing, hedge trimming, weeding, soil care, and seasonal planting rotations.",
  },
  {
    icon: "💧",
    title: "Irrigation Systems",
    desc: "Water-efficient drip and sprinkler irrigation design and installation to keep your garden lush while conserving water.",
  },
  {
    icon: "🌸",
    title: "Terrace Gardens",
    desc: "Transform your terrace or balcony into a green oasis with container gardens, vertical planters, and rooftop landscaping.",
  },
  {
    icon: "🪴",
    title: "Indoor Plant Styling",
    desc: "Curated indoor plant selection and arrangement for homes, offices, and commercial spaces to boost aesthetics and air quality.",
  },
];

const GALLERY = [
  { gradient: "linear-gradient(135deg, #2d5016 0%, #4a7c23 50%, #6b9b37 100%)", label: "Residential Garden" },
  { gradient: "linear-gradient(135deg, #1a3a2a 0%, #2d6b4e 50%, #3d9970 100%)", label: "Terrace Garden" },
  { gradient: "linear-gradient(135deg, #3b2f1a 0%, #6b5a3a 50%, #8b7a5a 100%)", label: "Commercial Landscape" },
  { gradient: "linear-gradient(135deg, #1a4a3a 0%, #2d7b5e 50%, #4a9b7a 100%)", label: "Vertical Garden" },
  { gradient: "linear-gradient(135deg, #2a1a3a 0%, #5a3d6b 50%, #7a5d8b 100%)", label: "Flower Garden" },
  { gradient: "linear-gradient(135deg, #1a3a1a 0%, #3d6b2d 50%, #5d8b4d 100%)", label: "Park Landscaping" },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Homeowner, Bangalore",
    text: "Sandesh and the Niwa team completely transformed our backyard. The garden is now the highlight of our home — guests always compliment it!",
    rating: 5,
  },
  {
    name: "Rahul Menon",
    role: "Villa Owner, Mysore",
    text: "Exceptional service and deep knowledge of plants. They designed a low-maintenance garden that looks stunning year-round.",
    rating: 5,
  },
  {
    name: "Anjali Reddy",
    role: "Office Manager, Bangalore",
    text: "Niwa set up indoor plants across our entire office floor. The workspace feels so much more alive and calming now.",
    rating: 5,
  },
];

const STATS = [
  { num: "500+", label: "Gardens Designed" },
  { num: "8+", label: "Years Experience" },
  { num: "1000+", label: "Happy Clients" },
  { num: "50+", label: "Species Expertise" },
];

// Leaf SVG for decoration
const Leaf = ({ style, className }: { style?: React.CSSProperties; className?: string }) => (
  <svg style={style} className={className} width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2C20 2 8 10 8 22C8 30 13 36 20 38C27 36 32 30 32 22C32 10 20 2 20 2Z" fill="currentColor" opacity="0.15" />
    <path d="M20 8V34" stroke="currentColor" strokeWidth="1" opacity="0.2" />
    <path d="M20 14L14 20" stroke="currentColor" strokeWidth="0.8" opacity="0.15" />
    <path d="M20 20L26 16" stroke="currentColor" strokeWidth="0.8" opacity="0.15" />
    <path d="M20 26L15 24" stroke="currentColor" strokeWidth="0.8" opacity="0.15" />
  </svg>
);

export default function NiwaPlantCare() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = () => {
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: "", phone: "", email: "", message: "" });
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", color: "#1a2e1a", background: "#f8faf6", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ========== NAVBAR ========== */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(45,80,22,0.1)" : "none",
        transition: "all 0.4s ease",
        padding: scrolled ? "12px 0" : "20px 0",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 42, height: 42, borderRadius: "50%",
              background: "linear-gradient(135deg, #2d5016, #4a7c23)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: "#fff", fontWeight: 800,
              boxShadow: "0 2px 12px rgba(45,80,22,0.3)",
            }}>🌿</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, color: scrolled ? "#1a2e1a" : "#fff", letterSpacing: -0.5, transition: "color 0.4s", lineHeight: 1.1 }}>NIWA</div>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: 2.5, color: scrolled ? "#4a7c23" : "rgba(255,255,255,0.8)", textTransform: "uppercase", transition: "color 0.4s" }}>Plant Care & Landscape</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
                textDecoration: "none", padding: "8px 16px", borderRadius: 24,
                fontSize: 14, fontWeight: 600, transition: "all 0.3s",
                color: activeSection === l.href.slice(1) ? "#fff" : (scrolled ? "#1a2e1a" : "#fff"),
                background: activeSection === l.href.slice(1) ? "#2d5016" : "transparent",
              }}>
                {l.label}
              </a>
            ))}
            <a href="https://www.instagram.com/niwaplantcare/" target="_blank" rel="noopener noreferrer" style={{
              marginLeft: 8, padding: "10px 20px", borderRadius: 28,
              background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
              color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 13,
              boxShadow: "0 4px 15px rgba(220,39,67,0.3)", transition: "transform 0.3s",
            }}>
              📷 Instagram
            </a>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, #0d1f0a 0%, #1a3a12 30%, #2d5016 60%, #1a4a2a 100%)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Animated background circles */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 200 + i * 120, height: 200 + i * 120,
            borderRadius: "50%",
            border: "1px solid rgba(74,124,35,0.12)",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            animation: `pulse ${4 + i}s ease-in-out infinite alternate`,
          }} />
        ))}
        {/* Floating leaves */}
        {[...Array(8)].map((_, i) => (
          <Leaf key={i} style={{
            position: "absolute", color: "#4a7c23",
            top: `${10 + (i * 12) % 80}%`, left: `${5 + (i * 15) % 90}%`,
            transform: `rotate(${i * 45}deg) scale(${0.6 + (i % 3) * 0.4})`,
            animation: `float ${5 + i}s ease-in-out infinite alternate`,
            opacity: 0.4,
          }} />
        ))}
        <div style={{ textAlign: "center", position: "relative", zIndex: 2, padding: "0 24px", maxWidth: 800 }}>
          <div style={{
            display: "inline-block", padding: "8px 24px", borderRadius: 30,
            background: "rgba(74,124,35,0.2)", border: "1px solid rgba(74,124,35,0.3)",
            color: "#8bc34a", fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
            marginBottom: 24, textTransform: "uppercase",
          }}>
            🌱 Trusted Plant Care & Landscape Experts
          </div>
          <h1 style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, lineHeight: 1.1,
            color: "#fff", margin: "0 0 20px",
            textShadow: "0 4px 30px rgba(0,0,0,0.3)",
          }}>
            We Bring Your<br />
            <span style={{
              background: "linear-gradient(135deg, #8bc34a, #4caf50, #66bb6a)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Green Dreams</span> to Life
          </h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, margin: "0 0 40px", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            Expert plant care, landscape design, and garden maintenance by{" "}
            <strong style={{ color: "#8bc34a" }}>Sandesh Kumar KP</strong>. Transform your spaces into lush, vibrant green havens.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{
              padding: "16px 36px", borderRadius: 32,
              background: "linear-gradient(135deg, #4a7c23, #6b9b37)",
              color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 16,
              boxShadow: "0 8px 30px rgba(74,124,35,0.4)",
              transition: "all 0.3s", display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              🌿 Book a Consultation
            </a>
            <a href="#services" style={{
              padding: "16px 36px", borderRadius: 32,
              border: "2px solid rgba(139,195,74,0.4)", color: "#8bc34a",
              textDecoration: "none", fontWeight: 700, fontSize: 16,
              transition: "all 0.3s", display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              Explore Services →
            </a>
          </div>
        </div>
        {/* Bottom wave */}
        <svg style={{ position: "absolute", bottom: -1, left: 0, width: "100%" }} viewBox="0 0 1440 120" fill="none">
          <path d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,60 1440,80 L1440,120 L0,120Z" fill="#f8faf6" />
        </svg>
      </section>

      {/* ========== STATS BAR ========== */}
      <section style={{ background: "#fff", padding: "50px 24px", marginTop: -1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {STATS.map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#2d5016", lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "#666", fontWeight: 600, marginTop: 4, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section id="services" style={{ padding: "100px 24px", background: "#f8faf6" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: "#4a7c23", textTransform: "uppercase", marginBottom: 12 }}>What We Do</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, color: "#1a2e1a", margin: 0, lineHeight: 1.2 }}>
              Our Expert Services
            </h2>
            <p style={{ fontSize: 16, color: "#666", marginTop: 16, maxWidth: 500, marginLeft: "auto", marginRight: "auto" }}>
              Comprehensive plant care and landscaping solutions tailored to your needs.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <div key={i} style={{
                background: "#fff", borderRadius: 20, padding: 32,
                border: "1px solid rgba(45,80,22,0.08)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                transition: "all 0.4s ease",
                cursor: "default",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(45,80,22,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)"; }}
              >
                <div style={{
                  width: 60, height: 60, borderRadius: 16,
                  background: "linear-gradient(135deg, rgba(74,124,35,0.1), rgba(139,195,74,0.15))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, marginBottom: 20,
                }}>{s.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "#1a2e1a", margin: "0 0 12px" }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section id="about" style={{
        padding: "100px 24px",
        background: "linear-gradient(135deg, #1a2e1a 0%, #2d5016 100%)",
        color: "#fff", position: "relative", overflow: "hidden",
      }}>
        {[...Array(4)].map((_, i) => (
          <Leaf key={i} style={{
            position: "absolute", color: "#4a7c23",
            top: `${20 + i * 20}%`, right: `${5 + i * 10}%`,
            transform: `rotate(${i * 90}deg) scale(${1 + i * 0.3})`,
            opacity: 0.2,
          }} />
        ))}
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: "#8bc34a", textTransform: "uppercase", marginBottom: 12 }}>About Us</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, margin: "0 0 24px", lineHeight: 1.2 }}>
              Meet <span style={{ color: "#8bc34a" }}>Sandesh Kumar KP</span>
            </h2>
            <div style={{
              width: 120, height: 120, borderRadius: "50%", margin: "0 auto 30px",
              background: "linear-gradient(135deg, #4a7c23, #8bc34a)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 48, boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
              border: "4px solid rgba(139,195,74,0.3)",
            }}>🧑‍🌾</div>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: "rgba(255,255,255,0.85)", maxWidth: 700, margin: "0 auto 24px" }}>
              With years of passionate dedication to plants and landscapes, <strong style={{ color: "#8bc34a" }}>Sandesh Kumar KP</strong> founded Niwa Plant Care with a simple mission — to make every space greener, healthier, and more beautiful.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.65)", maxWidth: 700, margin: "0 auto 40px" }}>
              "Niwa" means <em>garden</em> in Japanese — a philosophy we carry in every project. From intimate balcony gardens to expansive commercial landscapes, we bring expertise, care, and creativity to transform your green spaces.
            </p>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
              {["Certified Horticulturist", "Eco-Friendly Practices", "Custom Designs", "Year-Round Support"].map(tag => (
                <div key={tag} style={{
                  padding: "10px 24px", borderRadius: 30,
                  background: "rgba(139,195,74,0.15)", border: "1px solid rgba(139,195,74,0.25)",
                  color: "#8bc34a", fontSize: 13, fontWeight: 600,
                }}>✓ {tag}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== GALLERY ========== */}
      <section id="gallery" style={{ padding: "100px 24px", background: "#f8faf6" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: "#4a7c23", textTransform: "uppercase", marginBottom: 12 }}>Our Work</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, color: "#1a2e1a", margin: 0 }}>Project Gallery</h2>
            <p style={{ fontSize: 16, color: "#666", marginTop: 12 }}>A glimpse into our landscape transformations</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {GALLERY.map((g, i) => (
              <div key={i} style={{
                borderRadius: 20, overflow: "hidden", position: "relative",
                height: i === 0 || i === 5 ? 320 : 240,
                background: g.gradient,
                cursor: "pointer", transition: "transform 0.4s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <div style={{
                  position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 64, opacity: 0.3,
                }}>🌿</div>
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "24px 20px 16px",
                  background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
                }}>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{g.label}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 }}>View Project →</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 30, color: "#888", fontSize: 14, fontStyle: "italic" }}>
            💡 Replace these placeholders with actual project photos for the live site
          </p>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section id="testimonials" style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: "#4a7c23", textTransform: "uppercase", marginBottom: 12 }}>Testimonials</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, color: "#1a2e1a", margin: 0 }}>What Our Clients Say</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                background: "#f8faf6", borderRadius: 20, padding: 32,
                border: "1px solid rgba(45,80,22,0.08)",
                position: "relative",
              }}>
                <div style={{ fontSize: 40, color: "#4a7c23", opacity: 0.2, position: "absolute", top: 16, right: 20, fontFamily: "Georgia" }}>"</div>
                <div style={{ marginBottom: 16 }}>
                  {"⭐".repeat(t.rating)}
                </div>
                <p style={{ fontSize: 15, color: "#444", lineHeight: 1.7, margin: "0 0 20px", fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${["#4a7c23", "#2d5016", "#8bc34a"][i]}, ${["#6b9b37", "#4a7c23", "#66bb6a"][i]})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontWeight: 800, fontSize: 16,
                  }}>{t.name[0]}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1a2e1a" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section style={{
        padding: "80px 24px", textAlign: "center",
        background: "linear-gradient(135deg, #2d5016, #4a7c23)",
        position: "relative", overflow: "hidden",
      }}>
        {[...Array(6)].map((_, i) => (
          <Leaf key={i} style={{
            position: "absolute", color: "#fff",
            top: `${10 + i * 15}%`, left: `${5 + i * 18}%`,
            transform: `rotate(${i * 60}deg)`, opacity: 0.08,
          }} />
        ))}
        <div style={{ position: "relative", zIndex: 2 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#fff", margin: "0 0 16px" }}>
            Ready to Transform Your Space?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 32 }}>
            Let's create something beautiful together. Get a free consultation today.
          </p>
          <a href="#contact" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "16px 40px", borderRadius: 32,
            background: "#fff", color: "#2d5016",
            textDecoration: "none", fontWeight: 800, fontSize: 16,
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          }}>
            🌿 Get Started
          </a>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" style={{ padding: "100px 24px", background: "#f8faf6" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: "#4a7c23", textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, color: "#1a2e1a", margin: 0 }}>Contact Us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            {/* Contact Info */}
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: "#1a2e1a", margin: "0 0 20px" }}>Let's Grow Together</h3>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.7, marginBottom: 32 }}>
                Whether you need a complete landscape redesign, regular garden maintenance, or expert plant care advice — we're here to help.
              </p>
              {[
                { icon: "📍", label: "Location", value: "Bangalore, Karnataka" },
                { icon: "📞", label: "Phone", value: "+91 XXXXX XXXXX" },
                { icon: "📧", label: "Email", value: "niwaplantcare@gmail.com" },
                { icon: "📷", label: "Instagram", value: "@niwaplantcare" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "center" }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: "linear-gradient(135deg, rgba(74,124,35,0.1), rgba(139,195,74,0.15))",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{c.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#1a2e1a" }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Contact Form */}
            <div style={{
              background: "#fff", borderRadius: 24, padding: 36,
              boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
              border: "1px solid rgba(45,80,22,0.08)",
            }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3 style={{ color: "#2d5016", fontWeight: 800, fontSize: 20 }}>Thank You!</h3>
                  <p style={{ color: "#666", fontSize: 14, marginTop: 8 }}>We'll get back to you soon.</p>
                </div>
              ) : (
                <>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: "#1a2e1a", margin: "0 0 24px" }}>Send a Message</h3>
                  {[
                    { key: "name" as const, label: "Your Name *", type: "text", placeholder: "Sandesh Kumar" },
                    { key: "phone" as const, label: "Phone Number *", type: "tel", placeholder: "+91 98765 43210" },
                    { key: "email" as const, label: "Email", type: "email", placeholder: "you@example.com" },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom: 18 }}>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input
                        type={f.type} placeholder={f.placeholder}
                        value={formData[f.key]}
                        onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                        style={{
                          width: "100%", padding: "12px 16px", borderRadius: 12,
                          border: "2px solid #e8efe4", fontSize: 14, outline: "none",
                          transition: "border-color 0.3s", background: "#f8faf6",
                          boxSizing: "border-box",
                        }}
                        onFocus={e => e.target.style.borderColor = "#4a7c23"}
                        onBlur={e => e.target.style.borderColor = "#e8efe4"}
                      />
                    </div>
                  ))}
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Message</label>
                    <textarea
                      rows={4} placeholder="Tell us about your garden needs..."
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      style={{
                        width: "100%", padding: "12px 16px", borderRadius: 12,
                        border: "2px solid #e8efe4", fontSize: 14, outline: "none",
                        transition: "border-color 0.3s", background: "#f8faf6",
                        resize: "vertical", fontFamily: "inherit", boxSizing: "border-box",
                      }}
                      onFocus={e => e.target.style.borderColor = "#4a7c23"}
                      onBlur={e => e.target.style.borderColor = "#e8efe4"}
                    />
                  </div>
                  <button onClick={handleSubmit} style={{
                    width: "100%", padding: "14px", borderRadius: 14, border: "none",
                    background: "linear-gradient(135deg, #2d5016, #4a7c23)",
                    color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer",
                    boxShadow: "0 4px 20px rgba(45,80,22,0.3)",
                    transition: "all 0.3s",
                  }}>
                    🌿 Send Message
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer style={{
        background: "#0d1f0a", color: "rgba(255,255,255,0.6)",
        padding: "48px 24px 32px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 24 }}>🌿</span>
                <span style={{ fontWeight: 900, fontSize: 22, color: "#fff", letterSpacing: -0.5 }}>NIWA</span>
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: "#4a7c23", textTransform: "uppercase" }}>Plant Care</span>
              </div>
              <p style={{ fontSize: 13, maxWidth: 350, lineHeight: 1.6 }}>
                Expert plant care & landscape design by Sandesh Kumar KP. Bringing nature closer to you.
              </p>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 13, fontWeight: 600, transition: "color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#8bc34a"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: 32, paddingTop: 24, display: "flex", justifyContent: "space-between", fontSize: 12, flexWrap: "wrap", gap: 12 }}>
            <div>© {new Date().getFullYear()} Niwa Plant Care. All rights reserved.</div>
            <div>
              <a href="https://www.instagram.com/niwaplantcare/" target="_blank" rel="noopener noreferrer" style={{ color: "#8bc34a", textDecoration: "none", fontWeight: 600 }}>
                📷 Follow us on Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ========== FLOATING WhatsApp BUTTON ========== */}
      <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 999,
        width: 60, height: 60, borderRadius: "50%",
        background: "#25D366", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, textDecoration: "none",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        transition: "transform 0.3s",
      }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        💬
      </a>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes pulse {
          0% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0.1; transform: translate(-50%, -50%) scale(1.1); }
        }
        * { box-sizing: border-box; }
        @media (max-width: 768px) {
          section > div > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr 1fr !important; }
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr 1fr !important; }
          section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}