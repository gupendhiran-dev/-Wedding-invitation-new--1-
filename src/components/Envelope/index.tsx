import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WEDDING } from '../../utils/config'

function PetalRain({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <>
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${3 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 2}s`,
            fontSize: '1rem',
            opacity: 0.8,
          }}
        >
          {['🌸', '✿', '❀', '✦', '⋆'][Math.floor(Math.random() * 5)]}
        </div>
      ))}
    </>
  )
}


export default function Envelope() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [petals, setPetals] = useState(false)

  const handleOpen = () => {
    if (isOpen) return
    setIsOpen(true)
    setTimeout(() => setShowLetter(true), 600)
    setTimeout(() => setPetals(true), 800)
    setTimeout(() => setPetals(false), 5000)
  }

  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(180deg, #3D1F4D 0%, #6B2D5C 45%, #1A0F2E 100%)',
        flexDirection: 'column',
        gap: '3rem',
        padding: '4rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <PetalRain active={petals} />

      {/* Candlelight glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(244,201,93,0.12), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontFamily: 'Jost', fontWeight: 300,
          fontSize: '0.75rem', letterSpacing: '0.4em',
          color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.5rem'
        }}>
          You Have Mail
        </p>
        {!isOpen && (
          <p style={{
            fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
            fontSize: '1rem', color: 'rgba(255,248,240,0.6)'
          }}>
            Tap to reveal your invitation
          </p>
        )}
      </motion.div>

      {/* Envelope container */}
      <motion.div
        className="float-slow"
        style={{ position: 'relative', zIndex: 2, cursor: isOpen ? 'default' : 'pointer' }}
        whileHover={!isOpen ? { scale: 1.03 } : {}}
        onClick={handleOpen}
      >
        <div style={{ position: 'relative', width: 'min(380px, 90vw)', margin: '0 auto' }}>

          {/* Envelope body */}
          <div style={{
            position: 'relative',
            paddingTop: '65%',
            borderRadius: '4px',
            overflow: 'visible',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(145deg, #6B2D5C, #3D1F4D)',
              border: '1px solid rgba(244,201,93,0.5)',
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(244,201,93,0.15), inset 0 1px 0 rgba(244,201,93,0.25)',
            }}>
              {/* Envelope bottom fold lines */}
              <svg viewBox="0 0 380 247" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                {/* Bottom triangle fold */}
                <path d="M0 247 L190 140 L380 247Z" fill="rgba(40,20,55,0.85)" stroke="rgba(244,201,93,0.25)" strokeWidth="0.5" />
                {/* Left triangle fold */}
                <path d="M0 0 L0 247 L190 140Z" fill="rgba(50,28,65,0.65)" stroke="rgba(244,201,93,0.2)" strokeWidth="0.5" />
                {/* Right triangle fold */}
                <path d="M380 0 L380 247 L190 140Z" fill="rgba(50,28,65,0.65)" stroke="rgba(244,201,93,0.2)" strokeWidth="0.5" />
              </svg>

              {/* Wax seal */}
              {!isOpen && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  style={{
                    position: 'absolute',
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 5,
                    width: 64, height: 64,
                  }}
                >
                  <svg viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
                    <circle cx="32" cy="32" r="28" fill="#FF6FA5" stroke="#F4C95D" strokeWidth="1.5" />
                    <circle cx="32" cy="32" r="22" fill="none" stroke="#F4C95D" strokeWidth="0.5" />
                    {/* Ornate edge */}
                    {[...Array(16)].map((_, i) => {
                      const angle = (i / 16) * Math.PI * 2
                      const x1 = 32 + Math.cos(angle) * 23
                      const y1 = 32 + Math.sin(angle) * 23
                      const x2 = 32 + Math.cos(angle) * 27
                      const y2 = 32 + Math.sin(angle) * 27
                      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F4C95D" strokeWidth="1" />
                    })}
                    <text x="32" y="27" textAnchor="middle" fill="#F4C95D" fontSize="8" fontFamily="Cormorant Garamond">G</text>
                    <text x="32" y="36" textAnchor="middle" fill="#F4C95D" fontSize="7" fontFamily="Cormorant Garamond">&amp;</text>
                    <text x="32" y="45" textAnchor="middle" fill="#F4C95D" fontSize="8" fontFamily="Cormorant Garamond">N</text>
                  </svg>
                </motion.div>
              )}
            </div>
          </div>

          {/* Envelope flap (top lid) */}
          <motion.div
            animate={isOpen ? { rotateX: -180, y: -20 } : { rotateX: 0 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: 6,
              height: '50%',
            }}
          >
            <svg
              viewBox="0 0 380 124"
              style={{ width: '100%', display: 'block', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))' }}
            >
              <path
                d="M0 0 L190 110 L380 0Z"
                fill="url(#flapGrad)"
                stroke="rgba(244,201,93,0.5)"
                strokeWidth="0.8"
              />
              <defs>
                <linearGradient id="flapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2A1A3E" />
                  <stop offset="100%" stopColor="#3D1F4D" />
                </linearGradient>
              </defs>
              {/* Decorative flap lines */}
              <path d="M100 0 L190 90 L280 0" fill="none" stroke="rgba(244,201,93,0.2)" strokeWidth="0.5" />
            </svg>
          </motion.div>

          {/* Letter sliding out */}
          <AnimatePresence>
            {showLetter && (
              <motion.div
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -200, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.34, 1.2, 0.64, 1], delay: 0.1 }}
                style={{
                  position: 'absolute',
                  top: '10%', left: '5%', right: '5%',
                  zIndex: 4,
                }}
              >
                <div className="glass-dark" style={{
                  padding: '2rem 1.5rem',
                  borderRadius: 8,
                  textAlign: 'center',
                  border: '1px solid rgba(244,201,93,0.35)',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(244,201,93,0.2)',
                  background: 'linear-gradient(135deg, rgba(61,31,77,0.96), rgba(26,15,46,0.98))',
                }}>
                  {/* Top ornament */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{ marginBottom: '1rem' }}
                  >
                    <svg viewBox="0 0 200 40" style={{ width: 120, margin: '0 auto' }}>
                      <path d="M10 20 Q30 5 50 20 Q70 35 90 20 Q110 5 130 20 Q150 35 170 20 Q185 10 190 20" stroke="#F4C95D" strokeWidth="0.8" fill="none" />
                      <circle cx="100" cy="20" r="3" fill="none" stroke="#F4C95D" strokeWidth="0.8" />
                    </svg>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    style={{
                      fontFamily: 'Jost', fontWeight: 300,
                      fontSize: '0.65rem', letterSpacing: '0.35em',
                      color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.8rem'
                    }}
                  >
                    With Joy In Our Hearts
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                    style={{
                      fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
                      fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(250,245,239,0.8)',
                      marginBottom: '1.2rem', lineHeight: 1.8
                    }}
                  >
                    You are warmly invited to celebrate the wedding of
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3, type: 'spring' }}
                    style={{
                      fontFamily: 'Pinyon Script, cursive',
                      fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                      color: 'var(--gold)',
                      marginBottom: '1.2rem',
                      textShadow: '0 0 20px rgba(244,201,93,0.5)',
                    }}
                  >
                    {WEDDING.groom} &amp; {WEDDING.bride}
                  </motion.p>

                  <div className="ornament-divider" style={{ margin: '1rem 0' }}>
                    <span style={{ fontSize: '0.7rem' }}>✦</span>
                  </div>

                  {/* Events */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6 }}
                    style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1rem' }}
                  >
                    <div style={{
                      padding: '0.8rem 1.2rem',
                      border: '1px solid rgba(244,201,93,0.35)',
                      borderRadius: 4,
                      flex: 1, minWidth: 120,
                    }}>
                      <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        🥂 Reception
                      </p>
                      <p style={{ fontFamily: 'Cormorant Garamond', fontSize: '1rem', color: 'var(--ivory)' }}>August 15, 2026</p>
                      <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.75rem', color: 'var(--blush)' }}>7:00 PM onwards</p>
                    </div>
                    <div style={{
                      padding: '0.8rem 1.2rem',
                      border: '1px solid rgba(255,158,196,0.3)',
                      borderRadius: 4,
                      flex: 1, minWidth: 120,
                    }}>
                      <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--blush)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        💍 Wedding
                      </p>
                      <p style={{ fontFamily: 'Cormorant Garamond', fontSize: '1rem', color: 'var(--ivory)' }}>August 16, 2026</p>
                      <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.75rem', color: 'var(--blush)' }}>7:30 AM onwards</p>
                    </div>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    style={{
                      fontFamily: 'Pinyon Script, cursive',
                      fontSize: '1.2rem', color: 'var(--blush)', opacity: 0.8
                    }}
                  >
                    With love, G &amp; N
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Hint */}
      {!isOpen && (
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.7rem', color: 'rgba(244,201,93,0.6)', letterSpacing: '0.2em' }}>
            ✦ tap the envelope ✦
          </p>
        </motion.div>
      )}
    </section>
  )
}
