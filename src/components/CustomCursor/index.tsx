import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const trailX = useMotionValue(-100)
  const trailY = useMotionValue(-100)

  const springX = useSpring(trailX, { stiffness: 80, damping: 20 })
  const springY = useSpring(trailY, { stiffness: 80, damping: 20 })

  const isHovering = useRef(false)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      trailX.set(e.clientX)
      trailY.set(e.clientY)
    }

    const handleEnter = () => { isHovering.current = true }
    const handleLeave = () => { isHovering.current = false }

    window.addEventListener('mousemove', moveCursor)
    document.querySelectorAll('a,button,input,textarea,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [cursorX, cursorY, trailX, trailY])

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'var(--gold)',
          boxShadow: '0 0 10px var(--gold)',
        }} />
      </motion.div>

      {/* Trail ring */}
      <motion.div
        className="custom-cursor"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(212, 175, 106, 0.5)',
          boxShadow: '0 0 15px rgba(212, 175, 106, 0.2)',
        }} />
      </motion.div>
    </>
  )
}
