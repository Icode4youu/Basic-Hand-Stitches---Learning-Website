import { useEffect, useRef } from 'react'
import { useProgress } from '../context/ProgressContext'
import StitchIllustration from '../components/StitchIllustration'

// Study guide – reading material students must finish before Level 1.
// All content is derived from the GAMIFIED LEARNING MODULE document.

// --- YouTube IFrame API: pause all other players when one starts ---
let ytPromise = null
const players = new Set()

function loadYouTubeAPI() {
  if (ytPromise) return ytPromise
  ytPromise = new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT)
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(tag)
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      resolve(window.YT)
    }
  })
  return ytPromise
}

function YouTubeEmbed({ video, title }) {
  const mount = useRef(null)

  useEffect(() => {
    let player
    let dead = false
    loadYouTubeAPI().then((YT) => {
      if (dead || !mount.current) return
      player = new YT.Player(mount.current, {
        videoId: video,
        width: '100%',
        height: '100%',
        playerVars: { rel: 0, modestbranding: 1 },
        events: {
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) {
              players.forEach((p) => {
                if (p !== player) {
                  try { p.pauseVideo() } catch { /* not ready */ }
                }
              })
            }
          },
        },
      })
      players.add(player)
    })
    return () => {
      dead = true
      if (player) {
        players.delete(player)
        try { player.destroy() } catch { /* noop */ }
      }
    }
  }, [video])

  return (
    <div className="yt-embed">
      <div ref={mount} className="yt-mount" title={title} />
    </div>
  )
}

const stitches = [
  {
    name: 'Running Stitch',
    illustration: 'running',
    video: 'W4nhj8kMpAI',
    text: 'A simple stitch made by passing the needle in and out of the fabric. It consists of small, even stitches and is one of the simplest hand stitches.',
  },
  {
    name: 'Backstitch',
    illustration: 'backstitch',
    video: 'wkXhtkO0zK0',
    text: 'A stitch commonly used to join fabric securely with overlapping stitches. It is used to create a strong and durable seam.',
  },
  {
    name: 'Basting Stitch',
    illustration: 'basting',
    video: 'YsRer8fI8Eo',
    text: 'A temporary stitch used to hold fabric pieces together before permanent sewing. It is not meant for permanent seams.',
  },
  {
    name: 'Blanket Stitch',
    illustration: 'blanket',
    video: 'Wcf9iJHST94',
    text: 'A stitch that creates loops along the edge of the fabric. It can be used to finish fabric edges and for decorative edge finishing.',
  },
  {
    name: 'Slip Stitch',
    illustration: 'slip',
    video: 'chglZa9lQYk',
    text: 'A stitch designed to make nearly invisible stitches when joining folded fabric edges. It is commonly used for hemming.',
  },
]

const tools = [
  { name: 'Needle', note: 'Used to sew fabric by hand.' },
  { name: 'Thread', note: 'The material used to create stitches.' },
  { name: 'Tape measure', note: 'Used to measure fabric.' },
  { name: 'Thimble', note: 'Protects the finger while sewing.' },
  { name: 'Scissors', note: 'Used to cut thread and fabric.' },
  { name: 'Pin cushion', note: 'Used to hold and organize needles.' },
]

export default function StudyGuide() {
  const { studyDone, completeStudy } = useProgress()

  return (
    <div className="page lesson">
      <a href="#/" className="back-link">← Dashboard</a>
      <header className="lesson-header">
        <span className="lesson-num">Study Guide</span>
        <h1>Basic Hand Stitches</h1>
        <p className="page-sub">Read this guide carefully — you need to finish it before Level 1 unlocks.</p>
        {studyDone && <span className="done-chip">✓ Completed</span>}
      </header>

      <section className="lesson-block">
        <h2>What is sewing?</h2>
        <p>
          <strong>Sewing</strong> is the process of joining two pieces of fabric using a needle and
          thread. A <strong>stitch</strong> is a single movement of the needle and thread through the
          fabric — different stitches serve different purposes.
        </p>
      </section>

      <section className="lesson-block">
        <h2>Sewing tools</h2>
        <ul className="materials-list">
          {tools.map((t) => (
            <li key={t.name}>
              <strong>{t.name}</strong> — {t.note}
            </li>
          ))}
        </ul>
      </section>

      <section className="lesson-block">
        <h2>Preparing to sew</h2>
        <ol className="steps-list">
          {[
            'Gather the necessary sewing materials.',
            'Check the fabric and identify the area to be sewn.',
            'Measure and mark the fabric if necessary.',
            'Prepare the needle and thread.',
          ].map((s, i) => (
            <li key={i}>
              <span className="step-num">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <h3>Threading a needle</h3>
        <ol className="steps-list">
          {[
            'Cut an appropriate length of thread.',
            "Insert the end of the thread into the needle's eye.",
            "Pull the thread through the needle's eye.",
            'Tie a knot at the end of the thread.',
          ].map((s, i) => (
            <li key={i}>
              <span className="step-num">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <p>
          <strong>Remember:</strong> always secure the thread with a knot before stitching, and handle
          your sewing tools carefully — store them properly after use.
        </p>
      </section>

      <section className="lesson-block">
        <h2>The five basic hand stitches</h2>
        {stitches.map((s) => (
          <div key={s.name} className="guide-stitch">
            <div className="guide-stitch-row">
              <div className="guide-stitch-fig">
                <StitchIllustration type={s.illustration} label={false} />
              </div>
              <div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            </div>
            <YouTubeEmbed video={s.video} title={`${s.name} video tutorial`} />
            <a
              className="yt-link"
              href={`https://www.youtube.com/watch?v=${s.video}`}
              target="_blank"
              rel="noreferrer"
            >
              ▶ Watch on YouTube
            </a>
          </div>
        ))}
      </section>

      <nav className="lesson-nav">
        {studyDone ? (
          <a className="btn primary" href="#/level/1">Go to Level 1 →</a>
        ) : (
          <button
            className="btn primary"
            onClick={() => {
              completeStudy()
              window.location.hash = '#/level/1'
            }}
          >
            I've finished reading — unlock Level 1
          </button>
        )}
      </nav>
    </div>
  )
}
