import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// ---- Sprite texture generators (fixes the "square particle" problem) ----
function makeCircleTexture(): THREE.Texture {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.4, 'rgba(255,255,255,0.8)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.fill()
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function makeHeartTexture(): THREE.Texture {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.save()
  ctx.translate(size / 2, size / 2 + 4)
  ctx.scale(1.6, 1.6)
  // soft glow
  ctx.shadowColor = 'rgba(255,255,255,0.9)'
  ctx.shadowBlur = 8
  ctx.fillStyle = 'rgba(255,255,255,1)'
  ctx.beginPath()
  // heart path
  ctx.moveTo(0, 6)
  ctx.bezierCurveTo(-2, 2, -10, 2, -10, -4)
  ctx.bezierCurveTo(-10, -10, -4, -11, 0, -5)
  ctx.bezierCurveTo(4, -11, 10, -10, 10, -4)
  ctx.bezierCurveTo(10, 2, 2, 2, 0, 6)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

interface ShapeLayerProps {
  count: number
  radius: number
  color: string
  speed: number
  size: number
  depth?: number
  texture: THREE.Texture
  heartShape?: boolean
}

function ShapeLayer({ count, radius, color, speed, size, depth = 0, texture, heartShape }: ShapeLayerProps) {
  const mesh = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      if (heartShape) {
        // arrange along a parametric heart curve for the foreground layers
        const t = Math.random() * Math.PI * 2
        const js = 0.7 + Math.random() * 0.6
        const hx = 16 * Math.pow(Math.sin(t), 3) * 0.06 * js * radius
        const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.06 * js * radius
        positions[i * 3] = hx + (Math.random() - 0.5) * 0.5
        positions[i * 3 + 1] = hy + (Math.random() - 0.5) * 0.5
        positions[i * 3 + 2] = (Math.random() - 0.5) * radius * 1.4 + depth
      } else {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = radius * (0.4 + Math.random() * 0.6)
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = r * Math.cos(phi) + depth
      }
    }
    return positions
  }, [count, radius, depth, heartShape])

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * speed
    mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.08
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.03
    mesh.current.scale.set(s, s, s)
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        map={texture}
        sizeAttenuation
        transparent
        opacity={0.9}
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function MouseParallax() {
  const { camera } = useThree()
  useFrame((state) => {
    const mouse = state.mouse
    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.02
    camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.02
    camera.lookAt(0, 0, 0)
  })
  return null
}

interface ParticleGalaxyProps {
  style?: React.CSSProperties
  className?: string
  variant?: 'hearts' | 'mixed' | 'sparkle'
}

export default function ParticleGalaxy({ style, className }: ParticleGalaxyProps) {
  const circleTex = useMemo(() => makeCircleTexture(), [])
  const heartTex = useMemo(() => makeHeartTexture(), [])

  return (
    <Canvas
      className={className}
      style={style}
      camera={{ position: [0, 0, 9], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.6} />
      <MouseParallax />

      {/* Round sparkle dust (deep background) */}
      <ShapeLayer count={500} radius={9} color="#FFE8A3" speed={0.012} size={0.10} depth={-2} texture={circleTex} />
      <ShapeLayer count={350} radius={7} color="#E0C3FC" speed={0.018} size={0.08} depth={1.5} texture={circleTex} />

      {/* Heart constellations (foreground, depth-layered) */}
      <ShapeLayer count={260} radius={3.2} color="#F4C95D" speed={0.03} size={0.22} depth={0} texture={heartTex} heartShape />
      <ShapeLayer count={220} radius={2.6} color="#FF6FA5" speed={-0.025} size={0.20} depth={-1} texture={heartTex} heartShape />
      <ShapeLayer count={180} radius={4.1} color="#C9A7F5" speed={0.02} size={0.18} depth={1.2} texture={heartTex} heartShape />
      <ShapeLayer count={120} radius={2} color="#FFB88C" speed={0.04} size={0.24} depth={-0.5} texture={heartTex} heartShape />
    </Canvas>
  )
}
