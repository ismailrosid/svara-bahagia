import * as THREE from 'three'

export const BRAND_PALETTE = {
  rosePink: 0xf48fb1,
  peachCoral: 0xffab91,
  butterYellow: 0xffe082,
  lavender: 0xc7b9f5,
  mintGreen: 0xb8e0d2,
  warmCream: 0xfff8f0,
  deepPlum: 0x392b38,
}

export function createGlossyMaterial(color: number, roughness = 0.18, metalness = 0.06) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    reflectivity: 0.7,
  })
}

export function createBalloon(color: number, scale = 1): THREE.Group {
  const group = new THREE.Group()

  const bodyGeo = new THREE.SphereGeometry(0.55, 32, 28)
  bodyGeo.scale(0.92, 1.15, 0.92)
  const bodyMat = createGlossyMaterial(color, 0.14, 0.05)
  const body = new THREE.Mesh(bodyGeo, bodyMat)
  group.add(body)

  // Balloon knot
  const knotGeo = new THREE.ConeGeometry(0.08, 0.12, 16)
  const knot = new THREE.Mesh(knotGeo, bodyMat)
  knot.position.y = -0.65
  group.add(knot)

  // Subtle curved string
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, -0.7, 0),
    new THREE.Vector3(0.08, -1.25, 0.04),
    new THREE.Vector3(-0.04, -1.85, 0)
  )
  const stringGeo = new THREE.TubeGeometry(curve, 16, 0.012, 6, false)
  const stringMat = new THREE.MeshStandardMaterial({
    color: 0xd8c8d0,
    roughness: 0.6,
  })
  const stringMesh = new THREE.Mesh(stringGeo, stringMat)
  group.add(stringMesh)

  group.scale.setScalar(scale)
  return group
}

export function createGiftBox(boxColor: number, ribbonColor: number, scale = 1): THREE.Group {
  const group = new THREE.Group()

  const boxMat = createGlossyMaterial(boxColor, 0.25, 0.04)
  const ribbonMat = createGlossyMaterial(ribbonColor, 0.15, 0.12)

  // Base box
  const baseGeo = new THREE.BoxGeometry(1.15, 0.92, 1.15)
  const base = new THREE.Mesh(baseGeo, boxMat)
  base.position.y = -0.05
  group.add(base)

  // Lid
  const lidGeo = new THREE.BoxGeometry(1.24, 0.24, 1.24)
  const lid = new THREE.Mesh(lidGeo, boxMat)
  lid.position.y = 0.5
  group.add(lid)

  // Vertical ribbons
  const ribbonV1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.18, 1.26), ribbonMat)
  ribbonV1.position.y = 0.04
  group.add(ribbonV1)

  const ribbonV2 = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.18, 0.18), ribbonMat)
  ribbonV2.position.y = 0.04
  group.add(ribbonV2)

  // Bow loops on top
  const loopGeo = new THREE.TorusGeometry(0.22, 0.065, 14, 28)
  const loopLeft = new THREE.Mesh(loopGeo, ribbonMat)
  loopLeft.position.set(-0.2, 0.72, 0)
  loopLeft.rotation.set(0.3, 0.2, 0.45)
  group.add(loopLeft)

  const loopRight = new THREE.Mesh(loopGeo, ribbonMat)
  loopRight.position.set(0.2, 0.72, 0)
  loopRight.rotation.set(0.3, -0.2, -0.45)
  group.add(loopRight)

  const centerKnot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), ribbonMat)
  centerKnot.position.set(0, 0.68, 0)
  group.add(centerKnot)

  group.scale.setScalar(scale)
  return group
}

export function createEnvelope(scale = 1): THREE.Group {
  const group = new THREE.Group()

  const paperMat = createGlossyMaterial(BRAND_PALETTE.warmCream, 0.35, 0.02)
  const flapMat = createGlossyMaterial(BRAND_PALETTE.peachCoral, 0.28, 0.04)
  const sealMat = createGlossyMaterial(BRAND_PALETTE.rosePink, 0.15, 0.12)

  // Envelope body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 0.09), paperMat)
  group.add(body)

  // Decorative inner card peeking out
  const card = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.75, 0.04),
    createGlossyMaterial(BRAND_PALETTE.lavender, 0.3, 0.02)
  )
  card.position.set(0, 0.22, 0.02)
  group.add(card)

  // Envelope flap triangle
  const flapShape = new THREE.Shape()
  flapShape.moveTo(-0.67, 0.45)
  flapShape.lineTo(0.67, 0.45)
  flapShape.lineTo(0, -0.05)
  flapShape.closePath()

  const flapGeo = new THREE.ExtrudeGeometry(flapShape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  })
  const flap = new THREE.Mesh(flapGeo, flapMat)
  flap.position.z = 0.045
  group.add(flap)

  // Wax seal
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24), sealMat)
  seal.rotation.x = Math.PI / 2
  seal.position.set(0, -0.02, 0.085)
  group.add(seal)

  group.scale.setScalar(scale)
  return group
}

export function createStar(color: number, scale = 1): THREE.Mesh {
  const shape = new THREE.Shape()
  const outerR = 0.26
  const innerR = 0.11
  const points = 5

  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const angle = (i * Math.PI) / points - Math.PI / 2
    const x = Math.cos(angle) * r
    const y = Math.sin(angle) * r
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  })
  geo.center()

  const mat = createGlossyMaterial(color, 0.16, 0.18)
  const mesh = new THREE.Mesh(geo, mat)
  mesh.scale.setScalar(scale)
  return mesh
}

export function disposeThreeScene(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose()
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose())
      } else if (obj.material) {
        obj.material.dispose()
      }
    }
  })
  renderer.dispose()
}
