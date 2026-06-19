import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { WEDDING } from '../../utils/config'

interface FormData {
  name: string
  attending: 'yes' | 'no' | null
  guests: number
  message: string
}

export default function RSVP() {
  const [form, setForm] = useState<FormData>({ name: '', attending: null, guests: 1, message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const fireConfetti = () => {
    const colors = ['#F4C95D', '#FF9EC4', '#FFE8A3', '#FFB88C', '#C9A7F5']
    confetti({ particleCount: 80, spread: 100, origin: { y: 0.6 }, colors, shapes: ['star', 'circle'] })
    setTimeout(() => confetti({ particleCount: 40, spread: 60, origin: { x: 0.2, y: 0.5 }, colors }), 200)
    setTimeout(() => confetti({ particleCount: 40, spread: 60, origin: { x: 0.8, y: 0.5 }, colors }), 400)
  }

  const handleSubmit = () => {
    if (!form.name || !form.attending) return
    setSubmitted(true)
    if (form.attending === 'yes') fireConfetti()
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: 'none',
    borderBottom: `1px solid ${focused === field ? 'var(--gold)' : 'rgba(244,201,93,0.2)'}`,
    padding: '0.8rem 0',
    color: 'var(--ivory)',
    fontFamily: 'Jost',
    fontWeight: 300,
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.3s',
  })

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Jost',
    fontWeight: 300,
    fontSize: '0.65rem',
    letterSpacing: '0.25em',
    color: 'var(--gold)',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '0.3rem',
  }

  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(180deg, #3D1F4D 0%, #6B2D5C 60%, #1A0F2E 100%)',
        padding: '6rem 2rem',
        flexDirection: 'column',
        gap: '3rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bokeh orbs */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.2, 0.5, 0.2], x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 5 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          style={{
            position: 'absolute',
            width: 150 + i * 40,
            height: 150 + i * 40,
            borderRadius: '50%',
            background: i % 2 === 0
              ? 'radial-gradient(circle, rgba(244,201,93,0.12), transparent)'
              : 'radial-gradient(circle, rgba(255,158,196,0.1), transparent)',
            left: `${(i * 13) % 90}%`,
            top: `${(i * 17) % 80}%`,
            pointerEvents: 'none',
            filter: 'blur(20px)',
          }}
        />
      ))}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontFamily: 'Jost', fontWeight: 300, fontSize: '0.75rem',
          letterSpacing: '0.4em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.8rem'
        }}>
          Will You Join Us?
        </p>
        <h2 style={{
          fontFamily: 'Pinyon Script, cursive',
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          color: 'var(--ivory)',
          textShadow: '0 0 30px rgba(255,158,196,0.3)',
        }}>
          RSVP
        </h2>
        <p style={{
          fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
          fontSize: '1rem', color: 'rgba(250,245,239,0.5)',
          marginTop: '0.5rem'
        }}>
          Kindly respond by {WEDDING.rsvpBy}
        </p>
      </motion.div>

      {/* Form card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          width: '100%', maxWidth: 520,
          position: 'relative', zIndex: 2,
        }}
      >
        <div className="glass-dark" style={{
          padding: '3rem 2rem',
          borderRadius: 16,
          border: '1px solid rgba(244,201,93,0.2)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(244,201,93,0.08)',
        }}>
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>

                {/* Name field */}
                <div style={{ marginBottom: '2rem' }}>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Enter your full name"
                    style={{ ...inputStyle('name'), '::placeholder': { color: 'rgba(250,245,239,0.2)' } } as any}
                  />
                </div>

                {/* Attending toggle */}
                <div style={{ marginBottom: '2rem' }}>
                  <label style={labelStyle}>Will you be attending?</label>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    {(['yes', 'no'] as const).map(option => (
                      <motion.button
                        key={option}
                        onClick={() => setForm(f => ({ ...f, attending: option }))}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          borderRadius: 8,
                          border: form.attending === option
                            ? `1px solid ${option === 'yes' ? 'var(--gold)' : 'var(--blush)'}`
                            : '1px solid rgba(244,201,93,0.2)',
                          background: form.attending === option
                            ? option === 'yes' ? 'rgba(244,201,93,0.15)' : 'rgba(255,158,196,0.12)'
                            : 'transparent',
                          color: form.attending === option
                            ? option === 'yes' ? 'var(--gold)' : 'var(--blush)'
                            : 'rgba(250,245,239,0.5)',
                          fontFamily: 'Jost',
                          fontWeight: 300,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          letterSpacing: '0.15em',
                          transition: 'all 0.3s',
                        }}
                      >
                        {option === 'yes' ? '✦ Joyfully Accept' : '✦ Regretfully Decline'}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Guests stepper */}
                {form.attending === 'yes' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ marginBottom: '2rem' }}
                  >
                    <label style={labelStyle}>Number of Guests</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                      <motion.button
                        onClick={() => setForm(f => ({ ...f, guests: Math.max(1, f.guests - 1) }))}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          width: 36, height: 36, borderRadius: '50%',
                          border: '1px solid rgba(244,201,93,0.3)',
                          background: 'transparent', color: 'var(--gold)',
                          fontSize: '1.2rem', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        −
                      </motion.button>
                      <span style={{
                        fontFamily: 'Cormorant Garamond',
                        fontSize: '1.5rem', color: 'var(--ivory)',
                        minWidth: 30, textAlign: 'center'
                      }}>
                        {form.guests}
                      </span>
                      <motion.button
                        onClick={() => setForm(f => ({ ...f, guests: Math.min(10, f.guests + 1) }))}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          width: 36, height: 36, borderRadius: '50%',
                          border: '1px solid rgba(244,201,93,0.3)',
                          background: 'transparent', color: 'var(--gold)',
                          fontSize: '1.2rem', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        +
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Message */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <label style={labelStyle}>Message to the Couple <span style={{ opacity: 0.5 }}>(optional)</span></label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Share your wishes..."
                    rows={3}
                    style={{
                      ...inputStyle('message'),
                      resize: 'none',
                      borderBottom: 'none',
                      border: `1px solid ${focused === 'message' ? 'rgba(244,201,93,0.5)' : 'rgba(244,201,93,0.15)'}`,
                      borderRadius: 8,
                      padding: '0.8rem',
                      marginTop: '0.3rem',
                      transition: 'border-color 0.3s',
                    } as any}
                  />
                </div>

                {/* Submit button */}
                <motion.button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.attending}
                  whileHover={form.name && form.attending ? { scale: 1.02 } : {}}
                  whileTap={form.name && form.attending ? { scale: 0.98 } : {}}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: 8,
                    border: '1px solid rgba(244,201,93,0.4)',
                    background: form.name && form.attending
                      ? 'linear-gradient(135deg, rgba(244,201,93,0.2), rgba(255,158,196,0.15))'
                      : 'rgba(255,255,255,0.03)',
                    color: form.name && form.attending ? 'var(--gold)' : 'rgba(244,201,93,0.3)',
                    fontFamily: 'Jost', fontWeight: 300,
                    fontSize: '0.85rem', letterSpacing: '0.2em',
                    cursor: form.name && form.attending ? 'pointer' : 'default',
                    transition: 'all 0.3s',
                    boxShadow: form.name && form.attending ? '0 0 20px rgba(244,201,93,0.1)' : 'none',
                  }}
                >
                  Send With Love 💛
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 120 }}
                style={{ textAlign: 'center', padding: '2rem 0' }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: 2 }}
                  style={{ fontSize: '3rem', marginBottom: '1.5rem' }}
                >
                  {form.attending === 'yes' ? '💕' : '🌸'}
                </motion.div>
                <h3 style={{
                  fontFamily: 'Pinyon Script, cursive',
                  fontSize: '2.2rem', color: 'var(--gold)',
                  marginBottom: '1rem'
                }}>
                  {form.attending === 'yes' ? 'See You There!' : 'You Will Be Missed!'}
                </h3>
                <p style={{
                  fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
                  fontSize: '1.1rem', color: 'rgba(250,245,239,0.7)', lineHeight: 1.8
                }}>
                  {form.attending === 'yes'
                    ? `Dear ${form.name}, we're so thrilled you'll be joining us on our special day. Your presence means the world to us.`
                    : `Dear ${form.name}, we'll miss you dearly on our special day. Thank you for your warm wishes.`}
                </p>
                <div className="ornament-divider" style={{ margin: '1.5rem 0' }}>
                  <span style={{ fontSize: '0.8rem' }}>✦</span>
                </div>
                <p style={{
                  fontFamily: 'Pinyon Script, cursive',
                  fontSize: '1.4rem', color: 'var(--blush)'
                }}>
                  With love, G &amp; N
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
