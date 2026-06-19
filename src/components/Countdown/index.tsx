import { useState, useEffect, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { WEDDING } from '../../utils/config'

const ParticleGalaxy = lazy(() => import('../Particles/ParticleGalaxy'))



function FlipDigit({ value, label }: { value: number; label: string }) {
  const [prevValue, setPrevValue] = useState(value)
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    if (value !== prevValue) {
      setFlipping(true)
      const t = setTimeout(() => {
        setPrevValue(value)
        setFlipping(false)
      }, 300)
      return () => clearTimeout(t)
    }
  }, [value, prevValue])

  const display = String(value).padStart(2, '0')
  const prevDisplay = String(prevValue).padStart(2, '0')

  return (
    <div style={{ textAlign: 'center', flex: '1 1 auto', minWidth: 80, maxWidth: 120 }}>
      {/* Card */}
      <div style={{
        position: 'relative',
        perspective: 400,
        marginBottom: '0.75rem',
      }}>
        <motion.div
          style={{
            background: 'rgba(13,10,18,0.8)',
            border: '1px solid rgba(244,201,93,0.4)',
            borderRadius: 8,
            padding: '1rem 0.5rem',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(244,201,93,0.2), inset 0 1px 0 rgba(244,201,93,0.2)',
            backdropFilter: 'blur(10px)',
          }}
          animate={flipping ? { rotateX: [-0, -90] } : { rotateX: 0 }}
          transition={{ duration: 0.15, ease: 'easeIn' }}
        >
          <span style={{
            fontFamily: 'Cormorant Garamond',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 300,
            background: 'linear-gradient(180deg, #FFE8A3, #F4C95D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1,
            display: 'block',
            textShadow: 'none',
          }}>
            {flipping ? prevDisplay : display}
          </span>
        </motion.div>

        {/* Center line */}
        <div style={{
          position: 'absolute', top: '50%', left: 0, right: 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(244,201,93,0.4), transparent)',
          pointerEvents: 'none',
        }} />
      </div>

      <p style={{
        fontFamily: 'Jost', fontWeight: 300,
        fontSize: '0.6rem', letterSpacing: '0.25em',
        color: 'var(--blush)', textTransform: 'uppercase'
      }}>
        {label}
      </p>
    </div>
  )
}

function EventCountdown({ event, targetDate }: { event: string; targetDate: Date }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const diff = targetDate.getTime() - now.getTime()
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      setTime({ days, hours, minutes, seconds })
    }
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass"
      style={{
        padding: '2rem',
        borderRadius: 12,
        border: '1px solid rgba(244,201,93,0.3)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        maxWidth: 560,
        width: '100%',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Event name */}
      <p style={{
        fontFamily: 'Jost', fontWeight: 300,
        fontSize: '0.7rem', letterSpacing: '0.4em',
        color: 'var(--gold)', textTransform: 'uppercase',
        textAlign: 'center', marginBottom: '1.5rem'
      }}>
        {event}
      </p>

      {/* Digits row */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', justifyContent: 'center' }}>
        <FlipDigit value={time.days} label="Days" />
        <div style={{ fontSize: '2rem', color: 'var(--gold)', alignSelf: 'center', paddingBottom: '1.5rem', opacity: 0.5 }}>:</div>
        <FlipDigit value={time.hours} label="Hours" />
        <div style={{ fontSize: '2rem', color: 'var(--gold)', alignSelf: 'center', paddingBottom: '1.5rem', opacity: 0.5 }}>:</div>
        <FlipDigit value={time.minutes} label="Minutes" />
        <div style={{ fontSize: '2rem', color: 'var(--gold)', alignSelf: 'center', paddingBottom: '1.5rem', opacity: 0.5 }}>:</div>
        <FlipDigit value={time.seconds} label="Seconds" />
      </div>
    </motion.div>
  )
}

export default function Countdown() {
  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(180deg, #2B1A4A 0%, #6B2D5C 50%, #1A0F2E 100%)',
        flexDirection: 'column',
        gap: '3rem',
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Starfield */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.6 }}>
        <Suspense fallback={null}>
          <ParticleGalaxy style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        </Suspense>
      </div>

      {/* Orbit rings */}
      {[200, 280, 360].map((r, i) => (
        <motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: r, height: r,
            borderRadius: '50%',
            border: `1px solid rgba(244,201,93,${0.08 - i * 0.015})`,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontFamily: 'Jost', fontWeight: 300,
          fontSize: '0.75rem', letterSpacing: '0.4em',
          color: 'var(--silver)', textTransform: 'uppercase', marginBottom: '0.8rem'
        }}>
          ✦ Mark Your Calendar ✦
        </p>
        <h2 style={{
          fontFamily: 'Cormorant Garamond',
          fontStyle: 'italic',
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 300,
          color: 'var(--ivory)',
          textShadow: '0 0 40px rgba(244,201,93,0.3)',
        }}>
          The Big Day is Near
        </h2>
      </motion.div>

      {/* Countdowns */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: 600, position: 'relative', zIndex: 2 }}>
        <EventCountdown event="🥂 Reception — August 15, 2026 · 7:00 PM" targetDate={WEDDING.reception.dateObj} />
        <EventCountdown event="💍 Wedding Ceremony — August 16, 2026 · 7:30 AM" targetDate={WEDDING.marriage.dateObj} />
      </div>

      {/* Decorative quote */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
        style={{
          fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
          fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
          color: 'rgba(200,214,229,0.5)',
          textAlign: 'center', maxWidth: 400,
          position: 'relative', zIndex: 2
        }}
      >
        "Every second counts when love is the destination."
      </motion.p>
    </section>
  )
}
