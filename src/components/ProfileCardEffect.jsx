import { useEffect, useRef } from 'react'
import './ProfileCardEffect.css'

const clamp = (value, min = 0, max = 100) => Math.min(Math.max(value, min), max)
const mapRange = (value, fromMin, fromMax, toMin, toMax) => (
  toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin)
)

export default function ProfileCardEffect({
  children,
  className = '',
  behindGlowColor = 'rgba(125, 190, 255, .62)',
  innerGradient = 'linear-gradient(145deg, rgba(96,73,110,.42), rgba(49,91,125,.2))',
}) {
  const wrapRef = useRef(null)
  const shellRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const shell = shellRef.current
    if (!wrap || !shell) return undefined

    let currentX = shell.clientWidth / 2
    let currentY = shell.clientHeight / 2
    let targetX = currentX
    let targetY = currentY
    let raf = 0
    let active = false

    const render = () => {
      currentX += (targetX - currentX) * 0.14
      currentY += (targetY - currentY) * 0.14

      const width = shell.clientWidth || 1
      const height = shell.clientHeight || 1
      const percentX = clamp((currentX / width) * 100)
      const percentY = clamp((currentY / height) * 100)
      const centerX = percentX - 50
      const centerY = percentY - 50

      wrap.style.setProperty('--pointer-x', `${percentX}%`)
      wrap.style.setProperty('--pointer-y', `${percentY}%`)
      wrap.style.setProperty('--background-x', `${mapRange(percentX, 0, 100, 35, 65)}%`)
      wrap.style.setProperty('--background-y', `${mapRange(percentY, 0, 100, 35, 65)}%`)
      wrap.style.setProperty('--pointer-from-center', clamp(Math.hypot(centerX, centerY) / 50, 0, 1))
      wrap.style.setProperty('--pointer-from-top', percentY / 100)
      wrap.style.setProperty('--pointer-from-left', percentX / 100)
      wrap.style.setProperty('--rotate-x', `${-(centerX / 7)}deg`)
      wrap.style.setProperty('--rotate-y', `${centerY / 6}deg`)

      const unsettled = Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08
      if (active || unsettled) raf = requestAnimationFrame(render)
      else raf = 0
    }

    const start = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }

    const onPointerEnter = (event) => {
      const rect = shell.getBoundingClientRect()
      active = true
      shell.classList.add('active')
      targetX = event.clientX - rect.left
      targetY = event.clientY - rect.top
      start()
    }

    const onPointerMove = (event) => {
      const rect = shell.getBoundingClientRect()
      targetX = event.clientX - rect.left
      targetY = event.clientY - rect.top
      start()
    }

    const onPointerLeave = () => {
      active = false
      shell.classList.remove('active')
      targetX = shell.clientWidth / 2
      targetY = shell.clientHeight / 2
      start()
    }

    shell.addEventListener('pointerenter', onPointerEnter)
    shell.addEventListener('pointermove', onPointerMove)
    shell.addEventListener('pointerleave', onPointerLeave)
    start()

    return () => {
      cancelAnimationFrame(raf)
      shell.removeEventListener('pointerenter', onPointerEnter)
      shell.removeEventListener('pointermove', onPointerMove)
      shell.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div
      className={`pcfx-wrapper ${className}`.trim()}
      ref={wrapRef}
      style={{ '--behind-glow-color': behindGlowColor, '--inner-gradient': innerGradient }}
    >
      <div className="pcfx-behind" />
      <div className="pcfx-shell" ref={shellRef}>
        <div className="pcfx-card">
          <div className="pcfx-inner-gradient" />
          <div className="pcfx-shine" />
          <div className="pcfx-glare" />
          <div className="pcfx-content">{children}</div>
        </div>
      </div>
    </div>
  )
}
