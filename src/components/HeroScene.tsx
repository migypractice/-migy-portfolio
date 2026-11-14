import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils, type Group } from 'three'

function Orbital() {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 }
    }
    addEventListener('pointermove', onMove, { passive: true })
    return () => removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    g.rotation.y += dt * 0.18
    g.rotation.x = MathUtils.lerp(g.rotation.x, pointer.current.y * 0.5, 0.04)
    g.rotation.z = MathUtils.lerp(g.rotation.z, -pointer.current.x * 0.4, 0.04)
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial color="#4D9FFF" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[2.6, 0.01, 8, 160]} />
        <meshBasicMaterial color="#8B7CFF" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[Math.PI / 1.6, -0.5, 0.4]}>
        <torusGeometry args={[2.9, 0.01, 8, 160]} />
        <meshBasicMaterial color="#4D9FFF" transparent opacity={0.45} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.cos(i * 2.1) * 2.6, 0.15 * i, Math.sin(i * 2.1) * 2.6]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#F5F7FA" emissive="#4D9FFF" emissiveIntensity={1.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#4D9FFF" />
      <pointLight position={[-4, -3, 2]} intensity={20} color="#8B7CFF" />
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        <Orbital />
      </Float>
    </Canvas>
  )
}
