"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, useTexture, Float, Trail } from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '@/hooks/useMousePosition'

export function Globe3D() {
  const globeRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)
  const mousePosition = useMousePosition()

  // Create custom shader material for the globe
  const globeMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        colorA: { value: new THREE.Color('#00d4aa') },
        colorB: { value: new THREE.Color('#006994') },
        colorC: { value: new THREE.Color('#228b22') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        uniform float time;
        
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          
          vec3 pos = position;
          float displacement = sin(pos.x * 10.0 + time) * 0.02;
          displacement += sin(pos.y * 8.0 + time * 0.5) * 0.02;
          pos += normal * displacement;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 colorA;
        uniform vec3 colorB;
        uniform vec3 colorC;
        uniform float time;
        
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        void main() {
          // Create organic pattern
          float pattern = sin(vUv.x * 20.0 + time * 0.5) * 0.5 + 0.5;
          pattern *= sin(vUv.y * 15.0 + time * 0.3) * 0.5 + 0.5;
          
          // Fresnel effect
          vec3 viewDirection = normalize(cameraPosition - vPosition);
          float fresnel = pow(1.0 - dot(viewDirection, vNormal), 2.0);
          
          // Mix colors based on position and pattern
          vec3 color = mix(colorA, colorB, pattern);
          color = mix(color, colorC, fresnel * 0.5);
          
          // Add glow at edges
          color += fresnel * colorA * 0.3;
          
          gl_FragColor = vec4(color, 0.9);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    })
  }, [])

  // Atmosphere shader
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color('#00d4aa') },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 4.0);
          gl_FragColor = vec4(glowColor, intensity * 0.5);
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (globeRef.current) {
      // Smooth rotation influenced by mouse
      globeRef.current.rotation.y = time * 0.1 + mousePosition.normalizedX * 0.3
      globeRef.current.rotation.x = Math.sin(time * 0.1) * 0.1 + mousePosition.normalizedY * 0.2
      
      // Update shader time
      ;(globeRef.current.material as THREE.ShaderMaterial).uniforms.time.value = time
    }
    
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = time * 0.05
    }
  })

  return (
    <Float
      speed={2}
      rotationIntensity={0.2}
      floatIntensity={0.5}
    >
      <group>
        {/* Main Globe */}
        <mesh ref={globeRef} material={globeMaterial}>
          <sphereGeometry args={[2, 64, 64]} />
        </mesh>
        
        {/* Atmosphere Glow */}
        <mesh ref={atmosphereRef} material={atmosphereMaterial} scale={1.15}>
          <sphereGeometry args={[2, 64, 64]} />
        </mesh>

        {/* Orbiting Particles */}
        <OrbitingParticles />
        
        {/* Grid Lines */}
        <GridLines />
      </group>
    </Float>
  )
}

function OrbitingParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  const count = 100

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      const r = 2.5 + Math.random() * 1
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      
      // Color gradient from cyan to green
      const t = Math.random()
      colors[i * 3] = 0 + t * 0.13
      colors[i * 3 + 1] = 0.83 - t * 0.28
      colors[i * 3 + 2] = 0.67 - t * 0.53
    }
    
    return [positions, colors]
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
      particlesRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1
    }
  })

  return (
    <points ref={particlesRef}>
    <bufferGeometry>
        <bufferAttribute
        attach="attributes-position"
        args={[positions, 3]}
        />
        <bufferAttribute
        attach="attributes-color"
        args={[colors, 3]}
        />
    </bufferGeometry>

    <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
    />
    </points>
  )
}

function GridLines() {
  const linesRef = useRef<THREE.LineSegments>(null)

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions: number[] = []
    
    // Latitude lines
    for (let lat = -80; lat <= 80; lat += 20) {
      const phi = (90 - lat) * (Math.PI / 180)
      for (let lon = 0; lon <= 360; lon += 5) {
        const theta = lon * (Math.PI / 180)
        const r = 2.02
        positions.push(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        )
      }
    }
    
    // Longitude lines
    for (let lon = 0; lon < 360; lon += 30) {
      const theta = lon * (Math.PI / 180)
      for (let lat = -90; lat <= 90; lat += 5) {
        const phi = (90 - lat) * (Math.PI / 180)
        const r = 2.02
        positions.push(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        )
      }
    }
    
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.getElapsedTime() * 0.1
    }
  })

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial color="#00d4aa" opacity={0.15} transparent />
    </lineSegments>
  )
}