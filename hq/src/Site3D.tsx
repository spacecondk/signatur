import { Suspense, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

export type SiteZoneId = 1 | 2 | 3 | 4 | 5 | 6

type Site3DProps = {
  selectedZone: number
  onSelectZone: (id: number) => void
}

/** Layout in meters: X along hall length, Z across width. Origin = hall center. */
const ZONE_META: Record<
  SiteZoneId,
  { title: string; color: string; position: [number, number, number]; size: [number, number, number] }
> = {
  1: {
    title: 'Værksted',
    color: '#f05500',
    position: [-8.5, 2.4, 0],
    size: [21, 4.6, 9.2],
  },
  2: {
    title: 'Kontor',
    color: '#ff9e2a',
    position: [6.5, 2.1, -2.3],
    size: [7.5, 4.0, 4.4],
  },
  3: {
    title: 'Møde',
    color: '#d27843',
    position: [6.5, 2.1, 2.4],
    size: [7.5, 4.0, 4.0],
  },
  4: {
    title: 'Mission Ops',
    color: '#f05500',
    position: [14.2, 2.1, -2.0],
    size: [6.5, 4.0, 5.0],
  },
  5: {
    title: 'Teknik',
    color: '#9aa19f',
    position: [14.2, 2.1, 2.6],
    size: [6.5, 4.0, 3.6],
  },
  6: {
    title: 'Yard',
    color: '#bb5d27',
    position: [25.5, 0.12, 0],
    size: [9, 0.24, 14],
  },
}

function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6, 0, 0]} receiveShadow>
        <planeGeometry args={[78, 46]} />
        <meshStandardMaterial color="#121515" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4, 0.015, 0]} receiveShadow>
        <planeGeometry args={[56, 26]} />
        <meshStandardMaterial color="#262c2d" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-24, 0.03, 9]} receiveShadow>
        <planeGeometry args={[16, 5]} />
        <meshStandardMaterial color="#3a4041" roughness={0.85} />
      </mesh>
    </group>
  )
}

function Rails() {
  const ties = useMemo(() => Array.from({ length: 30 }, (_, i) => i), [])
  return (
    <group position={[2, 0.05, -15]}>
      {[-1.15, 1.15].map((z) => (
        <mesh key={z} position={[0, 0.08, z]}>
          <boxGeometry args={[62, 0.08, 0.16]} />
          <meshStandardMaterial color="#9aa19f" metalness={0.65} roughness={0.35} />
        </mesh>
      ))}
      {ties.map((i) => (
        <mesh key={i} position={[-28 + i * 2, 0.04, 0]}>
          <boxGeometry args={[0.32, 0.07, 3.2]} />
          <meshStandardMaterial color="#5a5144" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

/** Cutaway hall: floor, roof, back + ends — front open so zones read clearly. */
function HallShell() {
  const wall = '#4d5555'
  const roof = '#687071'
  return (
    <group>
      {/* Floor slab */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[40, 0.16, 11]} />
        <meshStandardMaterial color="#3a4142" roughness={0.9} />
      </mesh>
      {/* Back wall (rail side) */}
      <mesh position={[0, 2.75, -5.45]} castShadow receiveShadow>
        <boxGeometry args={[40, 5.5, 0.28]} />
        <meshStandardMaterial color={wall} roughness={0.78} metalness={0.12} />
      </mesh>
      {/* East end */}
      <mesh position={[19.86, 2.75, 0]} castShadow>
        <boxGeometry args={[0.28, 5.5, 11]} />
        <meshStandardMaterial color={wall} roughness={0.78} metalness={0.12} />
      </mesh>
      {/* West end with roller door opening */}
      <mesh position={[-19.86, 4.4, 0]} castShadow>
        <boxGeometry args={[0.28, 2.2, 11]} />
        <meshStandardMaterial color={wall} roughness={0.78} metalness={0.12} />
      </mesh>
      <mesh position={[-19.86, 2.2, -3.6]} castShadow>
        <boxGeometry args={[0.28, 4.2, 3.8]} />
        <meshStandardMaterial color={wall} roughness={0.78} metalness={0.12} />
      </mesh>
      <mesh position={[-19.86, 2.2, 3.6]} castShadow>
        <boxGeometry args={[0.28, 4.2, 3.8]} />
        <meshStandardMaterial color={wall} roughness={0.78} metalness={0.12} />
      </mesh>
      {/* Roller door leaf */}
      <mesh position={[-19.7, 2.2, 0]} castShadow>
        <boxGeometry args={[0.12, 4.0, 5.0]} />
        <meshStandardMaterial color="#1f2425" metalness={0.45} roughness={0.4} />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 5.55, 0]} castShadow>
        <boxGeometry args={[40.5, 0.2, 11.5]} />
        <meshStandardMaterial color={roof} metalness={0.35} roughness={0.45} />
      </mesh>
      {/* Front edge beam (open cutaway) */}
      <mesh position={[0, 5.35, 5.45]} castShadow>
        <boxGeometry args={[40.2, 0.28, 0.28]} />
        <meshStandardMaterial color="#5a6363" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Columns along open front */}
      {[-18, -9, 0, 9, 18].map((x) => (
        <mesh key={x} position={[x, 2.7, 5.35]} castShadow>
          <boxGeometry args={[0.28, 5.4, 0.28]} />
          <meshStandardMaterial color="#3f4747" metalness={0.25} roughness={0.55} />
        </mesh>
      ))}
      {/* Window lights on back wall */}
      {[-12, -4, 4, 12].map((x) => (
        <mesh key={x} position={[x, 3.1, -5.28]}>
          <boxGeometry args={[2.8, 1.4, 0.08]} />
          <meshStandardMaterial
            color="#a3b7b4"
            emissive="#3d5552"
            emissiveIntensity={0.35}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
      <Html position={[0, 6.6, 0]} center distanceFactor={42} occlude="raycast" style={{ pointerEvents: 'none' }}>
        <div className="site3d-label">Hall · ca. 40 × 11 × 5,5 m</div>
      </Html>
    </group>
  )
}

function ZoneVolume({
  id,
  selected,
  onSelect,
}: {
  id: SiteZoneId
  selected: boolean
  onSelect: (id: number) => void
}) {
  const zone = ZONE_META[id]
  const [hovered, setHovered] = useState(false)
  const active = selected || hovered
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...zone.size)), [zone.size])

  return (
    <group
      position={zone.position}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(id)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
    >
      <RoundedBox args={zone.size} radius={0.06} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial
          color={zone.color}
          transparent
          opacity={id === 6 ? (active ? 0.55 : 0.28) : active ? 0.55 : 0.28}
          roughness={0.5}
          metalness={0.08}
        />
      </RoundedBox>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={active ? '#ffb078' : '#f05500'} transparent opacity={active ? 1 : 0.55} />
      </lineSegments>
      {active && (
        <mesh position={[0, -zone.size[1] / 2 + 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[zone.size[0] + 0.4, zone.size[2] + 0.4]} />
          <meshBasicMaterial color={zone.color} transparent opacity={0.35} />
        </mesh>
      )}
      <Html
        position={[0, zone.size[1] / 2 + 0.55, 0]}
        center
        distanceFactor={32}
        style={{ pointerEvents: 'none' }}
        zIndexRange={[20, 0]}
      >
        <div className={`site3d-zone-chip ${selected ? 'active' : ''}`}>
          {String(id).padStart(2, '0')} / {zone.title}
        </div>
      </Html>
    </group>
  )
}

function SiteExtras() {
  const trees = useMemo(
    () =>
      [
        [-10, 9],
        [-3, 10],
        [5, 10],
        [13, 9.5],
        [21, 9],
        [28, 8],
      ] as [number, number][],
    [],
  )
  return (
    <group>
      {trees.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 1.4, 8]} />
            <meshStandardMaterial color="#827f6a" />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <sphereGeometry args={[0.8 + (i % 3) * 0.1, 12, 12]} />
            <meshStandardMaterial color={i % 2 ? '#586b5e' : '#687766'} />
          </mesh>
        </group>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[22 + i * 2.35, 0.35, -7.2]} castShadow>
          <boxGeometry args={[1.85, 0.65, 0.95]} />
          <meshStandardMaterial color={i === 1 ? '#d15a1b' : '#687172'} />
        </mesh>
      ))}
      <mesh position={[24.2, 1.15, 4.2]} castShadow>
        <boxGeometry args={[2.4, 2.3, 6]} />
        <meshStandardMaterial color="#bb5d27" metalness={0.2} roughness={0.55} />
      </mesh>
      <mesh position={[27.5, 1.15, 4.2]} castShadow>
        <boxGeometry args={[2.4, 2.3, 6]} />
        <meshStandardMaterial color="#59696a" metalness={0.2} roughness={0.55} />
      </mesh>
    </group>
  )
}

function SceneContent({
  selectedZone,
  onSelectZone,
}: {
  selectedZone: number
  onSelectZone: (id: number) => void
}) {
  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 55, 120]} />
      <ambientLight intensity={0.65} />
      <directionalLight
        castShadow
        intensity={1.35}
        position={[20, 28, 16]}
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight intensity={0.35} position={[-12, 10, -8]} />
      <hemisphereLight args={['#fafafa', '#15181a', 0.4]} />
      <Ground />
      <Rails />
      <HallShell />
      {([1, 2, 3, 4, 5, 6] as SiteZoneId[]).map((id) => (
        <ZoneVolume
          key={id}
          id={id}
          selected={selectedZone === id}
          onSelect={onSelectZone}
        />
      ))}
      <SiteExtras />
      <ContactShadows position={[0, 0.02, 0]} opacity={0.4} scale={90} blur={2.2} far={22} />
      <OrbitControls
        makeDefault
        enablePan
        minDistance={16}
        maxDistance={95}
        maxPolarAngle={Math.PI / 2.08}
        target={[4, 2, 0]}
      />
    </>
  )
}

export function Site3D({ selectedZone, onSelectZone }: Site3DProps) {
  return (
    <div className="site3d-shell">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [28, 18, 36], fov: 38, near: 0.1, far: 200 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <SceneContent selectedZone={selectedZone} onSelectZone={onSelectZone} />
        </Suspense>
      </Canvas>
      <div className="site3d-hud">
        <span>Træk for at dreje · scroll for zoom · klik en zone</span>
        <span>Cutaway · ca. mål · ikke landmåling</span>
      </div>
    </div>
  )
}

export default Site3D
