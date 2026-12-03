// Schematic SVG illustrations for each stitch type.
// These are drawn with code so no image files are needed.

const THREAD = '#b3442e'
const FABRIC = '#f7edd8'
const FABRIC_EDGE = '#d9c9a3'

function Fabric({ children, folded = false }) {
  return (
    <>
      <rect x="10" y="30" width="380" height="140" rx="10" fill={FABRIC} stroke={FABRIC_EDGE} strokeWidth="3" />
      {folded && (
        <rect x="10" y="30" width="380" height="55" rx="10" fill="#efe0bf" stroke={FABRIC_EDGE} strokeWidth="3" />
      )}
      {children}
    </>
  )
}

export default function StitchIllustration({ type, label = true }) {
  const captions = {
    running: 'Running Stitch',
    backstitch: 'Backstitch',
    basting: 'Basting Stitch',
    blanket: 'Blanket Stitch',
    slip: 'Slip Stitch',
    tools: 'Sewing Tools',
  }

  return (
    <figure className="stitch-fig">
      <svg viewBox="0 0 400 200" role="img" aria-label={captions[type] || type}>
        {type === 'running' && (
          <Fabric>
            {/* short dashes in and out of the fabric */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <line
                key={i}
                x1={50 + i * 42}
                y1="100"
                x2={72 + i * 42}
                y2="100"
                stroke={THREAD}
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
            {/* needle */}
            <line x1="380" y1="60" x2="380" y2="115" stroke="#888" strokeWidth="4" strokeLinecap="round" />
            <circle cx="380" cy="58" r="6" fill="none" stroke="#888" strokeWidth="3" />
          </Fabric>
        )}

        {type === 'backstitch' && (
          <Fabric>
            {/* overlapping solid line */}
            <line x1="50" y1="100" x2="352" y2="100" stroke={THREAD} strokeWidth="5" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line
                key={i}
                x1={70 + i * 42}
                y1="93"
                x2={70 + i * 42}
                y2="107"
                stroke={THREAD}
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
          </Fabric>
        )}

        {type === 'basting' && (
          <Fabric>
            {/* long loose dashes */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={45 + i * 70}
                y1="100"
                x2={95 + i * 70}
                y2="100"
                stroke={THREAD}
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
          </Fabric>
        )}

        {type === 'blanket' && (
          <>
            <rect x="10" y="90" width="380" height="80" rx="10" fill={FABRIC} stroke={FABRIC_EDGE} strokeWidth="3" />
            {/* loops along top edge */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} stroke={THREAD} strokeWidth="5" fill="none" strokeLinecap="round">
                <line x1={60 + i * 55} y1="50" x2={60 + i * 55} y2="115" />
                <line x1={60 + i * 55} y1="50" x2={100 + i * 55} y2="50" />
              </g>
            ))}
            <line x1="60" y1="50" x2="330" y2="50" stroke={THREAD} strokeWidth="5" strokeLinecap="round" />
          </>
        )}

        {type === 'slip' && (
          <Fabric folded>
            {/* folded edge: hidden zigzag inside fold, tiny bites above */}
            <path
              d="M50 78 L90 62 L130 78 L170 62 L210 78 L250 62 L290 78 L330 62"
              fill="none"
              stroke={THREAD}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="10 6"
            />
            <text x="200" y="140" textAnchor="middle" fontSize="15" fill="#8a7a5a" fontStyle="italic">
              stitches hidden inside the fold
            </text>
          </Fabric>
        )}

        {type === 'tools' && (
          <>
            <rect x="10" y="30" width="380" height="140" rx="10" fill={FABRIC} stroke={FABRIC_EDGE} strokeWidth="3" />
            {/* needle */}
            <line x1="60" y1="70" x2="60" y2="140" stroke="#888" strokeWidth="5" strokeLinecap="round" />
            <circle cx="60" cy="66" r="7" fill="none" stroke="#888" strokeWidth="3" />
            {/* thread spool */}
            <rect x="115" y="60" width="30" height="70" rx="4" fill={THREAD} />
            <rect x="108" y="55" width="44" height="10" rx="4" fill="#c98a5e" />
            <rect x="108" y="125" width="44" height="10" rx="4" fill="#c98a5e" />
            {/* scissors */}
            <g stroke="#555" strokeWidth="4" fill="none" strokeLinecap="round">
              <line x1="190" y1="75" x2="240" y2="125" />
              <line x1="240" y1="75" x2="190" y2="125" />
              <circle cx="185" cy="132" r="9" />
              <circle cx="245" cy="132" r="9" />
            </g>
            {/* thimble */}
            <path d="M285 130 v-25 a18 18 0 0 1 36 0 v25 z" fill="#a8b6c4" stroke="#7a8b9c" strokeWidth="3" />
            {/* tape measure curve */}
            <path d="M335 130 q15 -30 30 -15 t20 -25" fill="none" stroke="#e0b23a" strokeWidth="8" strokeLinecap="round" />
          </>
        )}
      </svg>
      {label && <figcaption>{captions[type]}</figcaption>}
    </figure>
  )
}
