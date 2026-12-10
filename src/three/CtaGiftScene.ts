import * as THREE from 'three'
import {
  BRAND_PALETTE,
  createGiftBox,
  createGlossyMaterial,
  createStar,
  disposeThreeScene,
} from './threeUtils'

export class CtaGiftScene {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private giftGroup: THREE.Group
  private accents: { mesh: THREE.Object3D; baseY: number; phase: number; speed: number }[] = []
  private rafId: number | null = null
  private resizeObserver: ResizeObserver
  private clock = new THREE.Clock()
  private reducedMotion: boolean

  constructor(container: HTMLElement, reducedMotion = false) {
    this.container = container
    this.reducedMotion = reducedMotion

    this.scene = new THREE.Scene()
    const width = container.clientWidth || 400
    const height = container.clientHeight || 400

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    this.camera.position.set(0, 0.35, 5.2)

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

    const ambient = new THREE.AmbientLight(0xfff8f0, 1.4)
    this.scene.add(ambient)

    const key = new THREE.DirectionalLight(0xffffff, 1.8)
    key.position.set(3, 5, 5)
    this.scene.add(key)

    const rim = new THREE.DirectionalLight(0xc7b9f5, 1.1)
    rim.position.set(-4, 2, 3)
    this.scene.add(rim)

    this.giftGroup = createGiftBox(BRAND_PALETTE.rosePink, BRAND_PALETTE.butterYellow, 1.38)
    this.giftGroup.rotation.set(0.22, -0.45, 0.05)
    this.scene.add(this.giftGroup)

    // Floating stars & confetti around the gift box
    const starA = createStar(BRAND_PALETTE.butterYellow, 0.85)
    starA.position.set(-1.35, 0.95, 0.3)
    this.scene.add(starA)
    this.accents.push({ mesh: starA, baseY: 0.95, phase: 0, speed: 1.3 })

    const starB = createStar(BRAND_PALETTE.mintGreen, 0.7)
    starB.position.set(1.4, 0.75, 0.2)
    this.scene.add(starB)
    this.accents.push({ mesh: starB, baseY: 0.75, phase: 1.8, speed: 1.1 })

    const confettiColors = [
      BRAND_PALETTE.lavender,
      BRAND_PALETTE.peachCoral,
      BRAND_PALETTE.butterYellow,
      BRAND_PALETTE.mintGreen,
    ]
    const confettiGeo = new THREE.BoxGeometry(0.14, 0.06, 0.02)
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(
        confettiGeo,
        createGlossyMaterial(confettiColors[i % confettiColors.length], 0.2, 0.1)
      )
      const angle = (i / 10) * Math.PI * 2
      const radius = 1.35 + (i % 2) * 0.35
      const y = ((i % 3) - 1) * 0.65
      m.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * 0.6)
      m.rotation.set(i, i * 0.5, 0)
      this.scene.add(m)
      this.accents.push({ mesh: m, baseY: y, phase: i * 0.7, speed: 1.0 + (i % 3) * 0.25 })
    }

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera)
    } else {
      this.animate()
    }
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

    this.giftGroup.position.y = Math.sin(t * 1.1) * 0.12
    this.giftGroup.rotation.y = -0.45 + Math.sin(t * 0.55) * 0.22

    for (const item of this.accents) {
      item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * 0.13
      item.mesh.rotation.y += 0.015
      item.mesh.rotation.x += 0.008
    }

    this.renderer.render(this.scene, this.camera)
  }

  public dispose() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
    }
    this.resizeObserver.disconnect()
    disposeThreeScene(this.scene, this.renderer)
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
