import { useEffect, useRef } from 'react'
import './InteractivePortrait.css'

export default function InteractivePortrait() {
  const frameRef = useRef(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return undefined

    let targetX = frame.clientWidth * 0.5
    let targetY = frame.clientHeight * 0.45
    let currentX = targetX
    let currentY = targetY
    let raf = 0

    const animate = () => {
      currentX += (targetX - currentX) * 0.13
      currentY += (targetY - currentY) * 0.13
      frame.style.setProperty('--reveal-x', `${currentX}px`)
      frame.style.setProperty('--reveal-y', `${currentY}px`)
      raf = requestAnimationFrame(animate)
    }

    const updateTarget = (event) => {
      const rect = frame.getBoundingClientRect()
      targetX = event.clientX - rect.left
      targetY = event.clientY - rect.top
      frame.classList.add('is-active')
    }

    const hideReveal = () => frame.classList.remove('is-active')

    frame.addEventListener('pointerenter', updateTarget)
    frame.addEventListener('pointermove', updateTarget)
    frame.addEventListener('pointerleave', hideReveal)
    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      frame.removeEventListener('pointerenter', updateTarget)
      frame.removeEventListener('pointermove', updateTarget)
      frame.removeEventListener('pointerleave', hideReveal)
    }
  }, [])

  return (
    <div className="interactive-portrait" ref={frameRef}>
      <img
        className="interactive-portrait__image interactive-portrait__image--base"
        src="/assets/portrait-box-base.jpg"
        alt="Cardboard boxer character portrait"
      />
      <img
        className="interactive-portrait__image interactive-portrait__image--reveal"
        src="/assets/portrait-box-reveal-v2.png"
        alt=""
        aria-hidden="true"
      />
      <span className="interactive-portrait__hint">MOVE TO REVEAL</span>
    </div>
  )
}
