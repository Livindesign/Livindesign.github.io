import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useReducedMotion } from 'motion/react'

/**
 * 高性能 WebGL 纯白液态银玻折面雕塑（单 Pass 渲染 + 视口外自动休眠）：
 * - 去掉昂贵的双 Pass transmission 与逐顶点法线重算，改用单 Pass 虹彩清漆金属折面；
 * - 通过 IntersectionObserver 在滚动离开首屏后立即停帧，彻底释放 GPU 给下方滚动章节。
 */
export function Hero3DScene() {
  const mountRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 0.04, 6.4)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    // 限制最高 DPR 为 1.5，兼顾 Retina 锐度与 60/120fps 极速渲染
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3)
    keyLight.position.set(5, 6, 6)
    scene.add(keyLight)

    const accentLight = new THREE.PointLight(0x0047ff, 14, 18)
    accentLight.position.set(-4.2, 2.4, 3.2)
    scene.add(accentLight)

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 1.6)
    rimLight.position.set(4, -4, -3)
    scene.add(rimLight)

    const rootGroup = new THREE.Group()
    rootGroup.position.x = width >= 1024 ? 1.15 : 0
    scene.add(rootGroup)

    // 1. 中央折面液态银瓷雕塑（单 Pass，极低 GPU 负载，高折面立体感）
    const crystalGeo = new THREE.IcosahedronGeometry(1.36, 1)
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E3E9F4'),
      metalness: 0.48,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.8,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [150, 440],
      flatShading: true,
      envMapIntensity: 1.5,
    })
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat)
    rootGroup.add(crystalMesh)

    const innerWireGeo = new THREE.IcosahedronGeometry(1.41, 1)
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x0a0c10,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    })
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat)
    rootGroup.add(innerWire)

    // 2. 双倾角拉丝钛白 / 电光钴蓝陀螺环轨
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E5EAF2'),
      metalness: 0.72,
      roughness: 0.22,
    })
    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.022, 16, 96), ringMat)
    ringOuter.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0)
    rootGroup.add(ringOuter)

    const ringMidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0047FF'),
      metalness: 0.45,
      roughness: 0.24,
    })
    const ringMid = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.015, 16, 96), ringMidMat)
    ringMid.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0)
    rootGroup.add(ringMid)

    // 3. 悬浮卫星折面晶粒
    const satelliteGroup = new THREE.Group()
    const satGeo = new THREE.OctahedronGeometry(0.15, 0)
    const satMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F1F4FA'),
      metalness: 0.35,
      roughness: 0.14,
      flatShading: true,
    })
    ;[
      [2.1, 0.55, 0.4],
      [-1.9, -0.82, 0.55],
      [0.85, 1.9, -0.45],
      [-1.3, 1.5, -0.35],
    ].forEach(([sx, sy, sz]) => {
      const m = new THREE.Mesh(satGeo, satMat)
      m.position.set(sx, sy, sz)
      satelliteGroup.add(m)
    })
    rootGroup.add(satelliteGroup)

    // 4. 轻量空间微距粒子
    const particleCount = 140
    const pPositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.6 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pPositions[i * 3 + 2] = radius * Math.cos(phi)
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x0a0c10,
      size: 0.026,
      transparent: true,
      opacity: 0.22,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    rootGroup.add(particles)

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 }
    let isVisible = true
    let rafId = 0
    const clock = new THREE.Clock()

    const onPointerMove = (e: MouseEvent) => {
      if (!isVisible) return
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onResize = () => {
      if (!container) return
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      rootGroup.position.x = width >= 1024 ? 1.15 : 0
    }

    const renderFrame = () => {
      if (!isVisible) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(renderFrame)

      const t = clock.getElapsedTime()
      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06

      if (!reduceMotion) {
        const pulse = 1 + Math.sin(t * 1.15) * 0.025
        crystalMesh.scale.setScalar(pulse)
        crystalMesh.rotation.y = t * 0.18 + pointer.x * 0.5
        crystalMesh.rotation.x = t * 0.1 - pointer.y * 0.35

        innerWire.scale.setScalar(pulse)
        innerWire.rotation.y = crystalMesh.rotation.y
        innerWire.rotation.x = crystalMesh.rotation.x

        ringOuter.rotation.z = t * 0.2
        ringOuter.rotation.x = Math.PI * 0.36 + pointer.y * 0.28

        ringMid.rotation.y = -t * 0.26
        ringMid.rotation.z = pointer.x * 0.35

        satelliteGroup.rotation.y = -t * 0.22
        particles.rotation.y = t * 0.04 + pointer.x * 0.1
      }

      renderer.render(scene, camera)
    }

    // 滚动离开首屏立刻暂停 WebGL 循环，彻底消除页面滚动抢帧卡顿
    const io = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting ?? true
        isVisible = nextVisible
        if (isVisible && !rafId) {
          clock.getDelta()
          rafId = requestAnimationFrame(renderFrame)
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.01 }
    )
    io.observe(container)

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)
    rafId = requestAnimationFrame(renderFrame)

    return () => {
      io.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('resize', onResize)
      crystalGeo.dispose()
      crystalMat.dispose()
      innerWireGeo.dispose()
      innerWireMat.dispose()
      ringMat.dispose()
      ringMidMat.dispose()
      satGeo.dispose()
      satMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [reduceMotion])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
