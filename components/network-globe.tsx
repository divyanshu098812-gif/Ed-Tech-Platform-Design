'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function fibonacciSphere(count: number, radius: number) {
  const pts: THREE.Vector3[] = []
  const offset = 2 / count
  const increment = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2
    const r = Math.sqrt(1 - y * y)
    const phi = i * increment
    pts.push(
      new THREE.Vector3(
        Math.cos(phi) * r * radius,
        y * radius,
        Math.sin(phi) * r * radius,
      ),
    )
  }
  return pts
}

function Globe() {
  const group = useRef<THREE.Group>(null)
  const radius = 2

  const { nodes, linePositions } = useMemo(() => {
    const nodes = fibonacciSphere(120, radius)
    const positions: number[] = []
    // connect each node to a few nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      let connections = 0
      for (let j = i + 1; j < nodes.length && connections < 2; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 0.85) {
          positions.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z,
          )
          connections++
        }
      }
    }
    return {
      nodes,
      linePositions: new Float32Array(positions),
    }
  }, [])

  const pointPositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3)
    nodes.forEach((n, i) => {
      arr[i * 3] = n.x
      arr[i * 3 + 1] = n.y
      arr[i * 3 + 2] = n.z
    })
    return arr
  }, [nodes])

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16
      group.current.rotation.x = 0.35
    }
  })

  return (
    <group ref={group}>
      {/* wireframe sphere */}
      <mesh>
        <sphereGeometry args={[radius * 0.99, 32, 32]} />
        <meshBasicMaterial
          color="#1c2c4d"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
      {/* connecting lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.45} />
      </lineSegments>
      {/* nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pointPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#60d6ff"
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>
    </group>
  )
}

export default function NetworkGlobe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={1} />
      <Globe />
    </Canvas>
  )
}
