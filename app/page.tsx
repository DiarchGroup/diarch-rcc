"use client";

import { ArrowRight, Brush, Building2, Check, Layers, Mail, MapPin, Menu, Phone, Ruler, Search, X } from "lucide-react";
import { useState } from "react";

const projects = [
  { name: "Basalt Residence", tag: "Residential", place: "Whitefield, Bengaluru", image: "/images/basalt_texture.png" },
  { name: "The Moss Courtyard", tag: "Residential", place: "Alibaug, Maharashtra", image: "/images/moss_texture.png" },
  { name: "Foundry Workspace", tag: "Commercial", place: "Hitec City, Hyderabad", image: "/images/hero_concrete.png" },
];

const stats = [
  { value: "145+", label: "Projects delivered" },
  { value: "21", label: "Years on site" },
  { value: "36", label: "Finish systems" },
  { value: "14", label: "Cities served" },
];

const services = [
  { icon: <Building2 />, title: "RCC execution", copy: "Reinforcement, shuttering and concrete placement run as one disciplined site operation." },
  { icon: <Brush />, title: "Paint systems", copy: "Exterior and interior coatings specified for substrate, climate and the life of the building." },
  { icon: <Layers />, title: "Surface repair", copy: "Crack treatment, plaster correction and waterproofing before a single litre is opened." },
  { icon: <Ruler />, title: "Finish control", copy: "Approved samples, measured preparation and a final inspection on the details people see." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const close = () => setMenuOpen(false);

  return <main>
    <header className="nav">
      <a className="wordmark" href="#top"><span className="mark" /><span><b>DIARCH</b><small>RCC &amp; PAINT</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a onClick={close} href="#work">Projects</a>
        <a onClick={close} href="#studio">Studio</a>
        <a onClick={close} href="#services">Services</a>
        <a onClick={close} href="#process">Process</a>
        <a onClick={close} href="#contact">Contact</a>
      </nav>
      <div className="nav-utils">
        <b>EN</b><span>|</span>HI
        <button aria-label="Search"><Search size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={17} /> : <Menu size={17} />}</button>
      </div>
    </header>

    <section className="hero" id="top">
      <div className="hero-image" />
      <div className="hero-copy">
        <p className="label label-rule">Concrete, colour &amp; craft</p>
        <h1>Structure that<br />holds. Finishes<br /><em>that last.</em></h1>
        <p>Diarch is an RCC construction and paint contracting practice building spaces that stay honest to the drawing years after handover.</p>
        <a className="solid-button" href="#work">Explore our work <ArrowRight size={14} /></a>
      </div>
    </section>

    <section id="work">
      <div className="section-head">
        <p className="label">Featured projects</p>
        <a className="arrow-link" href="#contact">View all projects <ArrowRight size={13} /></a>
      </div>
      <div className="projects">
        {projects.map((project) => <a className="project" key={project.name} href="#contact">
          <figure><i style={{ backgroundImage: `url('${project.image}')` }} /></figure>
          <div className="project-meta"><b>{project.name}</b><span>{project.tag}</span></div>
          <small>{project.place}</small>
        </a>)}
      </div>
    </section>

    <section className="studio" id="studio">
      <div className="studio-image" />
      <div className="studio-copy">
        <p className="label label-rule">Our studio</p>
        <h2>We plan with clarity.<br />We build with care.</h2>
        <p>Every project starts with the existing condition — the substrate, the site access, the weather window. Structure, surface and schedule sit in the same conversation, so work moves cleanly from drawing to handover.</p>
        <a className="ghost-button" href="#services">Learn more about our practice <ArrowRight size={13} /></a>
      </div>
      <span className="blueprint" aria-hidden="true" />
    </section>

    <section className="stats">
      {stats.map((stat) => <div key={stat.label}><b>{stat.value}</b><span>{stat.label}</span></div>)}
    </section>

    <section className="services" id="services">
      <p className="label label-rule">Our services</p>
      <div className="services-grid">
        {services.map((service) => <article key={service.title}>
          {service.icon}
          <h3>{service.title}</h3>
          <p>{service.copy}</p>
          <a className="arrow-link" href="#contact">Learn more <ArrowRight size={13} /></a>
        </article>)}
      </div>
    </section>

    <section className="contact" id="contact">
      <div className="contact-head">
        <p className="label label-rule">Ready when you are</p>
        <h2>Let&apos;s build<br />something <em>lasting.</em></h2>
        <p>Send the location, a few photographs and what the space needs to achieve. We reply with practical next steps.</p>
      </div>

      <div className="contact-form" id="process">
        {sent ? <div className="sent">
          <Check size={26} color="var(--olive)" />
          <h3>Thank you.</h3>
          <p>Your enquiry is with the Diarch team. Expect a call within one working day.</p>
          <button className="ghost-button" onClick={() => setSent(false)}>Send another <ArrowRight size={13} /></button>
        </div> : <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label>Name<input required placeholder="Your name" /></label>
          <label>Phone or email<input required placeholder="How should we reach you?" /></label>
          <label>Project type<select required defaultValue="">
            <option value="" disabled>Select a scope</option>
            <option>RCC construction</option>
            <option>Exterior paint system</option>
            <option>Interior finishing</option>
            <option>Repair &amp; waterproofing</option>
          </select></label>
          <label>Tell us about your project<textarea required rows={3} placeholder="Location, scope and timing" /></label>
          <button className="solid-button" type="submit">Send enquiry <ArrowRight size={14} /></button>
        </form>}
      </div>

      <div className="contact-panel">
        <a className="wordmark" href="#top"><span className="mark" /><span><b>DIARCH</b><small>RCC &amp; PAINT</small></span></a>
        <ul>
          <li><MapPin /><span>Site office, Bengaluru<br />Karnataka, India</span></li>
          <li><Mail /><a href="mailto:hello@diarch.in">hello@diarch.in</a></li>
          <li><Phone /><a href="tel:+919000000000">+91 90000 00000</a></li>
        </ul>
        <div className="socials"><span>Instagram</span><span>LinkedIn</span><span>WhatsApp</span></div>
      </div>
    </section>

    <footer>
      <span>© {new Date().getFullYear()} Diarch RCC &amp; Paint. All rights reserved.</span>
      <nav><a href="#top">Privacy</a><a href="#top">Terms</a></nav>
    </footer>
  </main>;
}
