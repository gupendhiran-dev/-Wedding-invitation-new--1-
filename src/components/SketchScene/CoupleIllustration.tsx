import { motion, MotionValue } from 'framer-motion'

interface CoupleProps {
  groomX: MotionValue<number>
  brideX: MotionValue<number>
  jumpY: MotionValue<number>
  isInView: boolean
}

/* Cute, smooth chibi-style bride & groom that walk in and join hands.
   Soft rounded shapes, gentle gradients, warm friendly faces. */
export default function CoupleIllustration({ groomX, brideX, jumpY, isInView }: CoupleProps) {
  return (
    <svg viewBox="0 0 760 460" style={{ width: '100%', overflow: 'visible' }}>
      <defs>
        <radialGradient id="skin" cx="42%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFE2C4" />
          <stop offset="100%" stopColor="#F6C7A0" />
        </radialGradient>
        <linearGradient id="gown" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FFF4F8" />
          <stop offset="100%" stopColor="#FBE3EC" />
        </linearGradient>
        <linearGradient id="suit" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3A3357" />
          <stop offset="100%" stopColor="#241E3C" />
        </linearGradient>
        <linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3320" />
          <stop offset="100%" stopColor="#2E1F12" />
        </linearGradient>
        <linearGradient id="hairB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B4226" />
          <stop offset="100%" stopColor="#4A2C16" />
        </linearGradient>
        <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFE8A3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft floor glow */}
      <ellipse cx="380" cy="410" rx="240" ry="34" fill="url(#floorGlow)" />

      {/* ============ GROOM (left) ============ */}
      <motion.g style={{ x: groomX, y: jumpY }}>
        <g transform="translate(210,90)">
          {/* shadow */}
          <ellipse cx="55" cy="300" rx="58" ry="11" fill="#000" opacity="0.12" />

          {/* legs (rounded) */}
          <motion.g animate={isInView ? { rotate: [0, 1.5, 0] } : {}} transition={{ duration: 2.2, repeat: Infinity }} style={{ transformOrigin: '55px 215px' }}>
            <rect x="34" y="212" width="20" height="80" rx="10" fill="#221C39" />
            <rect x="60" y="212" width="20" height="80" rx="10" fill="#221C39" />
            <ellipse cx="44" cy="296" rx="15" ry="7" fill="#16122A" />
            <ellipse cx="70" cy="296" rx="15" ry="7" fill="#16122A" />
          </motion.g>

          {/* body — soft rounded suit */}
          <path d="M18 150 Q18 118 57 112 Q96 118 96 150 L100 220 Q57 234 14 220 Z" fill="url(#suit)" />
          {/* shirt V */}
          <path d="M45 118 L57 150 L69 118 L62 113 L57 128 L52 113 Z" fill="#FFFCF6" />
          {/* bow tie */}
          <path d="M50 126 Q57 122 57 130 Q57 122 64 126 Q64 134 57 130 Q57 134 50 134 Z" fill="#FF6FA5" />
          <circle cx="57" cy="130" r="2.6" fill="#F4C95D" />
          {/* lapels */}
          <path d="M38 120 L55 156 L46 164 L28 128 Z" fill="#2C2548" />
          <path d="M76 120 L59 156 L68 164 L86 128 Z" fill="#2C2548" />
          {/* buttons */}
          <circle cx="57" cy="172" r="2.4" fill="#F4C95D" />
          <circle cx="57" cy="188" r="2.4" fill="#F4C95D" />
          {/* pocket square */}
          <path d="M76 150 l8 0 -4 7 z" fill="#FF9EC4" />

          {/* left arm relaxed */}
          <motion.path d="M20 150 Q4 172 12 205 Q15 214 24 209 Q18 178 30 156 Z" fill="url(#suit)"
            animate={isInView ? { rotate: [0, -2.5, 0] } : {}} style={{ transformOrigin: '20px 150px' }}
            transition={{ duration: 2.4, repeat: Infinity }} />
          <circle cx="20" cy="208" r="8.5" fill="url(#skin)" />

          {/* RIGHT arm reaches toward bride */}
          <motion.g style={{ transformOrigin: '94px 162px' }}
            animate={isInView ? { rotate: [30, 6, 6] } : { rotate: 30 }}
            transition={{ duration: 1.8, delay: 0.5, ease: 'easeOut' }}
          >
            <path d="M92 158 Q140 162 185 172 Q210 178 226 184" stroke="url(#suit)" strokeWidth="20" strokeLinecap="round" fill="none" />
            <motion.circle cx="226" cy="184" r="11" fill="url(#skin)"
              animate={isInView ? { scale: [1, 1.18, 1] } : {}} transition={{ duration: 0.7, delay: 2.3 }} style={{ transformOrigin: '226px 184px' }} />
          </motion.g>

          {/* neck */}
          <rect x="49" y="92" width="16" height="22" rx="7" fill="url(#skin)" />

          {/* head — big round cute */}
          <circle cx="57" cy="62" r="36" fill="url(#skin)" />
          {/* ears */}
          <circle cx="22" cy="64" r="6" fill="url(#skin)" />
          <circle cx="92" cy="64" r="6" fill="url(#skin)" />
          {/* hair — neat rounded */}
          <path d="M21 58 Q16 20 57 18 Q98 20 93 58 Q90 38 78 34 Q70 24 57 26 Q44 24 36 34 Q24 38 21 58 Z" fill="url(#hairG)" />
          <path d="M40 30 Q57 22 74 30 Q66 36 57 35 Q48 36 40 30 Z" fill="#5C4129" opacity="0.6" />

          {/* eyes (blink) */}
          <motion.g animate={isInView ? { scaleY: [1, 0.12, 1] } : {}} transition={{ duration: 0.25, repeat: Infinity, repeatDelay: 3 }} style={{ transformOrigin: '57px 60px' }}>
            <ellipse cx="44" cy="60" rx="3.4" ry="4.4" fill="#2B1B12" />
            <ellipse cx="70" cy="60" rx="3.4" ry="4.4" fill="#2B1B12" />
            <circle cx="45.2" cy="58.5" r="1.1" fill="#fff" />
            <circle cx="71.2" cy="58.5" r="1.1" fill="#fff" />
          </motion.g>
          {/* brows */}
          <path d="M39 51 Q44 48 49 51" stroke="#2B1B12" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M65 51 Q70 48 75 51" stroke="#2B1B12" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* smile */}
          <path d="M46 72 Q57 82 68 72" stroke="#B5572E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* blush */}
          <circle cx="38" cy="69" r="5" fill="#FF9EC4" opacity="0.45" />
          <circle cx="76" cy="69" r="5" fill="#FF9EC4" opacity="0.45" />
        </g>
      </motion.g>

      {/* ============ BRIDE (right) ============ */}
      <motion.g style={{ x: brideX, y: jumpY }}>
        <g transform="translate(440,72)">
          {/* shadow */}
          <ellipse cx="78" cy="320" rx="76" ry="11" fill="#000" opacity="0.12" />

          {/* flowing gown */}
          <path d="M48 188 Q24 250 14 305 Q12 320 40 326 Q78 333 116 326 Q144 320 142 305 Q132 250 108 188 Z" fill="url(#gown)" stroke="#F3D9E4" strokeWidth="1" />
          {/* gown shimmer folds */}
          <path d="M58 206 Q50 260 42 308" stroke="#F3D9E4" strokeWidth="1.4" fill="none" opacity="0.7" />
          <path d="M78 200 Q78 258 78 318" stroke="#F3D9E4" strokeWidth="1.4" fill="none" opacity="0.7" />
          <path d="M98 206 Q106 260 114 308" stroke="#F3D9E4" strokeWidth="1.4" fill="none" opacity="0.7" />
          {/* gown sparkle dots */}
          <circle cx="60" cy="250" r="1.5" fill="#F4C95D" opacity="0.7" />
          <circle cx="96" cy="270" r="1.5" fill="#FF9EC4" opacity="0.7" />
          <circle cx="78" cy="300" r="1.5" fill="#C9A7F5" opacity="0.7" />

          {/* bodice */}
          <path d="M50 142 Q50 116 78 110 Q106 116 106 142 L110 190 Q78 202 46 190 Z" fill="#FFFFFF" stroke="#F3D9E4" strokeWidth="1" />
          {/* sweetheart neckline */}
          <path d="M62 120 Q78 112 94 120 Q94 130 78 136 Q62 130 62 120 Z" fill="#FFF0F5" />
          {/* waist sash */}
          <path d="M50 168 Q78 176 106 168 L106 176 Q78 184 50 176 Z" fill="#FF9EC4" opacity="0.55" />

          {/* LEFT arm reaches toward groom */}
          <motion.g style={{ transformOrigin: '50px 160px' }}
            animate={isInView ? { rotate: [-30, -6, -6] } : { rotate: -30 }}
            transition={{ duration: 1.8, delay: 0.5, ease: 'easeOut' }}
          >
            <path d="M52 156 Q6 162 -34 172 Q-58 178 -74 184" stroke="url(#skin)" strokeWidth="15" strokeLinecap="round" fill="none" />
            <motion.circle cx="-74" cy="184" r="10" fill="url(#skin)"
              animate={isInView ? { scale: [1, 1.18, 1] } : {}} transition={{ duration: 0.7, delay: 2.3 }} style={{ transformOrigin: '-74px 184px' }} />
          </motion.g>

          {/* RIGHT arm raised with bouquet */}
          <motion.g style={{ transformOrigin: '104px 156px' }}
            animate={isInView ? { rotate: [0, -7, 0] } : {}}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            <path d="M104 152 Q130 124 140 92 Q142 82 150 80" stroke="url(#skin)" strokeWidth="14" strokeLinecap="round" fill="none" />
            <circle cx="150" cy="78" r="9" fill="url(#skin)" />
            {/* bouquet cluster */}
            <g transform="translate(150,64)">
              <circle cx="-5" cy="2" r="7" fill="#FF9EC4" />
              <circle cx="5" cy="2" r="7" fill="#FFB88C" />
              <circle cx="0" cy="-6" r="7" fill="#FFE8A3" />
              <circle cx="-2" cy="8" r="6" fill="#C9A7F5" />
              <circle cx="6" cy="9" r="5" fill="#FF6FA5" />
              <circle cx="0" cy="1" r="3" fill="#F4C95D" />
              {/* leaves */}
              <path d="M-10 6 Q-16 10 -12 14" stroke="#9BC49A" strokeWidth="2" fill="none" />
              <path d="M11 7 Q17 11 13 15" stroke="#9BC49A" strokeWidth="2" fill="none" />
            </g>
          </motion.g>

          {/* neck */}
          <rect x="70" y="98" width="16" height="22" rx="7" fill="url(#skin)" />

          {/* head — big round cute */}
          <circle cx="78" cy="68" r="35" fill="url(#skin)" />
          {/* ears */}
          <circle cx="44" cy="70" r="5.5" fill="url(#skin)" />
          <circle cx="112" cy="70" r="5.5" fill="url(#skin)" />

          {/* long flowing hair behind */}
          <path d="M44 64 Q40 24 78 20 Q116 24 112 64 Q116 110 104 142 Q100 108 102 70 Q100 44 78 42 Q56 44 54 70 Q56 108 52 142 Q40 110 44 64 Z" fill="url(#hairB)" />
          {/* veil sheer */}
          <path d="M48 46 Q44 14 78 8 Q112 14 108 46 Q112 90 100 120 Q104 78 96 52 Q88 28 78 27 Q68 28 60 52 Q52 78 56 120 Q44 90 48 46 Z" fill="#FFFFFF" opacity="0.3" />
          {/* front fringe */}
          <path d="M48 60 Q50 34 78 32 Q106 34 108 60 Q100 44 78 44 Q56 44 48 60 Z" fill="url(#hairB)" />

          {/* eyes (blink) */}
          <motion.g animate={isInView ? { scaleY: [1, 0.12, 1] } : {}} transition={{ duration: 0.25, repeat: Infinity, repeatDelay: 3.5 }} style={{ transformOrigin: '78px 66px' }}>
            <ellipse cx="65" cy="66" rx="3.4" ry="4.6" fill="#2B1B12" />
            <ellipse cx="91" cy="66" rx="3.4" ry="4.6" fill="#2B1B12" />
            <circle cx="66.2" cy="64.3" r="1.1" fill="#fff" />
            <circle cx="92.2" cy="64.3" r="1.1" fill="#fff" />
          </motion.g>
          {/* lashes */}
          <path d="M61 62 Q64 60 67 61" stroke="#2B1B12" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M89 61 Q92 60 95 62" stroke="#2B1B12" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* brows */}
          <path d="M60 56 Q65 53 70 56" stroke="#3A2415" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M86 56 Q91 53 96 56" stroke="#3A2415" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* lips */}
          <path d="M70 80 Q78 87 86 80 Q78 83 70 80 Z" fill="#E8568A" />
          {/* blush */}
          <circle cx="58" cy="76" r="5" fill="#FF6FA5" opacity="0.4" />
          <circle cx="98" cy="76" r="5" fill="#FF6FA5" opacity="0.4" />
          {/* tiara */}
          <path d="M58 44 L64 33 L71 42 L78 30 L85 42 L92 33 L98 44" stroke="#F4C95D" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="78" cy="30" r="2.6" fill="#FFE8A3" />
          <circle cx="64" cy="33" r="1.6" fill="#FFE8A3" />
          <circle cx="92" cy="33" r="1.6" fill="#FFE8A3" />
        </g>
      </motion.g>

      {/* sparkle between hands when joined */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: [0, 1, 0.6] } : {}}
        transition={{ delay: 2.4, duration: 1 }}
      >
        <circle cx="380" cy="266" r="5" fill="#FFE8A3" />
        {[...Array(6)].map((_, i) => {
          const a = (i / 6) * Math.PI * 2
          return <line key={i}
            x1={380 + Math.cos(a) * 8} y1={266 + Math.sin(a) * 8}
            x2={380 + Math.cos(a) * 16} y2={266 + Math.sin(a) * 16}
            stroke="#F4C95D" strokeWidth="1.5" strokeLinecap="round" />
        })}
      </motion.g>
    </svg>
  )
}
