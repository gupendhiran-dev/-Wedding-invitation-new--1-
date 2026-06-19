import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { WEDDING } from '../../utils/config'
import { FloralCorner, ArchDivider } from '../Ornaments/Floral'

const ParticleGalaxy = lazy(() => import('../Particles/ParticleGalaxy'))

function FloatingHearts() {
  const hearts = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: `${3 + i * 7}%`,
    size: 10 + Math.random() * 18,
    duration: 7 + Math.random() * 6,
    delay: Math.random() * 7,
    color: ['#FF6FA5', '#F4C95D', '#C9A7F5', '#FFB88C', '#FF9EC4'][i % 5],
  }))
  return (
    <>
      {hearts.map(h => (
        <div key={h.id} className="heart-particle" style={{
          left: h.left, bottom: '-5%', fontSize: h.size, color: h.color,
          opacity: 0.7, animationDuration: `${h.duration}s`, animationDelay: `${h.delay}s`,
          textShadow: `0 0 14px ${h.color}`, zIndex: 4,
        }}>♥</div>
      ))}
    </>
  )
}

const letterVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.4 + i * 0.05, duration: 0.8 }
  })
}

function AnimatedName({ name, className, style }: { name: string; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={className} style={{ display: 'inline-flex', ...style }}>
      {name.split('').map((char, i) => (
        <motion.span key={i} custom={i} variants={letterVariants} initial="hidden" animate="visible">
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const scrollDown = () => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })

  return (
    <section className="section-full vignette" style={{ background: 'linear-gradient(180deg, #1A0F2E 0%, #3D1F4D 45%, #6B2D5C 100%)' }}>
      {/* 3D heart/round particle background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Suspense fallback={null}>
          <ParticleGalaxy style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        </Suspense>
      </div>

      <FloatingHearts />

      {/* Bright radial glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(255,158,196,0.14) 0%, rgba(244,201,93,0.07) 40%, transparent 75%)',
        pointerEvents: 'none'
      }} />

      {/* Floral corners */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.9, scale: 1 }} transition={{ delay: 0.3, duration: 1.4 }}
        style={{ position: 'absolute', top: 0, left: 0, width: 'min(180px,28vw)', zIndex: 3, pointerEvents: 'none' }}>
        <FloralCorner />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.9, scale: 1 }} transition={{ delay: 0.4, duration: 1.4 }}
        style={{ position: 'absolute', top: 0, right: 0, width: 'min(180px,28vw)', zIndex: 3, pointerEvents: 'none' }}>
        <FloralCorner flip />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.75, scale: 1 }} transition={{ delay: 0.5, duration: 1.4 }}
        style={{ position: 'absolute', bottom: 0, left: 0, width: 'min(150px,24vw)', zIndex: 3, pointerEvents: 'none', transform: 'scaleY(-1)' }}>
        <FloralCorner />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.75, scale: 1 }} transition={{ delay: 0.6, duration: 1.4 }}
        style={{ position: 'absolute', bottom: 0, right: 0, width: 'min(150px,24vw)', zIndex: 3, pointerEvents: 'none', transform: 'scale(-1,-1)' }}>
        <FloralCorner />
      </motion.div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 4, textAlign: 'center', padding: '2rem', maxWidth: 900, width: '100%' }}>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.7em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ delay: 0.2, duration: 1.2 }}
          className="font-label"
          style={{ fontSize: 'clamp(0.6rem, 1.6vw, 0.8rem)', color: 'var(--gold)', marginBottom: '1.8rem', textShadow: '0 0 18px rgba(244,201,93,0.5)' }}
        >
          Together With Their Families
        </motion.p>

        {/* Groom name */}
        <h1 style={{ margin: 0, lineHeight: 1.05 }}>
          <AnimatedName name={WEDDING.groom} className="text-gold-3d"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500, fontSize: 'clamp(2.8rem, 8.5vw, 7rem)' }} />
        </h1>

        {/* Ampersand script */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.9, type: 'spring' }}
          style={{ fontFamily: 'Pinyon Script, cursive', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--blush)', margin: '0.25em 0', textShadow: '0 0 25px rgba(255,158,196,0.6)', lineHeight: 1 }}
        >
          and
        </motion.div>

        {/* Bride name */}
        <h1 style={{ margin: 0, lineHeight: 1.05 }}>
          <AnimatedName name={WEDDING.bride} className="text-blush-gradient"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500, fontSize: 'clamp(2.8rem, 8.5vw, 7rem)' }} />
        </h1>

        {/* Arch divider */}
        <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 1.6, duration: 1 }}
          style={{ width: 'min(300px, 70vw)', margin: '2rem auto 1.5rem' }}>
          <ArchDivider />
        </motion.div>

        {/* Dates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          style={{ display: 'flex', gap: 'clamp(1.5rem,5vw,3rem)', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}
        >
          <div style={{ textAlign: 'center' }}>
            <p className="font-label" style={{ fontSize: '0.62rem', color: 'var(--gold)', marginBottom: '0.3rem' }}>Reception</p>
            <p style={{ fontFamily: 'Marcellus, serif', fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', color: 'var(--ivory)' }}>15 · 08 · 2026</p>
            <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.72rem', color: 'var(--blush)', marginTop: '0.2rem' }}>7:00 PM</p>
          </div>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(180deg, transparent, var(--gold), transparent)' }} />
          <div style={{ textAlign: 'center' }}>
            <p className="font-label" style={{ fontSize: '0.62rem', color: 'var(--blush)', marginBottom: '0.3rem' }}>Wedding</p>
            <p style={{ fontFamily: 'Marcellus, serif', fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', color: 'var(--ivory)' }}>16 · 08 · 2026</p>
            <p style={{ fontFamily: 'Jost', fontWeight: 300, fontSize: '0.72rem', color: 'var(--blush)', marginTop: '0.2rem' }}>7:30 AM</p>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1 }}
          onClick={scrollDown} style={{ marginTop: '3rem', cursor: 'pointer' }}>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <p className="font-label" style={{ fontSize: '0.6rem', color: 'rgba(244,201,93,0.8)' }}>Scroll</p>
            <div style={{ width: 1, height: 40, background: 'linear-gradient(180deg, var(--gold), transparent)' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
