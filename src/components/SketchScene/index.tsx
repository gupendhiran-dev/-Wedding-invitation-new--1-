import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Suspense, lazy } from 'react'
import CoupleIllustration from './CoupleIllustration'

const ParticleGalaxy = lazy(() => import('../Particles/ParticleGalaxy'))

const QUOTE = "Two souls, one destiny — bound by love, written in the stars."

function HeartBurst({ show }: { show: boolean }) {
  if (!show) return null
  return (
    <>
      {[...Array(14)].map((_, i) => {
        const angle = (i / 14) * Math.PI * 2
        const dist = 60 + Math.random() * 40
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist - 30,
              scale: [0, 1.2, 0.5],
            }}
            transition={{ duration: 1.8, delay: i * 0.04, repeat: Infinity, repeatDelay: 2.5 }}
            style={{
              position: 'absolute',
              left: '50%', top: '40%',
              fontSize: 14 + Math.random() * 10,
              color: i % 3 === 0 ? '#FF6FA5' : i % 3 === 1 ? '#F4C95D' : '#C9A7F5',
              pointerEvents: 'none',
              zIndex: 10,
            }}
          >
            ♥
          </motion.div>
        )
      })}
    </>
  )
}

export default function SketchScene() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15%' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const groomX = useTransform(scrollYProgress, [0.05, 0.45], [-260, 0])
  const brideX = useTransform(scrollYProgress, [0.05, 0.45], [260, 0])
  const jumpY = useTransform(scrollYProgress, [0.4, 0.48, 0.56], [0, -18, 0])
  const handOpacity = useTransform(scrollYProgress, [0.4, 0.55], [0, 1])

  return (
    <section
      ref={sectionRef}
      className="section-full"
      style={{
        background: 'linear-gradient(180deg, #2B1A4A 0%, #3D1F4D 45%, #6B2D5C 100%)',
        padding: '6rem 1.5rem',
        flexDirection: 'column',
        gap: '3rem',
        position: 'relative',
      }}
    >
      {/* 3D heart particle backdrop */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.55 }}>
        <Suspense fallback={null}>
          <ParticleGalaxy style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        </Suspense>
      </div>

      {/* Ambient bokeh orbs - bright colors */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 180 + i * 50,
            height: 180 + i * 50,
            borderRadius: '50%',
            background: i % 3 === 0
              ? 'radial-gradient(circle, rgba(244,201,93,0.12), transparent)'
              : i % 3 === 1
              ? 'radial-gradient(circle, rgba(255,111,165,0.1), transparent)'
              : 'radial-gradient(circle, rgba(201,167,245,0.1), transparent)',
            left: `${8 + i * 16}%`,
            top: `${15 + (i % 3) * 28}%`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{
          fontFamily: 'Jost', fontWeight: 300,
          fontSize: '0.8rem', letterSpacing: '0.4em',
          color: 'var(--gold)', textTransform: 'uppercase',
          position: 'relative', zIndex: 2, textShadow: '0 0 20px rgba(244,201,93,0.5)'
        }}
      >
        ✦ A Love Story Begins ✦
      </motion.p>

      {/* Glow ring behind couple */}
      <div style={{
        position: 'absolute', top: '48%', left: '50%',
        width: 500, height: 500,
        transform: 'translate(-50%,-50%)',
        background: 'radial-gradient(circle, rgba(255,232,163,0.18), transparent 70%)',
        zIndex: 1, pointerEvents: 'none',
        filter: 'blur(10px)',
      }} />

      {/* Couple illustration canvas */}
      <div style={{ position: 'relative', width: '100%', maxWidth: 720, zIndex: 3 }}>
        <CoupleIllustration groomX={groomX} brideX={brideX} jumpY={jumpY} isInView={isInView} />

        {/* Heart burst overlay at meeting point */}
        <motion.div style={{ opacity: handOpacity, position: 'absolute', inset: 0 }}>
          <HeartBurst show={isInView} />
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 2.5 }}
          style={{
            display: 'flex', justifyContent: 'space-between',
            padding: '0 8%', marginTop: '-1rem',
          }}
        >
          <p style={{ fontFamily: 'Pinyon Script, cursive', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--gold-light)', textShadow: '0 0 18px rgba(244,201,93,0.4)' }}>Gupendhiran</p>
          <p style={{ fontFamily: 'Pinyon Script, cursive', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--blush)', textShadow: '0 0 18px rgba(255,158,196,0.4)' }}>Narmatha</p>
        </motion.div>
      </div>

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ textAlign: 'center', maxWidth: 520, position: 'relative', zIndex: 2 }}
      >
        <div className="ornament-divider" style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--gold)' }}>✦</span>
        </div>
        <p style={{
          fontFamily: 'Cormorant Garamond',
          fontStyle: 'italic',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
          color: 'var(--ivory)',
          lineHeight: 1.8,
          opacity: 0.95,
          textShadow: '0 2px 20px rgba(0,0,0,0.3)'
        }}>
          "{QUOTE}"
        </p>
      </motion.div>
    </section>
  )
}
