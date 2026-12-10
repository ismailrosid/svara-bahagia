import * as THREE from 'three'
import {
  BRAND_PALETTE,
  createBalloon,
  createEnvelope,
  createGiftBox,
  createGlossyMaterial,
  createStar,
  disposeThreeScene,
} from './threeUtils'

interface FloatingItem {
  object: THREE.Object3D
  baseY: number
  baseX: number
  speed: number
  amplitude: number
  phase: number
  rotSpeedX: number
  rotSpeedY: number
}

export class HeroCelebrationScene {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private rootGroup: THREE.Group
  private floatingItems: FloatingItem[] = []
  private confettiMeshes: FloatingItem[] = []
  private rafId: number | null = null
  private resizeObserver: ResizeObserver
  private clock = new THREE.Clock()
  private mouseTarget = { x: 0, y: 0 }
  private reducedMotion: boolean

  constructor(container: HTMLElement, reducedMotion = false) {
    this.container = container
    this.reducedMotion = reducedMotion

    this.scene = new THREE.Scene()
    this.rootGroup = new THREE.Group()
    this.scene.add(this.rootGroup)

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    this.camera.position.set(0, 0.2, 8.2)

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setSize(width, height)
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.12
    container.appendChild(this.renderer.domElement)

    this.setupLights()
    this.buildCelebrationObjects()

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)

    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera)
    } else {
      this.animate()
    }
  }

  private setupLights() {
    const ambient = new THREE.AmbientLight(0xfff8f0, 1.35)
    this.scene.add(ambient)

    const hemi = new THREE.HemisphereLight(0xffffff, 0xf48fb1, 0.85)
    hemi.position.set(0, 6, 0)
    this.scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.9)
    keyLight.position.set(4, 6, 6)
    this.scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xc7b9f5, 1.1)
    rimLight.position.set(-5, -2, 3)
    this.scene.add(rimLight)

    const warmFill = new THREE.PointLight(0xffe082, 1.1, 15)
    warmFill.position.set(2, -2, 4)
    this.scene.add(warmFill)
  }

  private addFloating(
    object: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    speed = 1.1,
    amplitude = 0.16,
    rotSpeedX = 0.08,
    rotSpeedY = 0.16
  ) {
    object.position.set(x, y, z)
    this.rootGroup.add(object)
    this.floatingItems.push({
      object,
      baseY: y,
      baseX: x,
      speed,
      amplitude,
      phase: Math.random() * Math.PI * 2,
      rotSpeedX,
      rotSpeedY,
    })
  }

  private buildCelebrationObjects() {
    // Centerpiece Envelope
    const envelope = createEnvelope(1.15)
    envelope.rotation.set(0.12, -0.22, 0.08)
    this.addFloating(envelope, 0.1, 0.15, 0.4, 1.0, 0.14, 0.06, 0.14)

    // Gift Box (bottom left-ish)
    const gift = createGiftBox(BRAND_PALETTE.butterYellow, BRAND_PALETTE.rosePink, 0.92)
    gift.rotation.set(0.24, 0.45, -0.08)
    this.addFloating(gift, -1.25, -1.05, 0.25, 0.95, 0.13, 0.04, 0.18)

    // Pastel Balloons cluster
    const balloonRose = createBalloon(BRAND_PALETTE.rosePink, 0.95)
    balloonRose.rotation.z = -0.12
    this.addFloating(balloonRose, -1.45, 1.25, -0.35, 1.15, 0.2, 0.02, 0.1)

    const balloonMint = createBalloon(BRAND_PALETTE.mintGreen, 0.85)
    balloonMint.rotation.z = 0.1
    this.addFloating(balloonMint, 1.55, 1.1, -0.45, 1.05, 0.18, 0.02, -0.1)

    const balloonLavender = createBalloon(BRAND_PALETTE.lavender, 0.78)
    balloonLavender.rotation.z = 0.06
    this.addFloating(balloonLavender, 0.55, 1.65, -0.85, 0.9, 0.16, 0.02, 0.08)

    // Decorative 3D Stars
    const star1 = createStar(BRAND_PALETTE.butterYellow, 1.05)
    this.addFloating(star1, 1.55, -0.65, 0.5, 1.35, 0.14, 0.15, 0.35)

    const star2 = createStar(BRAND_PALETTE.peachCoral, 0.8)
    this.addFloating(star2, -0.3, 1.65, 0.3, 1.45, 0.12, 0.12, -0.3)

    const star3 = createStar(BRAND_PALETTE.rosePink, 0.65)
    this.addFloating(star3, 0.4, -1.45, 0.6, 1.25, 0.12, 0.1, 0.28)

    // Subtle pastel confetti ribbons (lightweight, capped at 14)
    const confettiColors = [
      BRAND_PALETTE.rosePink,
      BRAND_PALETTE.peachCoral,
      BRAND_PALETTE.butterYellow,
      BRAND_PALETTE.lavender,
      BRAND_PALETTE.mintGreen,
    ]
    const confettiGeo = new THREE.BoxGeometry(0.14, 0.06, 0.015)

    for (let i = 0; i < 14; i++) {
      const color = confettiColors[i % confettiColors.length]
      const mat = createGlossyMaterial(color, 0.2, 0.1)
      const mesh = new THREE.Mesh(confettiGeo, mat)

      const x = (Math.random() - 0.5) * 4.4
      const y = (Math.random() - 0.5) * 3.8
      const z = (Math.random() - 0.5) * 1.8 - 0.2

      mesh.position.set(x, y, z)
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      this.rootGroup.add(mesh)

      this.confettiMeshes.push({
        object: mesh,
        baseY: y,
        baseX: x,
        speed: 0.8 + Math.random() * 0.8,
        amplitude: 0.12 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 0.8,
        rotSpeedY: (Math.random() - 0.5) * 0.8,
      })
    }
  }

  private handlePointerMove = (e: PointerEvent) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1
    const ny = -(e.clientY / window.innerHeight) * 2 + 1
    this.mouseTarget.x = nx * 0.22
    this.mouseTarget.y = ny * 0.14
  }

  private handleResize() {
    if (!this.container) return
    const width = this.container.clientWidth || 1
    const height = this.container.clientHeight || 1
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  private animate = () => {
    this.rafId = requestAnimationFrame(this.animate)
    const t = this.clock.getElapsedTime()

    // Smooth mouse parallax on rootGroup
    this.rootGroup.rotation.y += (this.mouseTarget.x - this.rootGroup.rotation.y) * 0.05
    this.rootGroup.rotation.x += (-this.mouseTarget.y - this.rootGroup.rotation.x) * 0.05

    for (const item of this.floatingItems) {
      item.object.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amplitude
      item.object.rotation.y += item.rotSpeedY * 0.008
      item.object.rotation.x += Math.sin(t * 0.7 + item.phase) * item.rotSpeedX * 0.006
    }

    for (const c of this.confettiMeshes) {
      c.object.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * c.amplitude
      c.object.rotation.x += c.rotSpeedX * 0.015
      c.object.rotation.y += c.rotSpeedY * 0.015
    }

    this.renderer.render(this.scene, this.camera)
  }

  public dispose() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
    }
    window.removeEventListener('pointermove', this.handlePointerMove)
    this.resizeObserver.disconnect()
    disposeThreeScene(this.scene, this.renderer)
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
