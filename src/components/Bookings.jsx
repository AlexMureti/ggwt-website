import { useState } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../hooks/useReveal'

const eventTypes = ['Sunday Service', 'Concert / Crusade', 'Wedding', 'Corporate Event', 'Conference', 'Other']

export default function Bookings() {
  const [form,    setForm]    = useState({ name:'', org:'', email:'', phone:'', date:'', city:'', type:'', details:'' })
  const [sending, setSending] = useState(false)
  const [sent,    setSent]    = useState(false)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1800))
    setSending(false)
    setSent(true)
  }

  return (
    <section id="bookings" className="py-28 px-[5%] relative overflow-hidden"
      style={{ background: '#07060F' }}>

      <div className="max-w-[1100px] mx-auto grid md:grid-cols-[1fr_1.45fr] gap-16 items-start">

        {/* Left — info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="section-label">Book Us</motion.div>

          <motion.h2 variants={fadeUp}
            className="font-cinzel font-bold leading-[.94] mb-6"
            style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}>
            Bring GGWT<br />
            <span className="text-gold-gradient">To Your Event</span>
          </motion.h2>

          <motion.blockquote variants={fadeUp}
            className="font-cormorant italic text-gold/85 text-[17px] leading-[1.75] border-l border-gold/30 pl-4 mb-7">
            "Where the Spirit of the Lord is, there is freedom." — 2 Cor 3:17
          </motion.blockquote>

          <motion.p variants={fadeUp}
            className="font-mont text-[14px] text-cream/50 leading-[1.95] font-light mb-10">
            We are available for Sunday services, concerts, crusades, weddings, and special events.
            Fill in the form and our team will reach out within 24 hours.
          </motion.p>

          <motion.div variants={staggerContainer} className="space-y-3">
            {[
              { icon: '📍', text: 'Nairobi, Kenya' },
              { icon: '📱', text: 'Available on WhatsApp' },
              { icon: '✉️', text: 'gospelgraft@gmail.com' },
            ].map(({ icon, text }) => (
              <motion.div key={text} variants={fadeUp}
                className="flex items-center gap-4 font-mont text-[13px] text-cream/50">
                <span className="w-9 h-9 flex items-center justify-center text-base flex-shrink-0 border border-white/[.08]"
                  style={{ background: 'rgba(237,232,255,.04)' }}>
                  {icon}
                </span>
                {text}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-10 border border-white/[.07]"
          style={{ background: 'rgba(12,10,26,.6)' }}
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center py-12 gap-4"
            >
              <span className="text-4xl">🙏</span>
              <h3 className="font-cinzel text-xl text-gold tracking-[2px]">Request Received!</h3>
              <p className="font-mont text-[13px] text-cream/55 leading-[1.8]">
                Thank you! Our team will get back to you within 24 hours. God bless you.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={submit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Full Name</label>
                  <input className="form-input" placeholder="Your Name" value={form.name} onChange={set('name')} required />
                </div>
                <div>
                  <label className="form-label">Organization / Church</label>
                  <input className="form-input" placeholder="Church or Org" value={form.org} onChange={set('org')} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} required />
                </div>
                <div>
                  <label className="form-label">Phone / WhatsApp</label>
                  <input className="form-input" placeholder="+254 700 000 000" value={form.phone} onChange={set('phone')} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="form-label">Event Date</label>
                  <input className="form-input" type="date" value={form.date} onChange={set('date')} />
                </div>
                <div>
                  <label className="form-label">City / County</label>
                  <input className="form-input" placeholder="Nairobi / City" value={form.city} onChange={set('city')} />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label">Event Type</label>
                <select className="form-input" value={form.type} onChange={set('type')}>
                  <option value="">Select event type...</option>
                  {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="mb-6">
                <label className="form-label">Event Details</label>
                <textarea className="form-input resize-none h-28"
                  placeholder="Expected attendance, vision for the event, special requirements..."
                  value={form.details} onChange={set('details')} />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full font-mont text-[10.5px] font-extrabold tracking-[3px] uppercase text-ink py-4 transition-all duration-300 disabled:opacity-60 bg-gold hover:bg-gold/90"
              >
                {sending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4l-3 3-3-3h4z"/>
                    </svg>
                    Sending...
                  </span>
                ) : 'Submit Booking Request'}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
