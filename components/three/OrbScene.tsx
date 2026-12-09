"use client"

import { useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
} from "@react-three/drei"
import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import type { Area, Topping, ToppingShape } from "@/lib/palette"

export type OrbSceneProps = {
  orb: Area["orb"]
  /** changes when the area changes, so the pieces around the orb grow in again */
  sceneKey: string
  active: boolean
  reducedMotion: boolean
  onReady?: () => void
}

// The glossy orb at the heart of each hero, with small pieces orbiting it (adapted from the SN Foods demo).
// Small seeded random so the pieces land in the same place every time.
function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function easeOutBack(x: number) {
  const c1 = 1.4
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
}

function makeGeometry(shape: ToppingShape): THREE.BufferGeometry {
  switch (shape) {
    case "windows": // little browser windows / cards
      return new RoundedBoxGeometry(0.42, 0.28, 0.05, 3, 0.03)
    case "cubes":
      return new RoundedBoxGeometry(0.2, 0.2, 0.2, 3, 0.045)
    case "pills":
      return new THREE.CapsuleGeometry(0.06, 0.24, 4, 10)
    case "rings":
      return new THREE.TorusGeometry(0.12, 0.035, 12, 32)
    case "crumbs":
      return new THREE.DodecahedronGeometry(0.1, 0)
    case "drops":
    default:
      return new THREE.SphereGeometry(0.1, 20, 20)
  }
}

function ToppingCloud({
  topping,
  seed,
  motion,
}: {
  topping: Topping
  seed: number
  motion: number
}) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const grow = useRef(motion === 0 ? 1 : 0)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const geometry = useMemo(() => makeGeometry(topping.shape), [topping.shape])
  useEffect(() => () => geometry.dispose(), [geometry])

  const items = useMemo(() => {
    const rand = seeded(seed)
    return Array.from({ length: topping.count }, () => ({
      radius: 1.75 + rand() * 0.5,
      angle: rand() * Math.PI * 2,
      y: (rand() - 0.5) * 2.4,
      speed: 0.12 + rand() * 0.18,
      rx: rand() * Math.PI,
      ry: rand() * Math.PI,
      rz: rand() * Math.PI,
      spin: (rand() - 0.5) * 1.2,
      scale: 0.75 + rand() * 0.6,
      bob: rand() * Math.PI * 2,
      delay: rand() * 0.35,
    }))
  }, [seed, topping.count])

  useFrame((state, delta) => {
    if (!mesh.current) return
    grow.current = Math.min(1, grow.current + delta * 0.9)
    const t = state.clock.elapsedTime * motion
    for (let i = 0; i < items.length; i++) {
      const d = items[i]
      const local = Math.max(0, Math.min(1, (grow.current - d.delay) / 0.65))
      const a = d.angle + t * d.speed
      dummy.position.set(
        Math.cos(a) * d.radius,
        d.y + Math.sin(t * 0.9 + d.bob) * 0.12,
        Math.sin(a) * d.radius * 0.75
      )
      dummy.rotation.set(d.rx + t * d.spin, d.ry + t * d.spin * 0.6, d.rz)
      dummy.scale.setScalar(d.scale * Math.max(0, easeOutBack(local)))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, undefined, topping.count]}
      frustumCulled={false}
    >
      <meshPhysicalMaterial
        color={topping.color}
        roughness={topping.shape === "drops" || topping.shape === "rings" ? 0.15 : 0.4}
        clearcoat={topping.shape === "drops" || topping.shape === "rings" ? 1 : 0.4}
        clearcoatRoughness={0.2}
        sheen={0.4}
        sheenColor="#ffffff"
      />
    </instancedMesh>
  )
}

function Orb({ color, motion }: { color: string; motion: number }) {
  const material = useRef<ComponentRef<typeof MeshDistortMaterial>>(null)
  const target = useMemo(() => new THREE.Color(color), [color])
  // Keep the first colour stable so changes are eased, not snapped.
  const [initial] = useState(() => color)

  useFrame((_, delta) => {
    if (!material.current) return
    if (motion === 0) material.current.color.copy(target)
    else material.current.color.lerp(target, 1 - Math.exp(-delta * 3.5))
  })

  return (
    <mesh>
      <sphereGeometry args={[1.25, 160, 160]} />
      <MeshDistortMaterial
        ref={material}
        color={initial}
        distort={0.26}
        speed={1.4 * motion}
        roughness={0.32}
        metalness={0.02}
        clearcoat={0.5}
        clearcoatRoughness={0.3}
        sheen={0.2}
        sheenColor="#ffffff"
      />
    </mesh>
  )
}

function Rig({ children, motion }: { children: ReactNode; motion: number }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!group.current) return
    const k = 1 - Math.exp(-delta * 2.5)
    group.current.rotation.y +=
      (state.pointer.x * 0.45 * motion - group.current.rotation.y) * k
    group.current.rotation.x +=
      (-state.pointer.y * 0.25 * motion - group.current.rotation.x) * k
  })
  return <group ref={group}>{children}</group>
}

export default function OrbScene({
  orb,
  sceneKey,
  active,
  reducedMotion,
  onReady,
}: OrbSceneProps) {
  const motion = reducedMotion ? 0 : 1

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.7} />
      <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#ffd9a8" />

      <Rig motion={motion}>
        <Float
          speed={1.6 * motion}
          rotationIntensity={0.3 * motion}
          floatIntensity={0.6 * motion}
        >
          <Orb color={orb.color} motion={motion} />
        </Float>
        {orb.toppings.map((topping, i) => (
          <ToppingCloud
            key={`${sceneKey}-${i}`}
            topping={topping}
            seed={hash(`${sceneKey}-${i}`)}
            motion={motion}
          />
        ))}
      </Rig>

      <Environment resolution={256} frames={1} environmentIntensity={0.75}>
        <Lightformer
          form="circle"
          intensity={3}
          position={[0, 5, -4]}
          scale={6}
        />
        <Lightformer
          form="rect"
          intensity={2}
          position={[-5, 1, 2]}
          rotation-y={Math.PI / 2}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#ffe2b8"
          position={[5, -1, 2]}
          rotation-y={-Math.PI / 2}
          scale={[4, 2, 1]}
        />
      </Environment>
    </Canvas>
  )
}
