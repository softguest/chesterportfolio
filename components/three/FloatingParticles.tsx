"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMousePosition } from '@/hooks/useMousePosition'

interface FloatingParticlesProps {
  count?: number
  type?: 'leaves' | 'water' | 'earth'
}

export function FloatingParticles({ count = 500, type = 'leaves' }: FloatingParticlesProps) {
  const meshRef = useRef<THREE.Points>(null)
  const mousePosition = useMousePosition()

  const colors = useMemo(() => {
    switch (type) {
      case 'leaves':
        return ['#228b22', '#32cd32', '#00d4aa', '#90EE90']
      case 'water':
        return ['#006994', '#00d4aa', '#4169e1', '#00CED1']
      case 'earth':
        return ['#8b6914', '#D2691E', '#A0522D', '#CD853F']
      default:
        return ['#00d4aa', '#006994', '#228b22']
    }
  }, [type])

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const particleColors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const speeds = new Float32Array(count)
    const offsets = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Position
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30

      // Color
      const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)])
      particleColors[i * 3] = color.r
      particleColors[i * 3 + 1] = color.g
      particleColors[i * 3 + 2] = color.b

      // Size
      sizes[i] = Math.random() * 0.1 + 0.02

      // Animation properties
      speeds[i] = Math.random() * 0.5 + 0.2
      offsets[i] = Math.random() * Math.PI * 2
    }

    return { positions, colors: particleColors, sizes, speeds, offsets }
  }, [count, colors])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const speed = particles.speeds[i]
      const offset = particles.offsets[i]

      // Floating movement
      positions[i3 + 1] += Math.sin(time * speed + offset) * 0.002
      positions[i3] += Math.cos(time * speed * 0.5 + offset) * 0.001

      // Reset particles that go too far
      if (positions[i3 + 1] > 15) positions[i3 + 1] = -15
      if (positions[i3 + 1] < -15) positions[i3 + 1] = 15

      // Mouse interaction
      positions[i3] += mousePosition.normalizedX * 0.001
      positions[i3 + 1] += mousePosition.normalizedY * 0.001
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true
    meshRef.current.rotation.y = time * 0.02
  })

  return (
    <points ref={meshRef}>
    <bufferGeometry>
        <bufferAttribute
        attach="attributes-position"
        args={[particles.positions, 3]}
        />
        <bufferAttribute
        attach="attributes-color"
        args={[particles.colors, 3]}
        />
        <bufferAttribute
        attach="attributes-size"
        args={[particles.sizes, 1]}
        />
    </bufferGeometry>

    <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
    />
    </points>
  )
}