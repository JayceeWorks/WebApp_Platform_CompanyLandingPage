import { useState, type FormEvent } from 'react'

const mapUrl = (query: string) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)

// The first office's phone receives enquiries sent from the form.
const OFFICES = [
  {
    label: 'Registered Office · India',
    company: 'Yellow Space International Contracting and Consultants Private Limited',
    address: ['#1/55-C, M.S.K.S Nagar,', 'Velipattinam Post,', 'Ramanathapuram – 623504,', 'Tamil Nadu, India.'],
    map: mapUrl('M.S.K.S Nagar, Velipattinam, Ramanathapuram 623504, Tamil Nadu, India'),
    phone: { display: '+91 90425 49528', digits: '919042549528' },
  },
  {
    label: 'Corporate Office · India',
    company: 'Yellow Space International Contracting and Consultants Private Limited',
    address: ['3/3000, MS Tower, VOC Street,', 'Opp. EB Office, Rameshwaram Road,', 'Ramanathapuram – 623504,', 'Tamil Nadu, India.'],
    // Exact pin supplied by GJS (https://maps.app.goo.gl/mbFJbPL46B6h5CSy9)
    map: mapUrl('9.358198,78.841936'),
    phone: { display: '+91 90425 49528', digits: '919042549528' },
  },
  {
    label: 'Branch Office · Oman',
    company: 'Yellow Space Projects SPC',
    address: ['Shop No. 15, Block 242, Way 2404,', 'Building No. 229, Azaiba,', 'Muscat Governorate,', 'Sultanate of Oman.'],
    map: mapUrl('Building 229, Way 2404, Azaiba, Muscat, Oman'),
    phone: { display: '+968 9191 2744', digits: '96891912744' },
  },
]

const display = { fontFamily: 'Barlow Condensed, sans-serif' }

const inputClass =
  'w-full bg-[#0E1117] border border-[#2C3547] px-4 py-3 text-sm text-[#E8ECF4] placeholder:text-[#8A95A8]/60 focus:outline-none focus:border-[#F5A623] transition-colors duration-200'
const labelClass = 'block text-[#8A95A8] text-xs tracking-widest uppercase mb-2'

type Props = { serviceOptions: string[] }

export default function ContactSection({ serviceOptions }: Props) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const update = (field: keyof typeof form) => (
    e: { target: { value: string } },
  ) => setForm(f => ({ ...f, [field]: e.target.value }))

  // No server is needed: the enquiry opens in WhatsApp, pre-filled, addressed to the office.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const details = [
      `Name: ${form.name}`,
      form.company ? `Company: ${form.company}` : null,
      form.email ? `Email: ${form.email}` : null,
      `Phone: ${form.phone}`,
      form.service ? `Service required: ${form.service}` : null,
    ].filter(Boolean)
    const text = [
      'New enquiry from the GJS Group website',
      '',
      ...details,
      '',
      'Requirement details:',
      form.message,
    ].join('\n')
    window.open(`https://wa.me/${OFFICES[0].phone.digits}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="py-24 bg-[#161B25] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Enquiry form */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#F5A623]" />
              <span className="text-[#F5A623] text-xs tracking-[0.3em] uppercase">Contact Us</span>
            </div>
            <h2 style={display} className="text-5xl md:text-6xl font-extrabold uppercase text-white leading-none mb-6">
              Send Us Your<br />
              <span className="text-[#F5A623]">Valuable</span> Enquiry
            </h2>
            <p className="text-[#8A95A8] text-sm leading-relaxed mb-2 max-w-xl">
              For a better response, please fill in the form with as much detail as possible.
            </p>
            <p className="text-[#8A95A8] text-sm leading-relaxed mb-10 max-w-xl">
              If you share the details of your requirement or the services you need, we will be able to analyse it and give you a better response.
            </p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="enq-name" className={labelClass}>Name *</label>
                <input id="enq-name" required autoComplete="name" value={form.name} onChange={update('name')} className={inputClass} placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="enq-company" className={labelClass}>Company</label>
                <input id="enq-company" autoComplete="organization" value={form.company} onChange={update('company')} className={inputClass} placeholder="Company / organisation" />
              </div>
              <div>
                <label htmlFor="enq-email" className={labelClass}>Email</label>
                <input id="enq-email" type="email" autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} placeholder="you@company.com" />
              </div>
              <div>
                <label htmlFor="enq-phone" className={labelClass}>Phone *</label>
                <input id="enq-phone" type="tel" required autoComplete="tel" value={form.phone} onChange={update('phone')} className={inputClass} placeholder="+91 / +968 ..." />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="enq-service" className={labelClass}>Service Required</label>
                <select id="enq-service" value={form.service} onChange={update('service')} className={inputClass}>
                  <option value="">Select a service</option>
                  {serviceOptions.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="enq-message" className={labelClass}>Requirement Details *</label>
                <textarea
                  id="enq-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  className={`${inputClass} resize-y`}
                  placeholder="Describe your project, scope, location, timeline…"
                />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="bg-[#F5A623] text-[#0E1117] px-10 py-4 font-bold tracking-widest uppercase text-sm hover:bg-[#FFD07B] transition-colors duration-200"
                >
                  Send Enquiry
                </button>
                <span className="text-[#8A95A8] text-xs">Your enquiry opens in WhatsApp, ready to send.</span>
              </div>
            </form>
          </div>

          {/* Offices */}
          <div className="lg:col-span-2 flex flex-col gap-6 lg:mt-[4.5rem]">
            {OFFICES.map(o => (
              <div key={o.label} className="bg-[#0E1117] border border-[#2C3547] p-8">
                <h3 style={display} className="text-2xl font-bold uppercase text-white tracking-wide mb-1">
                  {o.label}
                </h3>
                <div className="w-8 h-[2px] bg-[#F5A623] mb-5" />
                <p className="text-[#E8ECF4] text-sm font-semibold leading-relaxed mb-6">{o.company}</p>

                <div className="flex gap-4 mb-6">
                  <div className="w-10 h-10 bg-[#F5A623] flex-shrink-0 flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E1117" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#8A95A8] text-xs tracking-widest uppercase mb-1">Address</div>
                    <address className="not-italic text-[#E8ECF4] text-sm leading-relaxed">
                      {o.address.map(line => (
                        <div key={line}>{line}</div>
                      ))}
                    </address>
                    <a href={o.map} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-[#F5A623] text-xs tracking-widest uppercase hover:text-[#FFD07B]">
                      View on map →
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-[#F5A623] flex-shrink-0 flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E1117" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="6" y="2" width="12" height="20" rx="2" />
                      <line x1="11" y1="18" x2="13" y2="18" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#8A95A8] text-xs tracking-widest uppercase mb-1">Mobile</div>
                    <a href={`tel:+${o.phone.digits}`} className="text-[#E8ECF4] text-sm hover:text-[#F5A623] transition-colors duration-200">
                      {o.phone.display}
                    </a>
                    <a
                      href={`https://wa.me/${o.phone.digits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-3 text-[#F5A623] text-xs tracking-widest uppercase hover:text-[#FFD07B]"
                    >
                      WhatsApp →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
