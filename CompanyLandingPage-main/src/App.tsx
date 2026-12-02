import { useState } from 'react'
import gjsLogo from './assets/gjs-logo.png'

const NAV_LINKS = ['Services', 'About', 'Projects', 'Contact']

const SERVICES = [
  {
    icon: '⚙',
    title: 'Design Engineering',
    desc: 'Precision engineering design from concept to detailed drawings — mechanical, electrical, and integrated electro-mechanical systems.',
  },
  {
    icon: '🏗',
    title: 'EPC Turnkey Projects',
    desc: 'End-to-end Engineering, Procurement and Construction delivery. We own the full lifecycle so our clients focus on outcomes.',
  },
  {
    icon: '🔧',
    title: 'Manufacturing',
    desc: 'In-house and partner manufacturing facilities producing high-spec components and assemblies to exacting tolerances.',
  },
  {
    icon: '⚡',
    title: 'Engineering Products',
    desc: 'Curated portfolio of power, solar, and industrial products sourced and supplied with full technical support.',
  },
  {
    icon: '☀',
    title: 'Solar & Renewables',
    desc: 'Solar EPC projects across utility and commercial scales — from feasibility studies to energisation and O&M.',
  },
  {
    icon: '🔌',
    title: 'Power Systems',
    desc: 'High and low voltage power infrastructure design, supply, installation and commissioning for industrial clients.',
  },
]

const STATS = [
  { value: '100+', label: 'Engineering Professionals' },
  { value: '5+', label: 'Years of Delivery' },
  { value: 'Pan-India', label: 'Operational Presence' },
  { value: 'Global', label: 'Consultancy Footprint' },
]

const VALUES = [
  { title: 'Ethics First', desc: 'Every engagement is governed by integrity — in how we work, what we commit, and how we deliver.' },
  { title: 'Technical Excellence', desc: 'We pursue the highest standard in every discipline, backed by a team of seasoned engineers.' },
  { title: 'Customer Focus', desc: 'Our reputation is built on being the partner clients return to, again and again.' },
  { title: 'Innovation', desc: 'Continuous investment in better methods, tools, and thinking keeps us ahead of the curve.' },
]

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0E1117] text-[#E8ECF4]">

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#2C3547]/60 bg-[#0E1117]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-sm p-0.5 flex items-center justify-center">
              <img src={gjsLogo} alt="GJS Group logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div style={{ fontFamily: 'Barlow Condensed, sans-serif' }} className="font-700 text-white text-base tracking-widest uppercase leading-none">GJS Group</div>
              <div className="text-[#8A95A8] text-[10px] tracking-widest uppercase leading-none mt-0.5">Yellow Space International</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[#8A95A8] hover:text-[#F5A623] text-sm tracking-widest uppercase transition-colors duration-200"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-[#F5A623] text-[#0E1117] px-5 py-2 text-sm font-semibold tracking-widest uppercase hover:bg-[#FFD07B] transition-colors duration-200"
            >
              Get in Touch
            </a>
          </div>

          <button
            className="md:hidden text-[#8A95A8] hover:text-white"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></>
              }
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#161B25] border-t border-[#2C3547] px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="text-[#8A95A8] hover:text-[#F5A623] text-sm tracking-widest uppercase"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-16 min-h-screen flex flex-col">
        <div
          className="absolute inset-0 bg-[#0E1117]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1509390288171-ce2088f7d08e?w=1800&h=1080&fit=crop&auto=format')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1117] via-[#0E1117]/80 to-[#0E1117]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1117] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-[2px] bg-[#F5A623]" />
              <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase font-medium">GJS Group · Yellow Space International</span>
            </div>

            <h1
              style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
              className="text-6xl md:text-8xl font-extrabold uppercase leading-none text-white mb-6"
            >
              World-Class<br />
              <span className="text-[#F5A623]">Electro-</span><br />
              Mechanical<br />
              Services
            </h1>

            <p className="text-[#8A95A8] text-lg leading-relaxed max-w-xl mb-10">
              Delivering design engineering, EPC turnkey projects, manufacturing, and engineering products with the highest standards of professionalism, ethics, and customer service.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="bg-[#F5A623] text-[#0E1117] px-8 py-3.5 font-semibold tracking-widest uppercase text-sm hover:bg-[#FFD07B] transition-colors duration-200"
              >
                Our Services
              </a>
              <a
                href="#about"
                className="border border-[#2C3547] text-[#E8ECF4] px-8 py-3.5 font-semibold tracking-widest uppercase text-sm hover:border-[#F5A623] hover:text-[#F5A623] transition-colors duration-200"
              >
                About GJS
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-[#2C3547]/60 bg-[#161B25]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#2C3547]">
              {STATS.map(s => (
                <div key={s.value} className="px-6 py-6 text-center">
                  <div
                    style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                    className="text-3xl md:text-4xl font-bold text-[#F5A623] uppercase tracking-tight"
                  >
                    {s.value}
                  </div>
                  <div className="text-[#8A95A8] text-xs tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 bg-[#0E1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-start justify-between flex-wrap gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#F5A623]" />
                <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase">What We Do</span>
              </div>
              <h2
                style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                className="text-5xl md:text-6xl font-extrabold uppercase text-white leading-none"
              >
                Core<br />Services
              </h2>
            </div>
            <p className="text-[#8A95A8] max-w-sm text-sm leading-relaxed self-end">
              A diversified portfolio spanning the full engineering value chain — from concept and design through procurement, construction, and commissioning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2C3547]">
            {SERVICES.map((s, i) => (
              <div
                key={i}
                className="bg-[#0E1117] p-8 group hover:bg-[#161B25] transition-colors duration-300"
              >
                <div className="text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {s.icon}
                </div>
                <h3
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                  className="text-2xl font-bold uppercase text-white mb-3 tracking-wide group-hover:text-[#F5A623] transition-colors duration-300"
                >
                  {s.title}
                </h3>
                <p className="text-[#8A95A8] text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-6 w-0 h-[2px] bg-[#F5A623] group-hover:w-8 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 bg-[#161B25]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#F5A623]" />
                <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase">About GJS Group</span>
              </div>
              <h2
                style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                className="text-5xl md:text-6xl font-extrabold uppercase text-white leading-none mb-8"
              >
                Engineering<br />Consultancy<br /><span className="text-[#F5A623]">With Global</span><br />Presence
              </h2>

              <p className="text-[#8A95A8] leading-relaxed mb-6 text-sm">
                <strong className="text-[#E8ECF4]">Yellow Space International Contracting and Consultants Pvt. Ltd.</strong> — the flagship of GJS Group — is an Indian company with a diversified business portfolio in Design, Projects & Products. As one of India's leading business entities, we have been driving growth in Engineering, Procurement and Construction (EPC), Power, and Solar over the last half decade.
              </p>

              <p className="text-[#8A95A8] leading-relaxed text-sm mb-10">
                Our continuous focus on innovation and expansion, together with our commitment to quality and excellence, has contributed significantly to the progress the company has made over a short span of time.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  'World-class design and excellent execution across all sectors',
                  'Team strength of over 100 professionals with pan-India presence',
                  'Headquartered in Tamil Nadu with a growing global footprint',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-[#F5A623] flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#0E1117" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-[#E8ECF4] text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="w-full aspect-[4/5] bg-[#2C3547]"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1578776349090-de61da00ff1a?w=800&h=1000&fit=crop&auto=format')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-[#F5A623] p-6 w-48">
                <div
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                  className="text-4xl font-extrabold text-[#0E1117] leading-none"
                >
                  5+
                </div>
                <div className="text-[#0E1117]/70 text-xs uppercase tracking-widest mt-1 font-medium">Years of Excellence</div>
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-[#F5A623]/30" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-[#0E1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#F5A623]" />
              <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase">How We Work</span>
              <div className="w-8 h-[2px] bg-[#F5A623]" />
            </div>
            <h2
              style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
              className="text-5xl md:text-6xl font-extrabold uppercase text-white"
            >
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#2C3547]">
            {VALUES.map((v, i) => (
              <div key={i} className="bg-[#0E1117] p-8 hover:bg-[#161B25] transition-colors duration-300 group">
                <div
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                  className="text-5xl font-extrabold text-[#2C3547] group-hover:text-[#F5A623]/20 transition-colors duration-300 leading-none mb-4"
                >
                  0{i + 1}
                </div>
                <h3
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                  className="text-xl font-bold uppercase text-white mb-3 tracking-wide"
                >
                  {v.title}
                </h3>
                <p className="text-[#8A95A8] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects strip ── */}
      <section id="projects" className="py-24 bg-[#161B25]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#F5A623]" />
            <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase">Our Work</span>
          </div>
          <h2
            style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
            className="text-5xl md:text-6xl font-extrabold uppercase text-white mb-12"
          >
            Sectors We Serve
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: 'Power Infrastructure',
                img: 'https://images.unsplash.com/photo-1511454493857-0a29f2c023c7?w=600&h=400&fit=crop&auto=format',
                alt: 'Industrial power plant at night',
              },
              {
                label: 'Solar & Renewables',
                img: 'https://images.unsplash.com/photo-1606711657999-52e6458b776b?w=600&h=400&fit=crop&auto=format',
                alt: 'Solar energy installation in India',
              },
              {
                label: 'EPC Construction',
                img: 'https://images.unsplash.com/photo-1659290542203-526261ddd9e9?w=600&h=400&fit=crop&auto=format',
                alt: 'Industrial chimney stacks construction',
              },
            ].map((item, i) => (
              <div key={i} className="relative group overflow-hidden aspect-[4/3] bg-[#2C3547]">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1117] via-[#0E1117]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3
                    style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                    className="text-2xl font-bold uppercase text-white tracking-wide"
                  >
                    {item.label}
                  </h3>
                  <div className="mt-2 w-0 h-[2px] bg-[#F5A623] group-hover:w-12 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        id="contact"
        className="py-32 relative overflow-hidden"
        style={{ background: '#F5A623' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?w=1600&h=600&fit=crop&auto=format')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2
            style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
            className="text-6xl md:text-8xl font-extrabold uppercase text-[#0E1117] leading-none mb-6"
          >
            Let's Build<br />Something<br />Extraordinary
          </h2>
          <p className="text-[#0E1117]/70 text-lg mb-10 max-w-xl mx-auto">
            Reach out to our team for project inquiries, partnership opportunities, or to learn more about GJS Group's capabilities.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:info@gjsgroup.com"
              className="bg-[#0E1117] text-[#F5A623] px-10 py-4 font-bold tracking-widest uppercase text-sm hover:bg-[#161B25] transition-colors duration-200"
            >
              Contact Us
            </a>
            <a
              href="#services"
              className="border-2 border-[#0E1117] text-[#0E1117] px-10 py-4 font-bold tracking-widest uppercase text-sm hover:bg-[#0E1117] hover:text-[#F5A623] transition-colors duration-200"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0E1117] border-t border-[#2C3547] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white rounded-sm p-0.5 flex items-center justify-center">
                  <img src={gjsLogo} alt="GJS Group logo" className="w-full h-full object-contain" />
                </div>
                <span style={{ fontFamily: 'Barlow Condensed, sans-serif' }} className="font-bold text-white text-base tracking-widest uppercase">GJS Group</span>
              </div>
              <p className="text-[#8A95A8] text-xs">Yellow Space International Contracting and Consultants Pvt. Ltd.</p>
              <p className="text-[#8A95A8] text-xs mt-0.5">Headquartered in Tamil Nadu, India</p>
            </div>

            <div className="flex flex-wrap gap-6">
              {NAV_LINKS.map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-[#8A95A8] hover:text-[#F5A623] text-xs tracking-widest uppercase transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#2C3547] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#8A95A8] text-xs">© 2024 GJS Group · Yellow Space International. All rights reserved.</p>
            <p className="text-[#2C3547] text-xs tracking-widest uppercase">EPC · Power · Solar · Design</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
