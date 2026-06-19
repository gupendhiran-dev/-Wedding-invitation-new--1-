import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const stories = [
  {
    id: 1,
    chapter: 'Chapter I',
    title: 'Where We Met',
    caption: 'A chance encounter that changed everything forever',
    img: 'https://picsum.photos/seed/wedding1/600/800',
    color: '#F4C95D',
    align: 'left',
  },
  {
    id: 2,
    chapter: 'Chapter II',
    title: 'Our First Adventure',
    caption: 'Wandering together, discovering the world anew',
    img: 'https://picsum.photos/seed/wedding2/600/800',
    color: '#FF9EC4',
    align: 'right',
  },
  {
    id: 3,
    chapter: 'Chapter III',
    title: 'A Moment of Joy',
    caption: 'Laughter, warmth, and the simple magic of togetherness',
    img: 'https://picsum.photos/seed/wedding3/600/800',
    color: '#C9A7F5',
    align: 'left',
  },
  {
    id: 4,
    chapter: 'Chapter IV',
    title: 'Our Favourite Memory',
    caption: 'The moments we keep closest to our hearts',
    img: 'https://picsum.photos/seed/wedding4/600/800',
    color: '#FFB88C',
    align: 'right',
  },
  {
    id: 5,
    chapter: 'Chapter V',
    title: 'Forever Starts Here',
    caption: 'And so begins our greatest story yet',
    img: 'https://picsum.photos/seed/wedding5/600/800',
    color: '#F4C95D',
    align: 'center',
  },
]

function StoryCard({ story, index }: { story: typeof stories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  const isLeft = story.align === 'left'
  const isCenter = story.align === 'center'

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        x: isCenter ? 0 : isLeft ? -80 : 80,
        y: 40,
      }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
      style={{
        display: 'flex',
        flexDirection: isCenter ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: isCenter ? 'center' : isLeft ? 'flex-start' : 'flex-end',
        gap: '2rem',
        marginBottom: '6rem',
        padding: '0 1rem',
      }}
    >
      {/* Text side (left stories) */}
      {!isCenter && isLeft && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ flex: 1, maxWidth: 320, textAlign: 'right' }}
        >
          <p style={{
            fontFamily: 'Jost', fontWeight: 300,
            fontSize: '0.65rem', letterSpacing: '0.3em',
            color: story.color, textTransform: 'uppercase', marginBottom: '0.5rem'
          }}>
            {story.chapter}
          </p>
          <h3 style={{
            fontFamily: 'Cormorant Garamond',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 300, color: 'var(--ivory)',
            marginBottom: '0.8rem', lineHeight: 1.2
          }}>
            {story.title}
          </h3>
          <p style={{
            fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
            fontSize: '1rem', color: 'rgba(250,245,239,0.6)', lineHeight: 1.7
          }}>
            {story.caption}
          </p>
          <div style={{
            width: 40, height: 1,
            background: `linear-gradient(90deg, transparent, ${story.color})`,
            marginLeft: 'auto', marginTop: '1rem'
          }} />
        </motion.div>
      )}

      {/* Photo frame */}
      <motion.div
        whileHover={{ scale: 1.03, rotateY: 3, rotateX: -2 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          position: 'relative',
          width: isCenter ? 'min(380px, 80vw)' : 'min(280px, 45vw)',
          flexShrink: 0,
          transformStyle: 'preserve-3d',
          perspective: 1000,
        }}
      >
        {/* Glow aura */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration: 3 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: -20,
            borderRadius: 12,
            background: `radial-gradient(ellipse, ${story.color}30, transparent 70%)`,
            zIndex: 0,
            filter: 'blur(15px)',
          }}
        />

        {/* Photo */}
        <div style={{
          position: 'relative', zIndex: 1,
          borderRadius: 8,
          overflow: 'hidden',
          border: `1px solid ${story.color}50`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.7), 0 0 30px ${story.color}20`,
        }}>
          {/* Watercolor overlay */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
            background: `linear-gradient(135deg, ${story.color}10 0%, transparent 40%, rgba(13,10,18,0.3) 100%)`,
            mixBlendMode: 'overlay',
          }} />

          <img
            src={story.img}
            alt={story.title}
            style={{
              width: '100%',
              aspectRatio: '3/4',
              objectFit: 'cover',
              display: 'block',
              filter: 'saturate(0.85) contrast(1.05)',
            }}
          />

          {/* Bottom caption overlay */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 3,
            background: 'linear-gradient(transparent, rgba(13,10,18,0.9))',
            padding: '2rem 1rem 1rem',
          }}>
            {isCenter && (
              <>
                <p style={{
                  fontFamily: 'Jost', fontWeight: 300,
                  fontSize: '0.6rem', letterSpacing: '0.3em',
                  color: story.color, textTransform: 'uppercase', marginBottom: '0.3rem'
                }}>
                  {story.chapter}
                </p>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond', fontSize: '1.4rem',
                  fontWeight: 300, color: 'var(--ivory)', marginBottom: '0.3rem'
                }}>
                  {story.title}
                </h3>
                <p style={{
                  fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
                  fontSize: '0.85rem', color: 'rgba(250,245,239,0.6)'
                }}>
                  {story.caption}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Corner ornaments */}
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => {
          const isT = corner.includes('top')
          const isL = corner.includes('left')
          return (
            <svg
              key={corner}
              viewBox="0 0 20 20"
              style={{
                position: 'absolute', zIndex: 3,
                width: 20, height: 20,
                top: isT ? -2 : 'auto', bottom: !isT ? -2 : 'auto',
                left: isL ? -2 : 'auto', right: !isL ? -2 : 'auto',
                transform: `rotate(${isT && isL ? 0 : isT ? 90 : isL ? 270 : 180}deg)`,
              }}
            >
              <path d="M2 2 L2 8 M2 2 L8 2" stroke={story.color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          )
        })}
      </motion.div>

      {/* Text side (right stories) */}
      {!isCenter && !isLeft && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ flex: 1, maxWidth: 320, textAlign: 'left' }}
        >
          <p style={{
            fontFamily: 'Jost', fontWeight: 300,
            fontSize: '0.65rem', letterSpacing: '0.3em',
            color: story.color, textTransform: 'uppercase', marginBottom: '0.5rem'
          }}>
            {story.chapter}
          </p>
          <h3 style={{
            fontFamily: 'Cormorant Garamond',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 300, color: 'var(--ivory)',
            marginBottom: '0.8rem', lineHeight: 1.2
          }}>
            {story.title}
          </h3>
          <p style={{
            fontFamily: 'Cormorant Garamond', fontStyle: 'italic',
            fontSize: '1rem', color: 'rgba(250,245,239,0.6)', lineHeight: 1.7
          }}>
            {story.caption}
          </p>
          <div style={{
            width: 40, height: 1,
            background: `linear-gradient(90deg, ${story.color}, transparent)`,
            marginTop: '1rem'
          }} />
        </motion.div>
      )}
    </motion.div>
  )
}

export default function OurStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const particleY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section
      ref={containerRef}
      style={{
        background: 'linear-gradient(180deg, #1A0F2E 0%, #3D1F4D 30%, #6B2D5C 70%, #1A0F2E 100%)',
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating particle dots */}
      <motion.div style={{ y: particleY, position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
            transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
            style={{
              position: 'absolute',
              width: 2 + Math.random() * 3,
              height: 2 + Math.random() * 3,
              borderRadius: '50%',
              background: i % 3 === 0 ? '#F4C95D' : i % 3 === 1 ? '#FF9EC4' : '#C9A7F5',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </motion.div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '5rem', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontFamily: 'Jost', fontWeight: 300,
          fontSize: '0.75rem', letterSpacing: '0.4em',
          color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.8rem'
        }}>
          Our Love Story
        </p>
        <h2 style={{
          fontFamily: 'Pinyon Script, cursive',
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          color: 'var(--ivory)',
          textShadow: '0 0 30px rgba(244,201,93,0.4)',
        }}>
          Written in the Stars
        </h2>
        <div className="ornament-divider" style={{ maxWidth: 300, margin: '1.5rem auto 0' }}>
          <span style={{ fontSize: '0.8rem' }}>✦</span>
        </div>
      </motion.div>

      {/* Story cards */}
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Vertical thread line */}
        <div style={{
          position: 'absolute',
          left: '50%', top: 0, bottom: 0,
          width: 1,
          background: 'linear-gradient(180deg, transparent, rgba(244,201,93,0.4) 20%, rgba(244,201,93,0.4) 80%, transparent)',
          transform: 'translateX(-50%)',
          zIndex: 0,
        }} />

        {stories.map((story, index) => (
          <StoryCard key={story.id} story={story} index={index} />
        ))}
      </div>
    </section>
  )
}
