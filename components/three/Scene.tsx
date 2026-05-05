"use client"

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Preload } from '@react-three/drei'
import { Globe3D } from './Globe3D'
import { FloatingParticles } from './FloatingParticles'

export function Scene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00d4aa" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#006994" />
          <spotLight
            position={[5, 5, 5]}
            angle={0.3}
            penumbra={1}
            intensity={2}
            color="#00d4aa"
          />
          
          <Globe3D />
          <FloatingParticles count={300} type="leaves" />
          
          <Environment preset="night" />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}