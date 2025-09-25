'use client'

import { useCallback, useEffect, useRef } from 'react'
import * as THREE from 'three'
import './ThreeShockwave.css'

declare global {
  interface Window {
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    dat?: any
  }
}

interface ShockwaveUniforms {
  tDiffuse: { value: THREE.Texture | null }
  center: { value: THREE.Vector2 }
  time: { value: number }
  maxRadius: { value: number }
  amplitude: { value: number }
  speed: { value: number }
  width: { value: number }
  aspect: { value: number }
  smoothing: { value: number }
}

interface ShockwaveShader {
  uniforms: ShockwaveUniforms
  vertexShader: string
  fragmentShader: string
}

const ThreeShockwave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<{
    renderer?: THREE.WebGLRenderer
    scene?: THREE.Scene
    camera?: THREE.PerspectiveCamera
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    composer?: any
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    controls?: any
    animationId?: number
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    gui?: any
  }>({})

  const getCanvasSize = useCallback(() => {
    const width = window.innerWidth
    const height = window.innerHeight

    if (width <= 768) {
      return { width, height }
    }

    return { width: width * 0.5, height: height * 0.5 }
  }, [])

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const { width, height } = getCanvasSize()

    const renderer = new THREE.WebGLRenderer({ canvas })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.1,
      500,
    )
    camera.position.z = 5

    // Store references
    sceneRef.current.renderer = renderer
    sceneRef.current.scene = scene
    sceneRef.current.camera = camera

    const initScene = async () => {
      try {
        const { OrbitControls } = await import(
          'three/examples/jsm/controls/OrbitControls.js'
        )
        const { EffectComposer } = await import(
          'three/examples/jsm/postprocessing/EffectComposer.js'
        )
        const { RenderPass } = await import(
          'three/examples/jsm/postprocessing/RenderPass.js'
        )
        const { ShaderPass } = await import(
          'three/examples/jsm/postprocessing/ShaderPass.js'
        )
        const { UnrealBloomPass } = await import(
          'three/examples/jsm/postprocessing/UnrealBloomPass.js'
        )

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.enableZoom = false
        sceneRef.current.controls = controls

        const light = new THREE.PointLight(0xffffff, 1)
        light.position.set(5, 5, 5)
        scene.add(light)

        const rotatingGroup = new THREE.Group()
        scene.add(rotatingGroup)

        // Stars
        const starGeometry = new THREE.BufferGeometry()
        const starCount = 1000
        const starsPositions = new Float32Array(starCount * 3)
        for (let i = 0; i < starCount * 3; i++) {
          starsPositions[i] = (Math.random() - 0.5) * 200
        }
        starGeometry.setAttribute(
          'position',
          new THREE.BufferAttribute(starsPositions, 3),
        )

        // start point color
        const starMaterial = new THREE.PointsMaterial({
          color: 0xffffff,
          size: 0.1,
          sizeAttenuation: true,
        })
        const stars = new THREE.Points(starGeometry, starMaterial)
        scene.add(stars)

        // Inner mesh
        const innerGeometry = new THREE.IcosahedronGeometry(1, 1)
        const innerMaterial = new THREE.MeshStandardMaterial({
          color: 0x222222,
          roughness: 0.5,
          metalness: 1,
          flatShading: true,
          transparent: true,
          opacity: 0.7,
        })
        const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial)
        rotatingGroup.add(innerMesh)

        // Wireframe mesh
        const outerGeometry = new THREE.IcosahedronGeometry(1.15, 1)
        const wireframeMaterial = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          wireframe: true,
          transparent: true,
          opacity: 0.1,
        })
        const wireframeMesh = new THREE.Mesh(outerGeometry, wireframeMaterial)
        rotatingGroup.add(wireframeMesh)

        // Particles
        const positions: number[] = []
        const posAttr = outerGeometry.attributes.position
        for (let i = 0; i < posAttr.count; i++) {
          positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i))
        }
        const particleGeometry = new THREE.BufferGeometry()
        particleGeometry.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(positions, 3),
        )

        // particles color
        const particleMaterial = new THREE.PointsMaterial({
          color: 0xffffff,
          size: 0.025,
        })
        const particles = new THREE.Points(particleGeometry, particleMaterial)
        rotatingGroup.add(particles)

        // Post-processing
        const composer = new EffectComposer(renderer)
        composer.addPass(new RenderPass(scene, camera))

        const bloomPass = new UnrealBloomPass(
          new THREE.Vector2(window.innerWidth, window.innerHeight),
          1.5,
          0.4,
          0.05,
        )
        composer.addPass(bloomPass)

        // Shockwave shader
        const ShockwaveShader: ShockwaveShader = {
          uniforms: {
            tDiffuse: { value: null },
            center: { value: new THREE.Vector2(0.5, 0.5) },
            time: { value: 0.0 },
            maxRadius: { value: 1.0 },
            amplitude: { value: 0.1 },
            speed: { value: 0.3 },
            width: { value: 0.3 },
            aspect: { value: window.innerWidth / window.innerHeight },
            smoothing: { value: 1.0 },
          },
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            #define PI 3.14159265359
            uniform sampler2D tDiffuse;
            uniform vec2 center;
            uniform float time;
            uniform float maxRadius;
            uniform float amplitude;
            uniform float speed;
            uniform float width;
            uniform float aspect;
            uniform float smoothing;
            varying vec2 vUv;

            void main() {
              vec2 uv = vUv;
              vec2 aspectUV = vec2((uv.x - center.x) * aspect, uv.y - center.y);
              float dist = length(aspectUV);
              float wave = 0.0;
              float t = mod(time * speed, maxRadius + width);
              if (dist < t && dist > t - width) {
                float edgeDist = abs(dist - (t - width / 2.0)) / (width / 2.0);
                float smoothFactor = smoothstep(1.0 - smoothing, 1.0, edgeDist);
                wave = amplitude * sin((dist - t + width) / width * PI * 2.0) * (1.0 - smoothFactor);
              }
              uv += normalize(aspectUV) * wave;
              gl_FragColor = texture2D(tDiffuse, uv);
            }
          `,
        }

        const shockwavePass = new ShaderPass(ShockwaveShader)
        shockwavePass.renderToScreen = true
        composer.addPass(shockwavePass)

        sceneRef.current.composer = composer

        // Shockwave state
        let shockwaveActive = false
        let shockwaveStartTime = 0
        const shockwaveDuration = 10

        // Double click event for shockwave
        const handleDoubleClick = (event: MouseEvent) => {
          const mouseX = (event.clientX / window.innerWidth) * 2 - 1
          const mouseY = -(event.clientY / window.innerHeight) * 2 + 1
          shockwavePass.uniforms.center.value.set(
            (mouseX + 1) / 2,
            (mouseY + 1) / 2,
          )
          shockwaveActive = true
          shockwaveStartTime = performance.now() / 1000
          shockwavePass.uniforms.time.value = 0.0
        }

        window.addEventListener('dblclick', handleDoubleClick)

        // Resize handler
        const handleResize = () => {
          camera.aspect = window.innerWidth / window.innerHeight
          camera.updateProjectionMatrix()
          renderer.setSize(window.innerWidth, window.innerHeight)
          composer.setSize(window.innerWidth, window.innerHeight)
          bloomPass.setSize(window.innerWidth, window.innerHeight)
          shockwavePass.uniforms.aspect.value =
            window.innerWidth / window.innerHeight
        }

        window.addEventListener('resize', handleResize)

        // Initialize GUI (optional, can be removed for production)
        // @ts-ignore
        const initGUI = async () => {
          try {
            // @ts-ignore
            const dat = await import('dat.gui')
            // @ts-ignore
            const gui = new dat.GUI()
            gui.close()

            const shockwaveFolder = gui.addFolder('Shockwave Shader')
            shockwaveFolder
              .add(shockwavePass.uniforms.maxRadius, 'value', 1, 10)
              .name('Max Radius')
            shockwaveFolder
              .add(shockwavePass.uniforms.amplitude, 'value', 0.01, 0.2)
              .name('Amplitude')
            shockwaveFolder
              .add(shockwavePass.uniforms.speed, 'value', 0.1, 5.0)
              .name('Speed')
            shockwaveFolder
              .add(shockwavePass.uniforms.width, 'value', 0.01, 1.0)
              .name('Width')
            shockwaveFolder
              .add(shockwavePass.uniforms.smoothing, 'value', 0.0, 3.0)
              .name('Smoothing')
            shockwaveFolder.open()

            const bloomFolder = gui.addFolder('Bloom')
            bloomFolder.add(bloomPass, 'strength', 0, 3).name('Strength')
            bloomFolder.add(bloomPass, 'radius', 0, 1).name('Radius')
            bloomFolder.add(bloomPass, 'threshold', 0, 1).name('Threshold')
            bloomFolder.open()

            sceneRef.current.gui = gui
          } catch (err) {
            console.log('GUI not available:', err)
          }
        }

        initGUI()

        // Animation loop
        const animate = () => {
          const animationId = requestAnimationFrame(animate)
          sceneRef.current.animationId = animationId

          controls.update()

          rotatingGroup.rotation.x += 0.002
          rotatingGroup.rotation.y += 0.003

          if (shockwaveActive) {
            const elapsedTime = performance.now() / 1000 - shockwaveStartTime
            if (elapsedTime < shockwaveDuration) {
              shockwavePass.uniforms.time.value = elapsedTime
            } else {
              shockwaveActive = false
              shockwavePass.uniforms.time.value = 0.0
            }
          }

          composer.render()
        }

        animate()

        // Cleanup function
        return () => {
          window.removeEventListener('dblclick', handleDoubleClick)
          window.removeEventListener('resize', handleResize)
        }
      } catch (error) {
        console.error('Error initializing Three.js scene:', error)
      }
    }

    initScene()

    // Cleanup on unmount
    return () => {
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId)
      }
      if (sceneRef.current.gui) {
        sceneRef.current.gui.destroy()
      }
      if (sceneRef.current.renderer) {
        sceneRef.current.renderer.dispose()
      }
    }
  }, [getCanvasSize])

  return (
    <div className="three-shockwave-container">
      <canvas ref={canvasRef} className="goo-canvas" />
    </div>
  )
}

export default ThreeShockwave
