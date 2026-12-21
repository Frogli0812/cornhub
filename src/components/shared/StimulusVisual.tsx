interface Props {
  kind: 'south-asia-map' | 'productivity-chain';
}

/**
 * Instructional SVG stimuli. These are schematic sketches for practicing
 * visual-source interpretation (AP Skill 4.D), not measured data.
 */
export function StimulusVisual({ kind }: Props) {
  if (kind === 'south-asia-map') {
    return (
      <figure className="stimulus">
        <svg viewBox="0 0 640 360" className="stimulus__svg" role="img" aria-labelledby="sa-map-title sa-map-desc">
          <title id="sa-map-title">Schematic map of South Asia showing chemical runoff and soil salinization</title>
          <desc id="sa-map-desc">
            A simplified outline of the South Asian subcontinent. Intensively irrigated grain districts in the
            northwest plains are shaded terracotta for soil salinization. River corridors flowing southeast carry
            hatched blue bands showing fertilizer runoff reaching waterways.
          </desc>
          <defs>
            <pattern id="runoff" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#6f92b8" opacity="0.35" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="#355e7a" strokeWidth="2" />
            </pattern>
            <pattern id="salt" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#b96550" opacity="0.55" />
              <circle cx="5" cy="5" r="1.4" fill="#f5f1e8" />
            </pattern>
          </defs>
          <rect width="640" height="360" fill="#dfe7ea" />
          {/* Simplified subcontinent */}
          <path
            d="M150 60 L230 40 L330 48 L420 40 L500 70 L520 120 L470 150 L440 200 L400 250 L350 320 L300 330 L260 280 L210 230 L160 190 L120 120 Z"
            fill="#c5b89a"
            stroke="#a89878"
            strokeWidth="2"
          />
          {/* Irrigated northwest plains — salinization */}
          <path d="M180 85 L290 70 L330 110 L300 160 L230 170 L185 130 Z" fill="url(#salt)" stroke="#b96550" strokeWidth="1.5" />
          {/* River corridors — runoff */}
          <path d="M200 95 C260 140, 330 160, 400 190 C430 205, 450 230, 470 250" stroke="url(#runoff)" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M260 80 C300 120, 320 200, 330 300" stroke="url(#runoff)" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M200 95 C260 140, 330 160, 400 190 C430 205, 450 230, 470 250" stroke="#4d6f94" strokeWidth="2" fill="none" />
          <path d="M260 80 C300 120, 320 200, 330 300" stroke="#4d6f94" strokeWidth="2" fill="none" />
          {/* Legend */}
          <g transform="translate(24 268)" fontFamily="Source Sans 3, sans-serif" fontSize="12" fill="#2c2418">
            <rect x="0" y="0" width="190" height="78" fill="#fffdf8" stroke="#d4cbb8" />
            <rect x="10" y="10" width="18" height="12" fill="url(#salt)" stroke="#b96550" />
            <text x="36" y="20">Soil salinization (irrigated plains)</text>
            <rect x="10" y="32" width="18" height="12" fill="url(#runoff)" stroke="#355e7a" />
            <text x="36" y="42">Fertilizer runoff in rivers</text>
            <text x="10" y="66" fontSize="10" fill="#5c5346">
              Instructional sketch, not measured data
            </text>
          </g>
          <text x="600" y="30" textAnchor="end" fontFamily="Libre Baskerville, serif" fontSize="14" fill="#2a4a38">
            South Asia (schematic)
          </text>
        </svg>
        <figcaption>
          Schematic map for practice: heavy irrigation and fertilizer use in intensively farmed grain districts.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="stimulus">
      <svg viewBox="0 0 640 140" className="stimulus__svg" role="img" aria-label="Farm output rising while farm labor share falls">
        <rect width="640" height="140" fill="#fffdf8" />
        <polyline points="40,110 200,95 360,70 520,35 600,25" fill="none" stroke="#355e46" strokeWidth="3" />
        <polyline points="40,40 200,55 360,75 520,100 600,110" fill="none" stroke="#b96550" strokeWidth="3" strokeDasharray="6 4" />
        <text x="44" y="130" fontSize="11" fill="#5c5346">1600s</text>
        <text x="570" y="130" fontSize="11" fill="#5c5346">1800s</text>
        <text x="420" y="24" fontSize="12" fill="#355e46" fontWeight="700">Farm output</text>
        <text x="400" y="122" fontSize="12" fill="#b96550" fontWeight="700">Share of workers on farms</text>
      </svg>
      <figcaption>Conceptual sketch: rising output with a falling farm-labor share means productivity increased.</figcaption>
    </figure>
  );
}
