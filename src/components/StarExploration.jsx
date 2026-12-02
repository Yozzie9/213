import { useCallback, useEffect, useRef, useState } from 'react'
import './StarExploration.css'

const A = '/assets/star-exploration'

const facts = [
  ['ROLE', 'Team lead · Game designer (systems & UX) · Art direction'],
  ['TEAM', 'Zhijie You + Kai Yu (character), with an AI-integrated pipeline'],
  ['ENGINE', 'Godot 4.7.2 · Windows PC'],
  ['TIMELINE', 'Sep – Nov 2026 · 24 builds'],
  ['CONTEXT', 'UNSW DART9005 Capstone Studio'],
]

const loop = [
  ['01', 'LAND', 'Start at the ship with one auto-firing weapon.'],
  ['02', 'EXPLORE', 'Cross four biomes, gather crystals, level up and build a loadout.'],
  ['03', 'CLEAR THE GUARDS', 'Defeat the tower robots and take their gears.'],
  ['04', 'REPAIR', 'Hold E, pay 8 / 12 / 16 crystals and defend three rounds.'],
  ['05', 'DECIDE', 'Push on to the next tower, or fly home and keep what you have.'],
]

const pillars = [
  ['01', 'Free discovery', 'The planet is explored by curiosity and landmarks, not by a list of markers.'],
  ['02', 'Growth with a cost', 'Every purchase is a trade-off, but no single choice can lock a run.'],
  ['03', 'Active tower defence', 'Movement and skills share the pressure; every attack is readable and dodgeable.'],
  ['04', 'Choosing when to go home', 'The risk is what you have not banked yet, and the way back is still part of the game.'],
]

const numbers = [
  ['24', 'BUILDS · 12 OCT – 24 NOV'],
  ['04', 'BIOMES ON ONE SPHERE'],
  ['08', 'WEAPONS × 3 LEVELS'],
  ['03', 'SIGNAL TOWERS'],
  ['02', 'BOSSES'],
  ['157', 'SOUND EVENTS'],
]

const shot = (file, date, label, source, fit = 'cover') => ({ src: `${A}/${file}`, date, label, source, fit })

const timeline = [
  {
    when: 'SEP · WEEKS 1–3',
    title: 'From a flat map to a planet',
    text: [
      'I first tried a 2D, top-down version in the spirit of Brotato, then moved to a stylised 3D planet, partly because Kai Yu’s career direction is 3D.',
      'Before any gameplay existed, I tested whether a whole planet could carry the game: generated test globes first, then a walkable prototype with radial gravity. By 1 October the planet had four regions and regional weather, and my design document (v1.0, 3 October) fixed the rules for everything that followed.',
    ],
    media: [
      { type: 'strip', items: [
        shot('concept-style-target.webp', '28 SEP', 'Style target', 'AI concept image'),
        shot('early-globe-test.webp', '28 SEP', 'First globe test', 'Procedural sphere'),
        shot('early-walkable-prototype.webp', 'LATE SEP', 'Walkable prototype', 'Radial gravity'),
        shot('early-four-regions.webp', '1 OCT', 'Four regions', 'First biome layout'),
      ] },
      { type: 'compare', before: `${A}/slider-planet-oct.webp`, after: `${A}/slider-planet-nov.webp`, beforeLabel: '1 OCT 2026', afterLabel: '28 NOV · FINAL', caption: 'Drag to compare the planet on 1 October with the final build.' },
    ],
  },
  {
    when: 'OCT 12–14',
    title: 'A playable loop on placeholders',
    text: [
      'Four milestones in three days turned the rules into a loop: combat and the three-round tower repair; the minimap, interaction highlights and grass streaming; creatures, attack effects and hit feedback; then weapons, the workbench shop and the day–night cycle. Each one started from my written request.',
      'My original hook, a music-driven QTE with a different 90-second repair mini-game for every round, was too complex for our timeline. I replaced it with hold-to-repair and protected the loop instead, so by the Week 7 presentation the game could be played from landing to the first repaired tower.',
    ],
    media: [
      { type: 'strip', items: [
        shot('design-gdd-repair.webp', '3 OCT', 'Planned: three repair mini-games', 'My design document (Chinese)', 'contain'),
        shot('early-repair-hold-e.webp', '13 OCT', 'Built: hold E to repair', 'Automated test render'),
        shot('final-repair.webp', '28 NOV', 'Repair round, final build', 'Recorded on my laptop'),
      ] },
      { type: 'pair', title: 'Growth: from diagram to screen', items: [
        shot('design-growth-flow.webp', '30 SEP', 'One-run growth flow v0.1', 'Loop diagram (Chinese)', 'contain'),
        shot('early-cards.webp', '12 OCT', 'First level-up cards', 'Text only'),
        shot('final-cards.webp', '28 NOV', 'Final cards', 'Icons and upgrade levels'),
      ] },
    ],
  },
  {
    when: 'OCT 13 → NOV 28',
    title: 'Readable combat',
    text: [
      'Combat follows one rule from my design document: every attack is announced on the ground, and its direction is fixed when the warning appears, so it can be dodged by walking.',
      'Free CC0 creatures stood in while the rules were tuned: hordes of 30 to 50, three-phase attacks, hit flash and knock-back. The same rule carried over to both bosses.',
    ],
    media: [
      { type: 'strip', items: [
        shot('early-creatures.webp', '13 OCT', 'Placeholder creatures', 'Free CC0 models'),
        shot('early-slam-warning.webp', '13 OCT', 'Warning before a slam', 'Double ring on the ground'),
        shot('final-boss-slam.webp', '28 NOV', 'Boss slam', 'Same rule, final build'),
      ] },
    ],
  },
  {
    when: 'NOV 2–8',
    title: 'Our own models replace the placeholders',
    text: [
      'I generated base meshes in Tripo from our concept images, then retopologised and UV-unwrapped them in Blender. The ship, supply drone and three towers arrived on 2 November; my eight weapons, each with three visible upgrade levels, on 8 November.',
      'Scale was a design question, not only an art one: we rendered the ship at 18, 22, 26 and 30 metres beside the 2.1-metre astronaut and settled on 24, where the hatch is taller than the character.',
    ],
    media: [
      { type: 'compare', before: `${A}/slider-weapons-kit.webp`, after: `${A}/slider-weapons-mine.webp`, beforeLabel: 'PLACEHOLDER KIT', afterLabel: 'MY EIGHT WEAPONS', ratio: '1944 / 843', caption: 'Same layout, same scale: the free placeholder kit we tested with against my eight weapons at levels 1–3.' },
      { type: 'strip', items: [
        shot('concept-tower.webp', '28 SEP', 'First tower idea', 'AI concept image'),
        shot('towers-blender.webp', 'BY 2 NOV', 'My retopology and UVs', 'Tripo base meshes in Blender', 'contain'),
        shot('tower-in-engine.webp', '2 NOV', 'Tower 2 in the engine', 'Automated test render'),
        shot('final-tower3.webp', '28 NOV', 'Tower 3 under attack', 'Recorded on my laptop'),
      ] },
      { type: 'figure', item: shot('ship-scale-study.webp', '2 NOV', 'Ship scale study', '18 / 22 / 26 / 30 m beside the 2.1 m astronaut', 'natural'), narrow: true },
    ],
  },
  {
    when: 'NOV 2–13',
    title: 'UI: function first, then visual design',
    text: [
      'The first HUD and shop were functional developer screens. On 2 November I set the UI’s scope and eight decisions (Esc-only pause, no help bar, a Yooni portrait, no gamepad), which went into a 22-screen plan drafted with Claude. On 5 November I asked for the shop to pause the game, because players were being attacked while they shopped.',
      'On 8 November I made three mock-ups with ChatGPT image generation and checked them against the real controls; the action bar, for example, had to follow the real key order. The UI was then built in nine review rounds by 13 November, under my rule that every screen must still fit at 130% text size.',
    ],
    media: [
      { type: 'strip', items: [
        shot('early-hud.webp', '13 OCT', 'First HUD and minimap', 'Automated test render'),
        shot('mockup-hud.webp', '8 NOV', 'HUD mock-up', 'My ChatGPT image'),
        shot('final-combat-hud.webp', '28 NOV', 'Final HUD', 'Recorded on my laptop'),
      ] },
      { type: 'strip', items: [
        shot('early-shop.webp', '14 OCT', 'First shop', 'World kept running'),
        shot('mockup-shop.webp', '8 NOV', 'Shop mock-up', 'My ChatGPT image'),
        shot('final-shop.webp', '28 NOV', 'Final shop', 'Game paused while shopping'),
      ] },
    ],
  },
  {
    when: 'NOV 14–17',
    title: 'Environment art round and bosses',
    text: [
      'Art round 1 replaced the first environment assets with a cartoon set, and every view was compared from the same camera, before and after. The two bosses followed on 17 November.',
    ],
    media: [
      { type: 'compare-row', items: [
        { before: `${A}/slider-forest-nov14.webp`, after: `${A}/slider-forest-nov16.webp`, beforeLabel: '14 NOV', afterLabel: '16 NOV', caption: 'Forest, same camera' },
        { before: `${A}/slider-desert-nov14.webp`, after: `${A}/slider-desert-nov16.webp`, beforeLabel: '14 NOV', afterLabel: '16 NOV', caption: 'Desert, same camera' },
      ] },
      { type: 'strip', items: [
        shot('early-desert.webp', '1 OCT', 'First desert pass', 'Automated test render'),
        shot('final-desert-storm.webp', '28 NOV', 'Final desert, sandstorm', 'Recorded on my laptop'),
        shot('final-boss-ring.webp', '28 NOV', 'Boss defeated, tower back online', 'Recorded on my laptop'),
      ] },
    ],
  },
  {
    when: 'NOV 17–28',
    title: 'Character, sound and the opening film',
    text: [
      'I briefed Kai Yu with a concept image, a 20,000-face budget and an animation list. When the model arrived three weeks late, we had kept testing with a placeholder astronaut and had an export specification ready, so Yooni was in the game within a day, with procedural walking and his roll and back-dodge tied to the dash. His textures did not make it in time.',
      'I rejected a first set of free sounds; the final game uses 157 sound events built from professional Sonniss recordings. The 58-second opening film was generated in Seedance 2.5 from my script, storyboard and three-view designs.',
    ],
    media: [
      { type: 'strip', items: [
        shot('yooni-concept.webp', '3 SEP', 'Character concept', 'The image in my brief', 'contain'),
        shot('yooni-placeholder.webp', '14 OCT', 'Placeholder astronaut', 'Automated test render'),
        shot('yooni-maya.webp', 'NOV', 'Model in Maya', 'Kai Yu’s work', 'contain'),
        shot('yooni-arnold.webp', 'NOV', 'Render in Arnold', 'Kai Yu’s work', 'contain'),
        shot('final-desert-yooni.webp', '28 NOV', 'Yooni in the final build', 'Recorded on my laptop'),
      ] },
    ],
  },
]

const thenNow = [
  ['Planet', 'Grey or snowy test globes', 'One sphere, four biomes, regional weather, day and night'],
  ['Finding towers', 'Planned: no markers, only landmarks', 'Towers on the minimap, screen markers with walking distance, an objective card'],
  ['Tower repair', 'Planned: three 90-second mini-games', 'Gears from the guards, 8 / 12 / 16 crystals, hold E, three defended rounds, two bosses'],
  ['Combat', 'One auto-firing carbine, stand-in creatures', 'Eight weapons in two hands, hordes of 30–50, ground warnings, hit flash and knock-back'],
  ['Growth', 'Text-only level-up cards', 'Cards with icons and levels, a shop with 12 accessories, a supply drone'],
  ['Buildings', 'Simple procedural ship (about 13 m) and towers', 'My ship (24 m), drone and three towers, fitted to the ground'],
  ['UI', 'Developer HUD with a key-help bar; shop did not pause', 'HUD from my mock-ups with an animated Yooni portrait; shop pauses; text at 100–130%'],
  ['Character', 'Placeholder astronaut', 'Kai Yu’s Yooni, with procedural walking and his roll and back-dodge'],
  ['Sound', 'Synthesised placeholders, then a free set I rejected', '157 sound events from Sonniss recordings, with day, night, battle and boss music'],
]

const lessons = [
  ['Cutting the music QTE', 'My most original idea was also the riskiest. Replacing it with hold-to-repair protected the loop, but the game lost its most distinctive mechanic.', 'Prototype the riskiest mechanic first, before content is built around it.'],
  ['A whole planet vs performance', 'Grass now streams ahead of the player on background threads: 56% → 98.9% ready while sprinting, and the slowest frames fell from 9 ms to 2 ms.', 'Set a performance budget per biome from day one, and test on the target hardware every round.'],
  ['When a hand-off slips', 'The character model arrived three weeks late. With a placeholder and an export specification ready, it was in the game within a day.', 'Ask for a rough blockout early, and build buffers into every milestone.'],
]

const gallery = [
  shot('final-planet.webp', '', 'The planet from orbit', ''),
  shot('final-desert-yooni.webp', '', 'Yooni in the desert', ''),
  shot('final-forest.webp', '', 'Forest', ''),
  shot('final-combat-hud.webp', '', 'Melee weapons in the snow', ''),
  shot('final-repair.webp', '', 'Starting a repair round', ''),
  shot('final-boss-ring.webp', '', 'Boss defeated, tower back online', ''),
  shot('final-tower3.webp', '', 'First wave at tower 3', ''),
  shot('final-shop.webp', '', 'Workbench shop', ''),
  shot('final-boss-slam.webp', '', 'Boss slam', ''),
]

function GameplayVideo() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)
  const start = () => {
    setPlaying(true)
    ref.current?.play()
  }
  return (
    <div className={playing ? 'sx-video-frame is-playing' : 'sx-video-frame'}>
      <video
        ref={ref}
        poster={`${A}/poster.jpg`}
        controls={playing}
        preload="metadata"
        playsInline
        onPlay={() => setPlaying(true)}
      >
        <source src={`${A}/gameplay-90s.webm`} type="video/webm" />
        <source src={`${A}/gameplay-90s.mp4`} type="video/mp4" onError={() => setMissing(true)} />
      </video>
      {!playing && !missing && (
        <button className="sx-play" type="button" onClick={start} aria-label="Play the 90-second gameplay trailer">
          <span className="sx-play-ring" aria-hidden="true"><span className="sx-play-tri" /></span>
          <span className="sx-play-copy">PLAY<br />GAMEPLAY TRAILER · 1:30</span>
        </button>
      )}
      {missing && <span className="sx-video-soon">GAMEPLAY VIDEO COMING SOON</span>}
    </div>
  )
}

function Compare({ before, after, beforeLabel, afterLabel, ratio = '16 / 9', caption }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="sx-compare-wrap">
      <div className="sx-compare" style={{ aspectRatio: ratio, '--pos': `${pos}%` }}>
        <img src={after} alt={`${afterLabel}`} loading="lazy" draggable="false" />
        <div className="sx-compare-before">
          <img src={before} alt={`${beforeLabel}`} loading="lazy" draggable="false" />
        </div>
        <div className="sx-compare-line" aria-hidden="true"><span>‹ ›</span></div>
        <span className="sx-tag sx-tag--then">{beforeLabel}</span>
        <span className="sx-tag sx-tag--now">{afterLabel}</span>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(event) => setPos(Number(event.target.value))}
          aria-label={`Compare ${beforeLabel} with ${afterLabel}`}
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Shot({ item, onOpen }) {
  return (
    <figure className="sx-shot">
      <button type="button" className="sx-shot-media" onClick={() => onOpen(item)} aria-label={`Enlarge: ${item.label}`}>
        <span className={`sx-shot-frame${item.fit === 'contain' ? ' is-contain' : ''}${item.fit === 'natural' ? ' is-natural' : ''}`}>
          <img src={item.src} alt={item.label} loading="lazy" />
        </span>
      </button>
      <figcaption>
        {item.date && <b>{item.date}</b>}
        <span className="sx-shot-label">{item.label}</span>
        {item.source && <span className="sx-shot-source">{item.source}</span>}
      </figcaption>
    </figure>
  )
}

function Media({ block, onOpen }) {
  if (block.type === 'compare') return <Compare {...block} />
  if (block.type === 'compare-row') {
    return (
      <div className="sx-compare-row">
        {block.items.map((item) => <Compare key={item.caption} {...item} />)}
      </div>
    )
  }
  if (block.type === 'figure') {
    return (
      <div className={block.narrow ? 'sx-figure sx-figure--narrow' : 'sx-figure'}>
        <Shot item={block.item} onOpen={onOpen} />
      </div>
    )
  }
  return (
    <div className="sx-strip-wrap">
      {block.title && <p className="sx-media-title">{block.title}</p>}
      <div className="sx-strip" style={{ '--n': block.items.length }}>
        {block.items.map((item) => <Shot key={item.src} item={item} onOpen={onOpen} />)}
      </div>
    </div>
  )
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, onClose])
  if (!item) return null
  return (
    <div className="sx-lightbox" role="dialog" aria-modal="true" aria-label={item.label} onClick={onClose}>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.label} />
        <figcaption>
          {item.date && <b>{item.date}</b>} {item.label}{item.source ? ` — ${item.source}` : ''}
        </figcaption>
      </figure>
      <button type="button" className="sx-lightbox-close" onClick={onClose}>CLOSE ✕</button>
    </div>
  )
}

export default function StarExploration() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section className="sx section-space" id="star-exploration" aria-labelledby="sx-title">
      <div className="sx-sky" aria-hidden="true" />
      <div className="page-shell sx-inner">
        <header className="sx-masthead" data-reveal>
          <div className="sx-masthead-copy">
            <div className="sx-kicker">
              <span className="section-index">02 / FEATURED PROJECT</span>
              <span className="sx-pill">CAPSTONE · 2026</span>
            </div>
            <h2 id="sx-title" className="sx-title">STAR<br /><em>Exploration</em></h2>
            <p className="sx-cn">星际探险</p>
            <p className="sx-lede">A 3D roguelike set on a small planet you can walk all the way around. Land, explore four biomes, repair three signal towers under attack, then decide whether to push on or fly home with what you have.</p>
          </div>
          <div className="sx-planet" aria-hidden="true">
            <svg className="sx-orbits sx-orbits--back" viewBox="0 0 600 600">
              <g transform="rotate(-16 300 300)">
                <path d="M8 300 A292 86 0 0 1 592 300" />
                <circle r="4.5" className="sx-orbit-dot">
                  <animateMotion dur="16s" repeatCount="indefinite" path="M8 300 A292 86 0 1 1 592 300 A292 86 0 1 1 8 300" />
                </circle>
              </g>
              <g transform="rotate(12 300 300)"><path className="sx-orbit-faint" d="M40 300 A260 58 0 0 1 560 300" /></g>
            </svg>
            <img src={`${A}/planet-disc.webp`} alt="" />
            <svg className="sx-orbits sx-orbits--front" viewBox="0 0 600 600">
              <g transform="rotate(-16 300 300)"><path d="M592 300 A292 86 0 0 1 8 300" /></g>
              <g transform="rotate(12 300 300)"><path className="sx-orbit-faint" d="M560 300 A260 58 0 0 1 40 300" /></g>
            </svg>
            <span className="sx-planet-tag">FINAL BUILD · 28 NOV 2026</span>
          </div>
          <dl className="sx-facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </header>

        <figure className="sx-video" data-reveal>
          <GameplayVideo />
          <figcaption>
            <span>90-SECOND GAMEPLAY TRAILER · IN-ENGINE FOOTAGE FROM THE FINAL BUILD</span>
            <span>MUSIC: “STARFIRE” BY SCOTT BUCKLEY (CC BY 4.0)</span>
          </figcaption>
        </figure>

        <div className="sx-overview" data-reveal>
          <div className="sx-idea">
            <p className="sx-label">THE IDEA</p>
            <p className="sx-big">I started from the tiny planets in <em>The Little Prince</em>: a whole world you can walk around reads very differently from a flat map.</p>
            <p className="sx-body">A lone explorer, Yooni, lands on a small round planet where company robots have shut down three signal towers. The player crosses snow, sand, forest and meadow, gathers crystals and builds a loadout of auto-firing weapons. Each tower must be held through three repair rounds against waves of creatures, and at the first two towers, a boss. Every repaired tower raises the question the game is built on: push on to the next one, or walk back to the ship and keep what you have.</p>
          </div>
          <div className="sx-loop-wrap">
            <p className="sx-label">THE CORE LOOP</p>
            <ol className="sx-loop">
              {loop.map(([n, t, d]) => (
                <li key={n}><span className="sx-loop-n">{n}</span><div><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ol>
            <p className="sx-loop-back">↺ PUSH ON: BACK TO 02 FOR THE NEXT TOWER</p>
          </div>
        </div>

        <div className="sx-pillars" data-reveal>
          {pillars.map(([n, t, d]) => (
            <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>

        <div className="sx-numbers" data-reveal>
          {numbers.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
        </div>

        <div className="sx-process">
          <div className="sx-process-head" data-reveal>
            <p className="sx-label">HOW IT WAS MADE</p>
            <h3>From the first test globe<br />to the <em>final build.</em></h3>
            <p className="sx-body">Every round followed the same loop: I wrote a request with the rule, the numbers and references; an AI coding agent built it in a copy of the project with automated tests; I reviewed the screenshots and results, and only then was it installed behind a checkpoint and play-tested on my laptop. My notes became the next request. Automated test renders below come from the cloud copy of the project, so they show how a build looked, not how it ran.</p>
          </div>

          <ol className="sx-timeline">
            {timeline.map((stage, i) => (
              <li className="sx-stage" key={stage.title} data-reveal>
                <div className="sx-stage-rail">
                  <span className="sx-stage-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sx-stage-when">{stage.when}</span>
                </div>
                <div className="sx-stage-body">
                  <h4>{stage.title}</h4>
                  <div className="sx-stage-text">{stage.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</div>
                  <div className="sx-stage-media">
                    {stage.media.map((block, j) => <Media key={j} block={block} onOpen={setOpen} />)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="sx-then-now" data-reveal>
          <div className="sx-then-now-head">
            <p className="sx-label">FIRST VERSION → FINAL BUILD</p>
            <div className="sx-then-now-cols" aria-hidden="true"><span>THEN</span><span>NOW</span></div>
          </div>
          {thenNow.map(([area, then, now]) => (
            <div className="sx-tn-row" key={area}>
              <span className="sx-tn-area">{area}</span>
              <span className="sx-tn-then">{then}</span>
              <span className="sx-tn-arrow" aria-hidden="true">→</span>
              <span className="sx-tn-now">{now}</span>
            </div>
          ))}
        </div>

        <div className="sx-lessons" data-reveal>
          <p className="sx-label">CHALLENGES · WHAT I LEARNED</p>
          <div className="sx-lesson-grid">
            {lessons.map(([t, d, l], i) => (
              <article key={t}>
                <span className="sx-lesson-n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <p className="sx-lesson-learn"><b>Lesson</b>{l}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="sx-gallery" data-reveal>
          <p className="sx-label">FINAL BUILD · RECORDED ON MY LAPTOP, 28 NOVEMBER 2026</p>
          <div className="sx-gallery-grid">
            {gallery.map((item) => (
              <button type="button" key={item.src} className="sx-gallery-item" onClick={() => setOpen(item)}>
                <img src={item.src} alt={item.label} loading="lazy" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="sx-credits" data-reveal>
          <div>
            <p className="sx-label">MY PART</p>
            <p>Concept and game design, systems and UX, art direction, UI planning and mock-ups, the props, towers, weapons and bosses (Tripo base meshes with my own retopology and UVs), the opening film, and producing the AI-integrated pipeline.</p>
          </div>
          <div>
            <p className="sx-label">KAI YU</p>
            <p>The protagonist Yooni: model, textures and animation in Maya, Substance Painter and Arnold.</p>
          </div>
          <div>
            <p className="sx-label">AI IN THE PIPELINE</p>
            <p>Claude built the systems I specified inside Godot; Codex reviewed builds and sliced UI assets; Tripo generated base meshes; Midjourney and ChatGPT image generation produced concept and UI images; Seedance 2.5 generated the opening film. I reviewed and play-tested every change before it went into the game.</p>
          </div>
          <div>
            <p className="sx-label">SOUND & ASSETS</p>
            <p>Sound effects from Sonniss #GameAudioGDC recordings. Music by Scott Buckley (CC BY 4.0), MintoDog and Alex McCulloch (CC0). Free CC0 and CC BY assets used in development and in the final build are credited in the game.</p>
          </div>
        </div>
      </div>
      <Lightbox item={open} onClose={close} />
    </section>
  )
}
