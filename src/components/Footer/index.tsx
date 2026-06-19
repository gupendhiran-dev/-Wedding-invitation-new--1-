import { motion } from 'framer-motion'
import { WEDDING } from '../../utils/config'

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #1A0F2E 0%, #3D1F4D 100%)',
      padding: '4rem 2rem 3rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Fade particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0, 0.4, 0], y: [20, -20, 20] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: 2, height: 2,
            borderRadius: '50%',
            background: i % 2 === 0 ? 'var(--gold)' : 'var(--blush)',
            left: `${(i * 7) % 100}%`,
            top: `${(i * 11) % 100}%`,
          }}
        />
      ))}

      {/* Top divider */}
      <div style={{
        width: '100%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(244,201,93,0.3), transparent)',
        marginBottom: '3rem',
      }} />

      {/* Monogram */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <svg viewBox="0 0 120 80" style={{ width: 100, margin: '0 auto', display: 'block' }}>
          <circle cx="60" cy="40" r="35" fill="none" stroke="rgba(244,201,93,0.2)" strokeWidth="0.5" />
          <circle cx="60" cy="40" r="28" fill="none" stroke="rgba(244,201,93,0.15)" strokeWidth="0.5" />
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * Math.PI * 2
            return <line key={i}
              x1={60 + Math.cos(angle) * 29} y1={40 + Math.sin(angle) * 29}
              x2={60 + Math.cos(angle) * 34} y2={40 + Math.sin(angle) * 34}
              stroke="rgba(244,201,93,0.3)" strokeWidth="0.8" />
          })}
          <text x="60" y="36" textAnchor="middle" fill="#F4C95D" fontSize="16"
            fontFamily="Cormorant Garamond" fontStyle="italic">G</text>
          <text x="60" y="50" textAnchor="middle" fill="#FF9EC4" fontSize="11"
            fontFamily="Cormorant Garamond">&amp; N</text>
        </svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        style={{
          fontFamily: 'Pinyon Script, cursive',
          fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
          color: 'var(--ivory)',
          marginBottom: '0.5rem',
        }}
      >
        {WEDDING.groom} &amp; {WEDDING.bride}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{
          fontFamily: 'Jost', fontWeight: 300,
          fontSize: '0.7rem', letterSpacing: '0.3em',
          color: 'var(--gold)', textTransform: 'uppercase',
          marginBottom: '2rem',
        }}
      >
        August 15–16, 2026
      </motion.p>

      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ fontSize: '1.2rem', marginBottom: '2rem' }}
      >
        🌸
      </motion.div>

      <p style={{
        fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
        fontSize: '0.85rem', color: 'rgba(250,245,239,0.3)',
      }}>
        "And they lived happily ever after."
      </p>
    </footer>
  )
}
