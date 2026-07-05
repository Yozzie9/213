import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './ProjectCarousel.css'
import ProfileCardEffect from './ProfileCardEffect.jsx'

const getOffset = (index, active, length) => {
  let offset = (index - active + length) % length
  if (offset > length / 2) offset -= length
  return offset
}

export default function ProjectCarousel({ projects }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [modalClosing, setModalClosing] = useState(false)
  const dragStart = useRef(null)
  const closeTimer = useRef(null)

  const openProject = (project) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setModalClosing(false)
    setSelectedProject(project)
  }

  const closeProject = () => {
    if (!selectedProject || modalClosing) return
    setModalClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setSelectedProject(null)
      setModalClosing(false)
      closeTimer.current = null
    }, 360)
  }

  const move = (direction) => {
    setActive((current) => (current + direction + projects.length) % projects.length)
  }

  useEffect(() => {
    if (paused || selectedProject) return undefined
    const timer = window.setInterval(() => move(1), 5200)
    return () => window.clearInterval(timer)
  }, [paused, projects.length, selectedProject])

  useEffect(() => {
    if (!selectedProject) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('project-modal-open')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeProject()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.body.classList.remove('project-modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject, modalClosing])

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    document.body.classList.remove('project-modal-open')
  }, [])

  const onPointerDown = (event) => {
    if (event.target.closest('iframe, a, button')) return
    dragStart.current = event.clientX
  }

  const onPointerUp = (event) => {
    if (dragStart.current === null) return
    const distance = event.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1)
  }

  return (
    <div
      className="project-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="project-carousel__stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragStart.current = null }}
      >
        {projects.map((project, index) => {
          const offset = getOffset(index, active, projects.length)
          const absOffset = Math.abs(offset)
          const isActive = index === active

          return (
            <article
              className={`orbit-card${isActive ? ' is-active' : ''}`}
              key={project.index}
              style={{
                '--offset': offset,
                '--abs-offset': absOffset,
                zIndex: 20 - absOffset,
              }}
              onClick={(event) => {
                if (!isActive) setActive(index)
                else if (!event.target.closest('iframe, a, button')) openProject(project)
              }}
              aria-current={isActive ? 'true' : undefined}
            >
              <ProfileCardEffect
                className="orbit-card__profile-effect"
                behindGlowColor={isActive ? 'rgba(185,243,61,.48)' : 'rgba(125,190,255,.48)'}
                innerGradient="linear-gradient(145deg,rgba(96,73,110,.32),rgba(35,78,115,.16))"
              >
                <div className="orbit-card__media">
                  {project.interactive && selectedProject?.index !== project.index ? (
                    <iframe
                      className="orbit-card__particle-frame"
                      src="/assets/particlefy-work.html"
                      title="Interactive particle vehicle"
                      loading="eager"
                      tabIndex={isActive ? 0 : -1}
                    />
                  ) : project.interactive ? (
                    <div className="orbit-card__expanded-placeholder">OPEN IN DETAIL VIEW</div>
                  ) : (project.coverVideo || project.video) ? (
                    <video
                      className="orbit-card__cover-video"
                      src={project.coverVideo || project.video}
                      poster={project.image || project.videoPoster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      disablePictureInPicture
                    />
                  ) : (
                    <img src={project.image} alt={`${project.title} project visual`} />
                  )}
                  <div className="orbit-card__shade" />
                  <span className="orbit-card__index">PROJECT / {project.index}</span>
                  <button
                    className="orbit-card__open"
                    type="button"
                    aria-label={`Open ${project.title} project details`}
                    onClick={(event) => {
                      event.stopPropagation()
                      openProject(project)
                    }}
                  >↗</button>
                </div>
                <div className="orbit-card__body">
                  <div>
                    <span>{project.type}</span>
                    <h3>{project.title}</h3>
                  </div>
                  {project.year && <strong>{project.year}</strong>}
                </div>
              </ProfileCardEffect>
            </article>
          )
        })}
      </div>

      <div className="project-carousel__controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous project">←</button>
        <div className="project-carousel__progress" aria-label="Project position">
          {projects.map((project, index) => (
            <button
              type="button"
              className={index === active ? 'is-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Switch to ${project.title}`}
              key={project.index}
            />
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next project">→</button>
      </div>
      <p className="project-carousel__hint">DRAG / CLICK / EXPLORE</p>

      {selectedProject && createPortal(
        <div className={`project-modal${modalClosing ? ' is-closing' : ''}`} role="dialog" aria-modal="true" aria-label={`${selectedProject.title} project details`} onMouseDown={closeProject}>
          <div className={`project-modal__panel${(selectedProject.pages || selectedProject.videos) ? ' project-modal__panel--case-study' : ''}`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="project-modal__close" type="button" onClick={closeProject} aria-label="Close project details">CLOSE ×</button>
            {(selectedProject.pages || selectedProject.videos) ? (
              <div className="project-case-study">
                {selectedProject.videos && (
                  <div className="project-case-study__video-stack">
                    {selectedProject.videos.map((video, index) => (
                      <section className="project-case-study__video" key={video}>
                        <div className="project-case-study__video-label">
                          <span>EXPERIMENT / {String(index + 1).padStart(2, '0')}</span>
                          <span>PLAY / PAUSE / FULLSCREEN</span>
                        </div>
                        <video src={video} controls playsInline preload="metadata" />
                      </section>
                    ))}
                  </div>
                )}
                {selectedProject.video && (
                  <section className="project-case-study__video">
                    <div className="project-case-study__video-label">
                      <span>PROJECT FILM</span>
                      <span>PLAY / PAUSE / FULLSCREEN</span>
                    </div>
                    <video
                      src={selectedProject.video}
                      poster={selectedProject.videoPoster}
                      controls
                      playsInline
                      preload="none"
                    />
                  </section>
                )}
                {!selectedProject.hideIntro && <header className="project-case-study__header">
                  <div>
                    <span>PROJECT / {selectedProject.index} · FULL CASE STUDY</span>
                    <h3 className={selectedProject.title.length > 10 ? 'is-compact' : undefined}>{selectedProject.title}</h3>
                  </div>
                  <div className="project-case-study__summary">
                    <p>{selectedProject.description}</p>
                    <div className="project-modal__tags">
                      {selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </header>}
                {selectedProject.pages && <div className="project-case-study__pages">
                  {selectedProject.pages.map((page, index) => (
                    <figure key={page}>
                      <img
                        src={page}
                        alt={`${selectedProject.title} case study page ${index + 1}`}
                        loading={index < 2 ? 'eager' : 'lazy'}
                      />
                      <figcaption>{String(index + 1).padStart(2, '0')} / {selectedProject.pages.length}</figcaption>
                    </figure>
                  ))}
                </div>}
              </div>
            ) : (<>
            <div className="project-modal__media">
              {selectedProject.interactive ? (
                <iframe
                  src="/assets/particlefy-work.html"
                  title="Interactive particle vehicle details"
                  className="project-modal__particle-frame"
                />
              ) : (
                <img src={selectedProject.image} alt={`${selectedProject.title} project detail visual`} />
              )}
            </div>
            <div className="project-modal__content">
              <div className="project-modal__eyebrow">
                <span>PROJECT / {selectedProject.index}</span>
                {selectedProject.year && <span>{selectedProject.year}</span>}
              </div>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <dl>
                <div><dt>ROLE</dt><dd>{selectedProject.role}</dd></div>
                <div><dt>DISCIPLINE</dt><dd>{selectedProject.type}</dd></div>
              </dl>
              <div className="project-modal__tags">
                {selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a
                className="project-modal__link"
                href={selectedProject.url}
                target={selectedProject.url.startsWith('http') ? '_blank' : undefined}
                rel={selectedProject.url.startsWith('http') ? 'noreferrer' : undefined}
                onClick={(event) => {
                  if (!selectedProject.url.startsWith('#')) return
                  event.preventDefault()
                  const target = document.querySelector(selectedProject.url)
                  closeProject()
                  window.setTimeout(() => target?.scrollIntoView({ behavior: 'smooth' }), 370)
                }}
              >VIEW PROJECT <span>↗</span></a>
            </div>
            </>)}
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
