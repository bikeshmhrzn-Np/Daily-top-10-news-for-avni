import React from "react";
import "./SushilKhadkaLanding.css";
import profileImg from "./Images/profile.png";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaArrowRight,
  FaRoad,
  FaGraduationCap,
  FaHeartbeat,
  FaBriefcase,
  FaMountain,
  FaBalanceScale,
} from "react-icons/fa";

export default function SushilKhadkaLanding() {
  const priorities = [
    { title: "Infrastructure Development", icon: <FaRoad /> },
    { title: "Education Access", icon: <FaGraduationCap /> },
    { title: "Health Services", icon: <FaHeartbeat /> },
    { title: "Youth Employment", icon: <FaBriefcase /> },
    { title: "Tourism Promotion", icon: <FaMountain /> },
    { title: "Transparent Governance", icon: <FaBalanceScale /> },
  ];

  const updates = [
    {
      title: "Constituency Visit in Baglung-1",
      date: "March 2026",
      desc: "Meeting local residents and discussing priority development concerns.",
    },
    {
      title: "Public Interaction Program",
      date: "March 2026",
      desc: "Listening to citizens' concerns and gathering community feedback.",
    },
    {
      title: "Development Coordination Meeting",
      date: "March 2026",
      desc: "Discussion with local stakeholders on infrastructure and service delivery.",
    },
  ];

  const services = [
    "जनगुनासो तथा समस्या दर्ता",
    "विकास सम्बन्धी सुझाव",
    "सिफारिस तथा समन्वय",
    "आपतकालीन सहयोग सम्पर्क",
  ];

  return (
    <div className="main-container">

      {/* NAVBAR */}
      <header className="header">
        <div className="nav">
          <div className="brand">
            <div className="brand-mark">SK</div>
            <div>
              <h1>Sushil Khadka</h1>
              <p>Member of Parliament, Baglung-1</p>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#priorities">Priorities</a>
            <a href="#updates">Updates</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">

          <div className="hero-image-wrap">
            <div className="hero-image-card">
              <img src={profileImg} alt="Sushil Khadka" className="hero-img" />
            </div>
          </div>

          <div className="hero-text">
            <span className="hero-badge">Digital Office of the MP</span>
            <h2 className="hero-name">Sushil Khadka</h2>
            <p className="hero-role">Member of Parliament, Baglung-1</p>

            <p className="hero-desc">
              Committed to accountable leadership, local development, and
              accessible public service for the people of Baglung-1.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="btn-primary">
                जनगुनासो पठाउनुहोस् <FaArrowRight />
              </a>
              <a href="#updates" className="btn-secondary">
                View Work
              </a>
            </div>

            <div className="hero-stats-mini">
              <div className="mini-item">
                <strong>Public Service</strong>
                <span>Citizen-first support</span>
              </div>
              <div className="mini-item">
                <strong>Baglung-1</strong>
                <span>Constituency focus</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {[
          ["Constituency", "Baglung-1"],
          ["Party", "Rastriya Swatantra Party"],
          ["Role", "Member of Parliament"],
          ["Focus", "Development & Governance"],
        ].map(([label, value]) => (
          <div className="stat-box" key={label}>
            <p>{label}</p>
            <h3>{value}</h3>
          </div>
        ))}
      </section>

      {/* PRIORITIES */}
      <section id="priorities" className="section">
        <div className="section-top">
          <span className="section-tag">Focus Areas</span>
          <h3>Key Priorities</h3>
        </div>

        <div className="grid-3">
          {priorities.map((item) => (
            <div className="card priority-card" key={item.title}>
              <div className="priority-icon">
                {item.icon}
              </div>
              <h4>{item.title}</h4>
              <p>Focused development and measurable progress for Baglung-1.</p>
            </div>
          ))}
        </div>
      </section>

      {/* UPDATES */}
      <section id="updates" className="section">
        <div className="section-top">
          <span className="section-tag">Recent Activities</span>
          <h3>Latest Updates</h3>
        </div>

        <div className="updates">
          {updates.map((u) => (
            <div className="card update-card" key={u.title}>
              <span className="date">{u.date}</span>
              <h4>{u.title}</h4>
              <p>{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services">
        <div className="services-container">

          <div className="service-panel">
            <span className="section-tag light">Public Service</span>
            <h3>Constituency Help Desk</h3>
            <ul>
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="service-panel white-panel">
            <span className="section-tag">Citizen Action</span>
            <h4>Submit your issue or request support</h4>
            <p>
              Share concerns, service requests, or development-related issues
              directly with the office.
            </p>
            <button className="btn-dark">Open Service Form</button>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="section-top left">
          <span className="section-tag">Contact</span>
          <h3>Office Contact Information</h3>
        </div>

        <div className="contact-grid">

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <p>Office</p>
            <h4>Baglung-1 Office</h4>
          </div>

          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />
            <p>Helpline</p>
            <a href="tel:9712012150">9712012150</a>
            <a href="tel:9712012151">9712012151</a>
            <a href="tel:9712012152">9712012152</a>
          </div>

          <div className="contact-card whatsapp">
            <FaWhatsapp className="contact-icon" />
            <p>WhatsApp</p>
            <a href="https://wa.me/9779712012150" target="_blank" rel="noreferrer">
              9712012150
            </a>
          </div>

          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <p>Email</p>
            <a href="mailto:mpsushilkhadkaoffice@gmail.com">
              mpsushilkhadkaoffice@gmail.com
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-col">
            <h3>Sushil Khadka</h3>
            <p>
              Member of Parliament, Baglung-1. Dedicated to transparent
              governance, development, and citizen service.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#priorities">Priorities</a>
            <a href="#updates">Updates</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>Baglung-1 Office</p>
            <p>📞 9712012150, 9712012151, 9712012152 </p>
            <p>📧 mpsushilkhadkaoffice@gmail.com</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Sushil Khadka | All Rights Reserved</p>
        </div>
      </footer>

    </div>
  );
}