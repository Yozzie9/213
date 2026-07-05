/* eslint-disable react/no-unknown-property */
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Html, OrbitControls, useGLTF, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import './ModelViewer.css'

const toRadians = (degrees) => (degrees * Math.PI) / 180

function Loader({ placeholderSrc }) {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="model-viewer__loader">
        {placeholderSrc && <img src={placeholderSrc} alt="" />}
        <span>{Math.round(progress)}%</span>
      </div>
    </Html>
  )
}

function ModelScene({
  url,
  modelXOffset,
  modelYOffset,
  defaultRotationX,
  defaultRotationY,
  enableMouseParallax,
  enableHoverRotation,
  fadeIn,
  onModelLoaded,
}) {
  const groupRef = useRef(null)
  const modelRef = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const fade = useRef(fadeIn ? 0 : 1)
  const { scene } = useGLTF(url)
  const model = useMemo(() => scene.clone(true), [scene])

  useLayoutEffect(() => {
    const root = modelRef.current
    if (!root) return

    const box = new THREE.Box3().setFromObject(root)
    const sphere = box.getBoundingSphere(new THREE.Sphere())
    const scale = sphere.radius > 0 ? 1 / (sphere.radius * 2) : 1
    root.position.set(-sphere.center.x, -sphere.center.y, -sphere.center.z)
    root.scale.setScalar(scale)

    root.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
      if (fadeIn) {
        object.material = object.material.clone()
        object.material.transparent = true
        object.material.opacity = 0
      }
    })

    onModelLoaded?.()
  }, [fadeIn, model, onModelLoaded])

  useEffect(() => {
    const updatePointer = (event) => {
      target.current.x = (event.clientX / window.innerWidth) * 2 - 1
      target.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', updatePointer, { passive: true })
    return () => window.removeEventListener('pointermove', updatePointer)
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    current.current.x += (target.current.x - current.current.x) * 0.07
    current.current.y += (target.current.y - current.current.y) * 0.07

    const parallaxX = enableMouseParallax ? current.current.x * 0.08 : 0
    const parallaxY = enableMouseParallax ? current.current.y * -0.055 : 0
    groupRef.current.position.x = modelXOffset + parallaxX
    groupRef.current.position.y = modelYOffset + parallaxY

    if (enableHoverRotation) {
      groupRef.current.rotation.x = toRadians(defaultRotationY) + current.current.y * 0.06
      groupRef.current.rotation.z = current.current.x * -0.025
    }

    if (fadeIn && fade.current < 1) {
      fade.current = Math.min(1, fade.current + delta * 1.8)
      model.traverse((object) => {
        if (object.isMesh) object.material.opacity = fade.current
      })
    }
  })

  return (
    <group
      ref={groupRef}
      position={[modelXOffset, modelYOffset, 0]}
      rotation={[toRadians(defaultRotationY), toRadians(defaultRotationX), 0]}
    >
      <group ref={modelRef}>
        <primitive object={model} />
      </group>
    </group>
  )
}

export default function ModelViewer({
  url,
  width = 400,
  height = 400,
  modelXOffset = 0,
  modelYOffset = 0,
  defaultRotationX = -50,
  defaultRotationY = 20,
  defaultZoom = 0.5,
  minZoomDistance = 1.25,
  maxZoomDistance = 6,
  enableMouseParallax = true,
  enableManualRotation = true,
  enableHoverRotation = true,
  enableManualZoom = true,
  ambientIntensity = 0.55,
  keyLightIntensity = 2.1,
  fillLightIntensity = 0.9,
  rimLightIntensity = 1.7,
  placeholderSrc,
  showScreenshotButton = false,
  fadeIn = false,
  autoRotate = false,
  autoRotateSpeed = 0.35,
  onModelLoaded,
}) {
  const [canvas, setCanvas] = useState(null)
  const cameraDistance = THREE.MathUtils.clamp(2.65 / Math.max(defaultZoom, 0.2), minZoomDistance, maxZoomDistance)

  useEffect(() => {
    useGLTF.preload(url)
  }, [url])

  const capture = () => {
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'model.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="model-viewer" style={{ width, height }}>
      {showScreenshotButton && <button className="model-viewer__capture" onClick={capture}>CAPTURE</button>}
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: showScreenshotButton }}
        camera={{ fov: 38, position: [0, 0, cameraDistance], near: 0.01, far: 100 }}
        onCreated={({ gl }) => {
          setCanvas(gl.domElement)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
      >
        <ambientLight intensity={ambientIntensity} />
        <directionalLight position={[4, 5, 5]} intensity={keyLightIntensity} castShadow />
        <directionalLight position={[-4, 1, 3]} intensity={fillLightIntensity} />
        <directionalLight position={[0, 3, -4]} intensity={rimLightIntensity} color="#b9f33d" />
        <Suspense fallback={<Loader placeholderSrc={placeholderSrc} />}>
          <ModelScene
            url={url}
            modelXOffset={modelXOffset}
            modelYOffset={modelYOffset}
            defaultRotationX={defaultRotationX}
            defaultRotationY={defaultRotationY}
            enableMouseParallax={enableMouseParallax}
            enableHoverRotation={enableHoverRotation}
            fadeIn={fadeIn}
            onModelLoaded={onModelLoaded}
          />
          <ContactShadows position={[0, -0.53, 0]} opacity={0.38} scale={3.2} blur={2.4} far={2} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableRotate={enableManualRotation}
          enableZoom={enableManualZoom}
          minDistance={minZoomDistance}
          maxDistance={maxZoomDistance}
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
        />
      </Canvas>
    </div>
  )
}
