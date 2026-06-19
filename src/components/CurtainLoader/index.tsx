import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WEDDING } from '../../utils/config'

export default function CurtainLoader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'intro' | 'opening' | 'done'>('intro')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('opening'), 2200)
    const t2 = setTimeout(() => { setPhase('done'); onComplete() }, 4400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <div className="curtain-wrap">
          {/* Left curtain */}
          <motion.div
            className="curtain-panel curtain-left"
            initial={{ x: 0 }}
            animate={phase === 'opening' ? { x: '-102%' } : { x: 0 }}
            transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="curtain-fold" style={{ left: '18%' }} />
            <div className="curtain-fold" style={{ left: '40%' }} />
            <div className="curtain-fold" style={{ left: '62%' }} />
            <div className="curtain-fold" style={{ left: '84%' }} />
            {/* Tassel */}
            <div style={{
              position: 'absolute', right: 8, top: '45%',
              width: 10, height: 60,
              background: 'linear-gradient(180deg, #F4C95D, #B8862E)',
              borderRadius: 6,
              boxShadow: '0 0 14px rgba(244,201,93,0.5)',
            }} />
          </motion.div>

          {/* Right curtain */}
          <motion.div
            className="curtain-panel curtain-right"
            initial={{ x: 0 }}
            animate={phase === 'opening' ? { x: '102%' } : { x: 0 }}
            transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="curtain-fold" style={{ left: '16%' }} />
            <div className="curtain-fold" style={{ left: '38%' }} />
            <div className="curtain-fold" style={{ left: '60%' }} />
            <div className="curtain-fold" style={{ left: '82%' }} />
            <div style={{
              position: 'absolute', left: 8, top: '45%',
              width: 10, height: 60,
              background: 'linear-gradient(180deg, #F4C95D, #B8862E)',
              borderRadius: 6,
              boxShadow: '0 0 14px rgba(244,201,93,0.5)',
            }} />
          </motion.div>

          {/* Center monogram intro */}
          <AnimatePresence>
            {phase === 'intro' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 1 }}
                style={{
                  position: 'absolute', inset: 0, zIndex: 2,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                {/* Ornate ring */}
                <motion.svg
                  viewBox="0 0 200 200" width="170" height="170"
                  initial={{ rotate: -20, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.4 }}
                >
                  <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(244,201,93,0.35)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(244,201,93,0.2)" strokeWidth="0.6" />
                  {[...Array(24)].map((_, i) => {
                    const a = (i / 24) * Math.PI * 2
                    return <line key={i}
                      x1={100 + Math.cos(a) * 72} y1={100 + Math.sin(a) * 72}
                      x2={100 + Math.cos(a) * 80} y2={100 + Math.sin(a) * 80}
                      stroke="rgba(244,201,93,0.4)" strokeWidth="1" />
                  })}
                </motion.svg>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 1 }}
                  style={{ marginTop: -135, textAlign: 'center' }}
                >
                  <div style={{
                    fontFamily: 'Tangerine, cursive', fontWeight: 700,
                    fontSize: '5rem', lineHeight: 0.8,
                    color: '#F4C95D',
                    textShadow: '0 0 30px rgba(244,201,93,0.6)',
                  }}>
                    {WEDDING.initial_groom}<span style={{ fontSize: '3rem' }}>&amp;</span>{WEDDING.initial_bride}
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.6em' }}
                  animate={{ opacity: 1, letterSpacing: '0.45em' }}
                  transition={{ delay: 1, duration: 1.2 }}
                  className="font-label"
                  style={{ fontSize: '0.7rem', color: 'rgba(255,232,163,0.8)', marginTop: '4.5rem' }}
                >
                  The Wedding Of
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4, duration: 1 }}
                  style={{
                    fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                    fontSize: '1.4rem', color: 'var(--ivory)', marginTop: '0.8rem',
                  }}
                >
                  {WEDDING.groom} &amp; {WEDDING.bride}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  )
}
