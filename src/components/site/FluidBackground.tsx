'use client'

import { useEffect, useRef, useState } from 'react'
import { fluidShader } from './fluid-shader'

export function FluidBackground({
  locale,
  subtle = false,
}: {
  locale: string
  subtle?: boolean
}) {
  const container = useRef<HTMLDivElement>(null)
  const control = useRef<((paused: boolean) => void) | null>(null)
  const [paused, setPaused] = useState(false)
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    let disposed = false
    let cleanup = () => {}
    void import('three')
      .then((THREE) => {
        if (disposed || !container.current) return
        let renderer: InstanceType<typeof THREE.WebGLRenderer>
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: false,
            powerPreference: 'low-power',
          })
        } catch {
          return
        }
        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
        const uniforms = {
          uTime: { value: 3 },
          uResolution: { value: new THREE.Vector2() },
          uPointer: { value: new THREE.Vector2(0.5, 0.5) },
          uScroll: { value: window.scrollY / innerHeight },
          uIntensity: { value: 1 },
        }
        const geometry = new THREE.PlaneGeometry(2, 2)
        const material = new THREE.ShaderMaterial({
          uniforms,
          vertexShader:
            'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}',
          fragmentShader: fluidShader,
          depthTest: false,
          depthWrite: false,
        })
        scene.add(new THREE.Mesh(geometry, material))
        renderer.setClearColor(0x121212)
        renderer.domElement.setAttribute('aria-hidden', 'true')
        container.current.append(renderer.domElement)
        const reduced = matchMedia('(prefers-reduced-motion: reduce)')
        const pointer = new THREE.Vector2(0.5, 0.5)
        let targetScroll = window.scrollY / innerHeight
        let targetIntensity = 1
        let isPaused = reduced.matches
        let lost = false
        let frame = 0
        let last = 0
        const render = () => renderer.render(scene, camera)
        function animate(now: number) {
          frame = 0
          if (isPaused || lost || document.hidden) return
          const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
          last = now
          uniforms.uTime.value += dt
          const smoothing = 1 - Math.exp(-dt * 3)
          uniforms.uPointer.value.lerp(pointer, smoothing)
          uniforms.uScroll.value +=
            (targetScroll - uniforms.uScroll.value) * smoothing
          uniforms.uIntensity.value +=
            (targetIntensity - uniforms.uIntensity.value) * smoothing
          render()
          frame = requestAnimationFrame(animate)
        }
        const stop = () => {
          cancelAnimationFrame(frame)
          frame = 0
          last = 0
        }
        const resume = () => {
          if (!frame && !isPaused && !lost && !document.hidden)
            frame = requestAnimationFrame(animate)
        }
        const pause = (value: boolean) => {
          isPaused = value
          setPaused(value)
          stop()
          if (!lost) render()
          resume()
        }
        control.current = pause
        const resize = () => {
          renderer.setPixelRatio(
            Math.min(devicePixelRatio, innerWidth < 768 ? 1.25 : 1.5),
          )
          renderer.setSize(innerWidth, innerHeight)
          uniforms.uResolution.value.set(innerWidth, innerHeight)
          if (!lost) render()
        }
        const move = (e: PointerEvent) =>
          pointer.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight)
        const scroll = () => {
          targetScroll = window.scrollY / innerHeight
          const sections = document.querySelectorAll<HTMLElement>(
            '[data-fluid-strength]',
          )
          for (const section of sections) {
            const rect = section.getBoundingClientRect()
            if (
              rect.top < innerHeight * 0.5 &&
              rect.bottom > innerHeight * 0.5
            ) {
              targetIntensity = Number(section.dataset.fluidStrength) || 0.15
              break
            }
          }
          // Keep the text contrast adjustment when continuous motion is paused.
          if ((isPaused || document.hidden) && !lost) {
            uniforms.uIntensity.value = targetIntensity
            render()
          }
        }
        const visibility = () => {
          if (document.hidden) stop()
          else resume()
        }
        const preference = () => pause(reduced.matches)
        const contextLost = (e: Event) => {
          e.preventDefault()
          lost = true
          stop()
          setAvailable(false)
        }
        const contextRestored = () => {
          lost = false
          setAvailable(true)
          resize()
          resume()
        }
        window.addEventListener('resize', resize, { passive: true })
        window.addEventListener('pointermove', move, { passive: true })
        window.addEventListener('scroll', scroll, { passive: true })
        document.addEventListener('visibilitychange', visibility)
        reduced.addEventListener('change', preference)
        renderer.domElement.addEventListener('webglcontextlost', contextLost)
        renderer.domElement.addEventListener(
          'webglcontextrestored',
          contextRestored,
        )
        scroll()
        uniforms.uIntensity.value = targetIntensity
        resize()
        pause(isPaused)
        setAvailable(true)
        cleanup = () => {
          stop()
          window.removeEventListener('resize', resize)
          window.removeEventListener('pointermove', move)
          window.removeEventListener('scroll', scroll)
          document.removeEventListener('visibilitychange', visibility)
          reduced.removeEventListener('change', preference)
          renderer.domElement.removeEventListener(
            'webglcontextlost',
            contextLost,
          )
          renderer.domElement.removeEventListener(
            'webglcontextrestored',
            contextRestored,
          )
          geometry.dispose()
          material.dispose()
          renderer.dispose()
          renderer.domElement.remove()
          control.current = null
        }
      })
      .catch(() => {
        /* Keep the CSS background if the optional GPU effect cannot load. */
      })
    return () => {
      disposed = true
      cleanup()
    }
  }, [])
  const label =
    locale === 'ru'
      ? paused
        ? 'Включить анимацию'
        : 'Приостановить анимацию'
      : paused
        ? 'Play animation'
        : 'Pause animation'
  return (
    <>
      <div
        className={`fluid-background${subtle ? ' subtle' : ''}`}
        ref={container}
        aria-hidden="true"
      />
      {available && (
        <button
          className="motion-toggle"
          onClick={() => control.current?.(!paused)}
          aria-label={label}
          aria-pressed={paused}
        >
          {paused ? '▷' : 'Ⅱ'}
          <span>{locale === 'ru' ? 'Анимация' : 'Motion'}</span>
        </button>
      )}
    </>
  )
}
