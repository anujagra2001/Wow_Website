import React, { useState } from 'react';
import anilImage from './assets/team/anil-kumar-jain.png';
import shankarImage from './assets/team/shankar-sharma.png';
import gajananImage from './assets/team/gajanan-bapat.png';
import achinImage from './assets/team/achin-jain.png';
import harshithaImage from './assets/team/harshitha-jain.png';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Strengths', href: '#strengths' },
  { label: 'Team Members', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

const stats = [
  { value: '2015', label: 'Innovation-driven team since' },
  { value: '$10M', label: 'Facility investment for CDMO business' },
  { value: '3', label: 'Core product segments' },
  { value: 'OEB 5', label: 'Upcoming potent drug capability' },
];

const products = [
  {
    tag: 'Inorganic Chemicals',
    title: 'Industrial-grade essentials',
    description: 'Reliable supply of core inorganic products for diverse manufacturing and formulation requirements.',
    items: ['Dicalcium phosphate', 'Sodium citrate', 'Potassium chloride', 'Calcium lactate', 'Ferrous fumarate'],
  },
  {
    tag: 'Cosmetics',
    title: 'Cosmetic raw materials',
    description: 'Selected ingredients and supporting materials for creams, fragrances, emulsions, and formulations.',
    items: ['Cream base', 'Fragrances', 'Emulsifier', 'Emulsion stabiliser', 'Formulation chemicals'],
  },
  {
    tag: 'API & Intermediates',
    title: 'Regulated and specialty focus',
    description: 'Products and development capability aligned with pharmaceutical intermediates and potent molecules.',
    items: ['Fluconazole', 'Clopidogrel', 'Metronidazole', 'Ornidazole', 'Dexamethasone & Betamethasone'],
  },
];

const strengths = [
  {
    title: 'Research & Development',
    description: 'Experienced team supporting innovation in APIs and formulations with a world-class development mindset.',
  },
  {
    title: 'Global Quality Standards',
    description: 'Strong QA and QC processes designed to deliver dependable quality to every customer.',
  },
  {
    title: 'Custom Development',
    description: 'Custom synthesis support led by an expert team and managed project execution.',
  },
];

const teamMembers = [
  {
    name: 'Anil Kumar Jain',
    role: 'Leadership & Commercial Strategy',
    image: anilImage,
    highlights: [
      '40+ years of experience in API pharmaceuticals and commercial marketing.',
      'Served as CEO for multiple companies.',
      'Extensive expertise across production, marketing, and client relations.',
    ],
  },
  {
    name: 'Shankar Sharma',
    role: 'Process Development & Production',
    image: shankarImage,
    highlights: [
      '30+ years of experience in Chemistry and specialty chemical production.',
      'Expert in process development and optimization.',
    ],
  },
  {
    name: 'Gajanan Bapat',
    role: 'API Manufacturing Operations',
    image: gajananImage,
    highlights: [
      '20+ years of experience in API Production.',
      'Strong background in large-scale manufacturing operations.',
    ],
  },
  {
    name: 'Achin Jain',
    role: 'Techno Marketing',
    image: achinImage,
    highlights: [
      '10+ years of experience in TechnoMarketing.',
      'Skilled in customer engagement and product positioning.',
    ],
  },
  {
    name: 'Harshitha Jain',
    role: 'Digital IT, SAP & Trade Operations',
    image: harshithaImage,
    highlights: [
      '10+ years in Digital IT with strong SAP background.',
      'Manages end-to-end Import & Export operations for the company.',
    ],
  },
];

function SectionTitle({ badge, title, description, center = false }) {
  return (
    <div className={`section-title ${center ? 'centered' : ''}`}>
      <span className="badge">{badge}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="info-card product-card">
      <span className="chip">{product.tag}</span>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <ul className="list-clean">
        {product.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

function TeamCard({ member, wide = false }) {
  return (
    <article className={`team-card ${wide ? 'wide' : ''}`}>
      <div className="team-photo-shell">
        <img src={member.image} alt={member.name} className="team-photo" />
      </div>
      <div className="team-body">
        <div className="team-heading">
          <h3>{member.name}</h3>
          <p className="team-role">{member.role}</p>
        </div>
        <ul className="team-points">
          {member.highlights.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container navbar">
          <a href="#home" className="brandmark">
            <span className="brandmark-icon">W</span>
            <span>
              <strong>WOW INC</strong>
              <small>Intense containment</small>
            </span>
          </a>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-panel ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="button primary" onClick={() => setMenuOpen(false)}>
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="hero-pill">New OEB 5 HPAPI Facility</span>
              <h1>Chemical solutions built for quality, reliability, and long-term growth.</h1>
              <p>
                WOW INC manufactures and trades chemicals across multiple segments with a focus on dependable quality,
                customer trust, and future-ready regulated market capability.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#products">Explore Products</a>
                <a className="button secondary" href="#team">Meet the Team</a>
              </div>
            </div>

            <div className="hero-panel">
              <div className="panel-top">
                <span className="mini-badge">Why WOW INC</span>
                <h3>A cleaner and stronger corporate presentation</h3>
                <p>Designed to feel premium, credible, and client-ready across desktop and mobile.</p>
              </div>
              <div className="stats-grid">
                {stats.map((item) => (
                  <div className="stat-card" key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section" id="products">
          <div className="container">
            <SectionTitle
              badge="Product Segments"
              title="Modern presentation of core offerings"
              description="A polished product section that looks stronger for a corporate website and client presentation."
            />
            <div className="three-grid">
              {products.map((product) => <ProductCard key={product.title} product={product} />)}
            </div>
          </div>
        </section>

        <section className="content-section feature-band-section">
          <div className="container">
            <div className="feature-band">
              <div>
                <span className="mini-badge light">Future Capability</span>
                <h2>Upcoming investment in OEB 5 facility</h2>
              </div>
              <p>
                A strategic capability expansion focused on innovator-grade potent drugs and entry into regulated-market
                CDMO business with a strong infrastructure vision.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section" id="strengths">
          <div className="container">
            <SectionTitle
              badge="Core Strengths"
              title="Built on expertise, process quality, and execution"
              description="Structured to communicate capability in a more premium and trustworthy way."
            />
            <div className="three-grid">
              {strengths.map((item) => (
                <article className="info-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section team-section" id="team">
          <div className="container">
            <SectionTitle
              badge="Team Members"
              title="Meet the people behind WOW HPAPI"
              description="Real team members and business-focused profiles presented in a premium corporate style."
              center
            />

            <div className="team-grid top-row">
              {teamMembers.slice(0, 3).map((member) => <TeamCard key={member.name} member={member} />)}
            </div>
            <div className="team-grid bottom-row">
              {teamMembers.slice(3).map((member) => <TeamCard key={member.name} member={member} wide />)}
            </div>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <div className="container split-grid">
            <article className="info-card large-card">
              <SectionTitle
                badge="About WOW INC"
                title="A stronger front-end presentation for a chemical company"
                description="This version is built to look more premium than a basic brochure-style page and can be used as a professional client-facing front page."
              />
              <p className="body-copy">
                The layout is structured to support future additions such as company certifications, product brochures,
                industries served, export presence, client logos, and inquiry workflows.
              </p>
            </article>

            <article className="info-card large-card">
              <SectionTitle
                badge="What can be added later"
                title="Ready for future expansion"
                description="The structure is already prepared for further business sections whenever needed."
              />
              <ul className="list-clean larger-list">
                <li>Certifications and compliance</li>
                <li>Downloadable product catalog</li>
                <li>Industries served and applications</li>
                <li>Inquiry form with backend integration</li>
                <li>Client trust section and testimonials</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="container split-grid">
            <article className="info-card large-card">
              <span className="badge">Registered Office</span>
              <h2>Contact information</h2>
              <div className="contact-block">
                <p>187, Ansal Galleria<br />Indore, Madhya Pradesh - 453771<br />India</p>
                <p><strong>Phone:</strong> +91 8770188541</p>
                <p><strong>Email:</strong> info@wowchem.in</p>
              </div>
            </article>

            <article className="info-card large-card accent-card">
              <span className="badge dark">Factory Address</span>
              <h2>Let’s start a business conversation</h2>
              <div className="contact-block">
                <p>MPIDC, MAKS I<br />Madhya Pradesh - 465106<br />India</p>
                <a href="mailto:info@wowchem.in" className="button primary">Email Now</a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 WOW INC. All rights reserved.</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
