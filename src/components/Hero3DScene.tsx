import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useReducedMotion } from 'motion/react'

/**
 * 实时 WebGL 纯白建筑折射雕塑装置（Three.js）：
 * - 中央：动态呼吸形变的折面光学晶体（Physical Transmission + Iridescence）
 * - 外围：双倾角精密拉丝钛白陀螺环轨 + 悬浮卫星棱镜
 * - 空间：260 颗极细微距粒子场
 * - 物理联动：鼠标实时阻尼视差 + 页面滚动镜头推进与结构展开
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
    camera.position.set(0, 0.05, 6.4)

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    container.appendChild(renderer.domElement)

    // 影棚级纯白柔光环境反射贴图
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    // 三点建筑棚拍灯光（冷白主光 + 钴蓝微折射轮廓光 + 暖白底补光）
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(5, 6, 6)
    scene.add(keyLight)

    const accentLight = new THREE.PointLight(0x0047ff, 12, 16)
    accentLight.position.set(-4.2, 2.2, 3.2)
    scene.add(accentLight)

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 1.8)
    rimLight.position.set(4, -4, -3)
    scene.add(rimLight)

    const rootGroup = new THREE.Group()
    // 桌面端略微偏右，与左侧巨幅排印形成呼吸感极强的建筑构图
    rootGroup.position.x = width >= 1024 ? 1.15 : 0
    scene.add(rootGroup)

    // 1. 中央折面液态银玻晶体（强化几何切面光影对比，在纯白影棚中呈雕塑级质感）
    const crystalGeo = new THREE.IcosahedronGeometry(1.38, 2)
    const basePos = new Float32Array(crystalGeo.attributes.position.array)

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#DCE3EE'),
      metalness: 0.42,
      roughness: 0.14,
      transmission: 0.38,
      thickness: 1.8,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.72,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [140, 460],
      flatShading: true,
      envMapIntensity: 1.55,
    })
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat)
    rootGroup.add(crystalMesh)

    // 内部精密钴蓝几何晶格
    const innerWireGeo = new THREE.IcosahedronGeometry(1.42, 2)
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x0a0c10,
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    })
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat)
    rootGroup.add(innerWire)

    // 2. 双倾角精密拉丝钛白陀螺环轨
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E8ECF2'),
      metalness: 0.72,
      roughness: 0.22,
    })

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.022, 24, 140), ringMat)
    ringOuter.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0)
    rootGroup.add(ringOuter)

    const ringMid = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.014, 20, 120),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0047FF'),
        metalness: 0.45,
        roughness: 0.25,
        transparent: true,
        opacity: 0.75,
      })
    )
    ringMid.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0)
    rootGroup.add(ringMid)

    // 3. 卫星折面晶粒
    const satelliteGroup = new THREE.Group()
    const satGeo = new THREE.OctahedronGeometry(0.16, 0)
    const satMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.2,
      roughness: 0.1,
      clearcoat: 1,
    })
    const satOffsets = [
      [2.15, 0.55, 0.4],
      [-1.95, -0.85, 0.6],
      [0.85, 1.95, -0.5],
      [-1.35, 1.55, -0.4],
    ]
    satOffsets.forEach(([sx, sy, sz]) => {
      const m = new THREE.Mesh(satGeo, satMat)
      m.position.set(sx, sy, sz)
      satelliteGroup.add(m)
    })
    rootGroup.add(satelliteGroup)

    // 4. 极细建筑星尘粒子场
    const particleCount = 240
    const pPositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.6 + Math.random() * 4.2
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
      size: 0.028,
      transparent: true,
      opacity: 0.26,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    rootGroup.add(particles)

    // 指针阻尼与滚动状态
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 }
    let scrollRatio = 0

    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onScroll = () => {
      scrollRatio = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1))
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

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // 丝滑阻尼插值
      pointer.x += (pointer.targetX - pointer.x) * 0.055
      pointer.y += (pointer.targetY - pointer.y) * 0.055

      if (!reduceMotion) {
        // 晶体微幅液态表面呼吸波动
        const posAttr = crystalGeo.attributes.position
        for (let i = 0; i < posAttr.count; i += 1) {
          const bx = basePos[i * 3]
          const by = basePos[i * 3 + 1]
          const bz = basePos[i * 3 + 2]
          const wave =
            1 +
            0.055 *
              Math.sin(bx * 2.4 + t * 0.9) *
              Math.cos(by * 2.2 - t * 0.75) *
              Math.sin(bz * 2.1 + t * 0.6)
          posAttr.setXYZ(i, bx * wave, by * wave, bz * wave)
        }
        posAttr.needsUpdate = true
        crystalGeo.computeVertexNormals()

        crystalMesh.rotation.y = t * 0.16 + pointer.x * 0.55 + scrollRatio * 1.1
        crystalMesh.rotation.x = t * 0.09 - pointer.y * 0.4 + scrollRatio * 0.45

        innerWire.rotation.y = -t * 0.22 - pointer.x * 0.35
        innerWire.rotation.z = t * 0.14

        ringOuter.rotation.z = t * 0.18 + scrollRatio * 0.9
        ringOuter.rotation.x = Math.PI * 0.36 + pointer.y * 0.32

        ringMid.rotation.y = -t * 0.25 - scrollRatio * 1.2
        ringMid.rotation.z = pointer.x * 0.4

        satelliteGroup.rotation.y = -t * 0.2
        satelliteGroup.rotation.x = t * 0.11
        particles.rotation.y = t * 0.04 + pointer.x * 0.12

        // 滚动镜头空间推进与优雅上移
        camera.position.z = 6.4 - scrollRatio * 1.35
        rootGroup.position.y = scrollRatio * 0.75
        const scale = 1 + scrollRatio * 0.18
        rootGroup.scale.setScalar(scale)
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      crystalGeo.dispose()
      crystalMat.dispose()
      innerWireGeo.dispose()
      innerWireMat.dispose()
      ringMat.dispose()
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
