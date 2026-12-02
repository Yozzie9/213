import { useEffect, useState } from 'react'
import Galaxy from './components/Galaxy.jsx'
import ChromaKeyVideo from './components/ChromaKeyVideo.jsx'
import InteractivePortrait from './components/InteractivePortrait.jsx'
import ProjectCarousel from './components/ProjectCarousel.jsx'
import ModelViewer from './components/ModelViewer.jsx'
import StarExploration from './components/StarExploration.jsx'

const maralreiPages = Array.from(
  { length: 25 },
  (_, index) => `/assets/maralrei-pages/page-${String(index + 1).padStart(2, '0')}.jpg`,
)

const motionCapturePages = Array.from(
  { length: 5 },
  (_, index) => `/assets/project-222-pages/page-${String(index + 1).padStart(2, '0')}.jpg`,
)

const ue5EnvironmentPages = Array.from(
  { length: 5 },
  (_, index) => `/assets/ue5-environment-pages/page-${String(index + 1).padStart(2, '0')}.jpg`,
)

const storyboardPages = Array.from(
  { length: 4 },
  (_, index) => `/assets/project-444-pages/page-${String(index + 1).padStart(2, '0')}.jpg`,
)

const gameUiPages = Array.from(
  { length: 4 },
  (_, index) => `/assets/game-ui-pages/page-${String(index + 1).padStart(2, '0')}.jpg`,
)

const robotLabVideos = Array.from(
  { length: 5 },
  (_, index) => `/assets/robot-lab-${String(index + 1).padStart(2, '0')}.mp4`,
)

const projects = [
  {
    index: '01',
    title: 'Epic Cemetery',
    type: 'UE5 ENVIRONMENT PRODUCTION',
    year: '',
    image: '/assets/ue5-environment-cover.png',
    pages: ue5EnvironmentPages,
    video: '/assets/ue5-environment-video.mp4',
    videoPoster: '/assets/ue5-environment-cover.png',
    description: 'Epic Cemetery is a real-time UE5 environment project that reimagines a cliffside cemetery as a mysterious fantasy ruin. Inspired by Waverley Cemetery and cinematic fantasy worlds, the work focuses on spatial composition, lighting, atmosphere, environmental storytelling, and real-time scene assembly using Unreal Engine 5 and Blender.',
    tags: ['UNREAL ENGINE 5', 'BLENDER', 'ENVIRONMENT ART', 'LIGHTING'],
    role: 'ENVIRONMENT DESIGN / LIGHTING / LOOK DEV',
    url: '#contact',
    className: '',
  },
  {
    index: '02',
    title: 'Maralrei',
    type: 'GAME CONCEPT DESIGN / WORLDBUILDING',
    year: '',
    image: '/assets/project-maralrei.jpg',
    imagePosition: '38% center',
    detailFit: 'contain',
    pages: maralreiPages,
    description: 'Maralrei is a game concept design project centered on deserts, oases, and fantasy civilizations. The project is built around a stylized realistic fantasy world, exploring the relationship between worldbuilding, faction identity, and gameplay experience through character design, environment design, prop design, and partial UI visuals. The project was primarily created using tools such as Photoshop, Blender, and DAZ.',
    tags: ['PHOTOSHOP', 'BLENDER', 'DAZ'],
    role: 'CONCEPT DESIGN / ART DIRECTION',
    url: '#contact',
    className: '',
  },
  {
    index: '03',
    title: 'Motion Capture Animation',
    type: 'VFX / MOTION CAPTURE / PARTICLE FX',
    year: '',
    image: '/assets/motion-capture-cover.png',
    pages: motionCapturePages,
    video: '/assets/project-222-video.mp4',
    videoPoster: '/assets/motion-capture-cover.png',
    description: 'Motion Capture Animation is a VFX experiment exploring the concept of Qi in Chinese Kung Fu through motion-captured movement and particle effects. The workflow combines character preparation, motion capture cleanup, animation retargeting, mesh and particle processing, and real-time scene integration across Blender, Maya, MotionBuilder, and Unreal Engine 5.',
    tags: ['BLENDER', 'MAYA', 'MOTIONBUILDER', 'UE5'],
    role: 'VFX / MOTION CAPTURE / REAL-TIME FX',
    url: '#contact',
    className: 'project-card--wide',
  },
  {
    index: '04',
    title: 'Storyboard Studies',
    type: 'STORYBOARD / VISUAL NARRATIVE',
    year: '',
    image: '/assets/project-444-cover.png',
    pages: storyboardPages,
    description: 'Storyboard Studies is a visual narrative project exploring cinematic composition, shot planning, and sequential storytelling across film studies and 2D animation. The work moves from reference analysis and thumbnail development to complete scene boards, with a focus on camera language, pacing, acting, and visual clarity.',
    tags: ['STORYBOARD', 'VISUAL NARRATIVE', 'PHOTOSHOP', 'TVPAINT'],
    role: 'STORYBOARD DESIGN / VISUAL DEVELOPMENT',
    url: '#contact',
    className: '',
  },
  {
    index: '05',
    title: 'Sorcery Warfare UI',
    type: 'GAME UI / VISUAL SYSTEM',
    year: '',
    image: '/assets/game-ui-cover.png',
    pages: gameUiPages,
    description: 'Sorcery Warfare UI is a game interface design project built around a stylized fantasy action game. The work develops a cohesive visual system across the start screen, main lobby, combat selection, rewards, and event pages, with a focus on hierarchy, color consistency, icon language, and moment-to-moment usability.',
    tags: ['GAME UI', 'PHOTOSHOP', 'VISUAL SYSTEM', 'PROTOTYPING'],
    role: 'UI DESIGN / VISUAL DEVELOPMENT',
    url: '#contact',
    className: '',
  },
  {
    index: '06',
    title: 'ROBOT LAB',
    type: 'ROBOTICS / CREATIVE EXPERIMENTS',
    year: '',
    coverVideo: robotLabVideos[0],
    videos: robotLabVideos,
    hideIntro: true,
    description: '',
    tags: [],
    role: '',
    url: '#contact',
    className: '',
  },
]

const capabilities = [
  {
    number: '01',
    title: 'Product Thinking',
    english: 'PRODUCT THINKING',
    text: 'I understand what a product needs to achieve, write clear CRD documents, and use user data, market feedback, and operational signals to guide decisions.',
    tags: ['CRD', 'USER INSIGHTS', 'MARKET FEEDBACK'],
  },
  {
    number: '02',
    title: 'Concept Design',
    english: 'CONCEPT DESIGN',
    text: 'I design aesthetics and worldbuilding from the user perspective, balancing experience goals, visual storytelling, and cross-cultural understanding.',
    tags: ['USER PERSPECTIVE', 'WORLD BUILDING', 'CROSS-CULTURAL'],
  },
  {
    number: '03',
    title: 'Brand Operations',
    english: 'BRAND OPERATIONS',
    text: 'I connect positioning, content planning, campaign execution, channel performance, and community feedback to build a consistent and measurable brand.',
    tags: ['CONTENT STRATEGY', 'CAMPAIGN', 'GROWTH'],
  },
  {
    number: '04',
    title: 'AI Creative Workflow',
    english: 'AI CREATIVE WORKFLOW',
    text: 'Across 2D, 3D, e-commerce interaction, web experiences, and game design, I use AI to turn ideas into testable prototypes quickly.',
    tags: ['AI PROTOTYPE', '2D / 3D', 'INTERACTION'],
  },
]

const galaxyFocal = [0.58, 0.48]
const galaxyRotation = [1, 0.12]

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow arrow--diagonal' : 'arrow'} aria-hidden="true">→</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerPinned, setHeaderPinned] = useState(false)

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frameId

    const updateHeader = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const hero = document.querySelector('.hero')
        const threshold = hero ? hero.offsetTop + hero.offsetHeight - 96 : window.innerHeight
        setHeaderPinned(window.scrollY >= threshold)
      })
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('resize', updateHeader)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className={headerPinned ? 'site-header is-floating' : 'site-header'}>
        <a className="brand" href="#top" aria-label="Back to homepage">
          <img className="brand-logo" src="/assets/portfolio-logo.svg" alt="" aria-hidden="true" />
          <span className="brand-copy">PORTFOLIO</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#profile" onClick={closeMenu}>ABOUT</a>
          <a href="#star-exploration" onClick={closeMenu}>STAR EXPLORATION</a>
          <a href="#work" onClick={closeMenu}>WORK</a>
          <a href="#capabilities" onClick={closeMenu}>CAPABILITIES</a>
        </nav>
        <a className="header-contact" href="mailto:z5455472@ad.unsw.edu.au">
          <span>LET'S TALK</span><Arrow diagonal />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-galaxy" aria-hidden="true">
          <Galaxy
            focal={galaxyFocal}
            rotation={galaxyRotation}
            starSpeed={0.42}
            density={1.55}
            hueShift={285}
            speed={0.72}
            glowIntensity={0.38}
            saturation={0.82}
            mouseInteraction
            mouseRepulsion
            repulsionStrength={1.15}
            repulsionRadius={0.13}
            twinkleIntensity={0.48}
            rotationSpeed={0.035}
            transparent={false}
          />
        </div>
        <div className="hero-character" aria-hidden="true">
          <ChromaKeyVideo
            src="/assets/hero-cover-video.mp4"
            className="hero-character-video"
          />
        </div>
        <div className="hero-content page-shell">
          <div className="hero-wordmark">
            <span className="wordmark-caption">IMAGINATION, SHAPED INTO VISUAL SYSTEMS</span>
            <h1>IMAGINED<span className="accent-dot">.</span></h1>
            <span className="wordmark-sub">WORLDS / IDENTITIES / FUTURES</span>
          </div>

          <aside className="hero-rail hero-rail--right">
            <a href="#profile"><Arrow /></a>
            <span>SCROLL TO EXPLORE</span>
          </aside>

          <div className="hero-footer-grid">
            <p className="hero-footer-title">WHO<br />I AM?</p>
            <p className="hero-intro"><b>Z</b>Product-minded visual designer connecting content, interaction, concept design and AI-assisted prototyping.</p>
            <div className="hero-availability">
              <p>OPEN FOR<br />SELECTED PROJECTS</p>
              <a href="mailto:z5455472@ad.unsw.edu.au"><span>LET'S TALK</span><Arrow diagonal /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="profile section-space" id="profile">
        <div className="profile-shell page-shell">
        <div className="section-heading" data-reveal>
          <span className="section-index">01 / PROFILE</span>
          <h2>DESIGN IS NOT ONLY ABOUT CREATING NEW EXPERIENCES,<br />IT IS ALSO ABOUT SOLVING PROBLEMS.</h2>
        </div>

        <div className="profile-layout">
          <figure className="portrait-wrap" data-reveal>
            <div className="portrait-interactive-frame">
              <InteractivePortrait />
            </div>
            <figcaption>INTERACTIVE PORTRAIT / MOVE TO REVEAL</figcaption>
          </figure>

          <div className="profile-content" data-reveal>
            <p className="profile-lead">ZHIJIE YOU (Yozzie), a product-minded content operations and visual design candidate.</p>
            <p className="body-copy">With a background in UI/UX, animation, game concept design, and AI-assisted visual systems, I focus on creating engaging digital content, improving user experience, and supporting product communication through clear visual storytelling.</p>
            <p className="body-copy">PHONE · 1576932999</p>
            <a className="text-link" href="mailto:z5455472@ad.unsw.edu.au">Z5455472@AD.UNSW.EDU.AU <Arrow diagonal /></a>
          </div>

          <aside className="profile-meta" data-reveal>
            <div>
              <span>DISCIPLINES</span>
              <p>Product Strategy<br />Concept Design<br />Brand Operations<br />AI Prototyping</p>
            </div>
            <div>
              <span>TOOLS</span>
              <p>Photoshop · Blender<br />Figma · Unreal Engine<br />ComfyUI · Runway<br />Notion · Analytics</p>
            </div>
          </aside>
        </div>

        <div className="stats" data-reveal>
          <div><strong>04</strong><span>YEARS OF DESIGN EXPERIENCE</span></div>
          <div><strong>14</strong><span>PROJECTS COMPLETED</span></div>
          <div><strong>04</strong><span>PRACTICE COLLABORATIONS</span></div>
          <div><strong>01</strong><span>LAUNCHED PRODUCT / GOVERNMENT-BACKED</span></div>
        </div>
        </div>
      </section>

      <StarExploration />

      <section className="work section-space" id="work">
        <div className="page-shell">
          <div className="work-header" data-reveal>
            <div>
              <span className="section-index">03 / SELECTED WORK</span>
              <h2>SELECTED<br /><em>PROJECTS</em></h2>
            </div>
            <div className="work-feature-preview">
              <iframe src="/assets/particlefy-work.html" title="Interactive particle vehicle" loading="lazy" />
              <span>INTERACTIVE PARTICLE VEHICLE</span>
            </div>
          </div>
        </div>

        <div className="page-shell" data-reveal>
          <ProjectCarousel projects={projects} />
        </div>
      </section>

      <section className="capabilities section-space page-shell" id="capabilities">
        <div className="capabilities-heading" data-reveal>
          <span className="section-index">04 / CAPABILITIES</span>
          <h2>FROM THE FIRST SKETCH<br />TO THE <em>FINAL SYSTEM.</em></h2>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number} data-reveal>
              <div className="capability-top">
                <span>{capability.number}</span>
                <Arrow diagonal />
              </div>
              <div>
                <p className="capability-en">{capability.english}</p>
                <h3>{capability.title}</h3>
                <p className="capability-text">{capability.text}</p>
              </div>
              <div className="tag-list">
                {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-orb" aria-hidden="true" />
        <div className="contact-grid" aria-hidden="true" />
        <div className="contact-inner page-shell">
          <span className="section-index">05 / CONTACT</span>
          <div className="contact-main contact-main--model" data-reveal>
            <div className="contact-copy">
              <p>HAVE A PROJECT IN MIND?</p>
              <h2>LET'S CREATE<br /><em>SOMETHING</em><br />UNEXPECTED.</h2>
              <span>DRAG TO ROTATE · SCROLL TO ZOOM</span>
            </div>
            <div className="contact-model-stage">
              <ModelViewer
                url="/assets/toy-car.glb"
                width="100%"
                height="100%"
                modelXOffset={0.08}
                modelYOffset={-0.02}
                defaultRotationX={-28}
                defaultRotationY={8}
                defaultZoom={1.15}
                minZoomDistance={1.4}
                maxZoomDistance={5}
                enableMouseParallax
                enableManualRotation
                enableHoverRotation
                enableManualZoom
                fadeIn
                autoRotate
                autoRotateSpeed={0.45}
                showScreenshotButton={false}
              />
            </div>
          </div>
          <a className="contact-email" href="mailto:z5455472@ad.unsw.edu.au" data-reveal>
            <span>Z5455472@AD.UNSW.EDU.AU</span><Arrow diagonal />
          </a>
          <div className="footer-meta">
            <p>VISUAL / CONCEPT / BRAND / AI DESIGN</p>
            <div className="socials">
              <a href="#top">BEHANCE ↗</a>
              <a href="#top">INSTAGRAM ↗</a>
              <a href="#top">LINKEDIN ↗</a>
            </div>
            <p>© ZHIJIE YOU / YOZZIE</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
