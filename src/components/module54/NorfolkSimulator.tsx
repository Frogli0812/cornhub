import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { getNorfolkYear, norfolkCrops } from '../../data/technologies';
import type { CropId, NorfolkCrop } from '../../data/technologies';

const cropMeta = Object.fromEntries(norfolkCrops.map((c) => [c.id, c])) as Record<CropId, NorfolkCrop>;

/** Simple SVG glyphs so each field reads visually, not just as text */
function CropGlyph({ id, ink }: { id: CropId; ink: string }) {
  switch (id) {
    case 'wheat':
      return (
        <svg viewBox="0 0 40 40" className="norfolk-glyph" aria-hidden>
          <path d="M20 36 V10" stroke={ink} strokeWidth="2" />
          {[12, 17, 22, 27].map((y) => (
            <g key={y}>
              <ellipse cx="15" cy={y} rx="4" ry="2.2" fill={ink} transform={`rotate(-30 15 ${y})`} />
              <ellipse cx="25" cy={y} rx="4" ry="2.2" fill={ink} transform={`rotate(30 25 ${y})`} />
            </g>
          ))}
        </svg>
      );
    case 'turnips':
      return (
        <svg viewBox="0 0 40 40" className="norfolk-glyph" aria-hidden>
          <path d="M20 6 v8 M14 8 l4 6 M26 8 l-4 6" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="24" r="10" fill={ink} opacity="0.9" />
          <path d="M20 34 v4" stroke={ink} strokeWidth="2" />
        </svg>
      );
    case 'barley':
      return (
        <svg viewBox="0 0 40 40" className="norfolk-glyph" aria-hidden>
          <path d="M20 36 V12" stroke={ink} strokeWidth="2" />
          {[12, 16, 20, 24, 28].map((y) => (
            <g key={y}>
              <path d={`M20 ${y} l-6 -3`} stroke={ink} strokeWidth="1.6" />
              <path d={`M20 ${y} l6 -3`} stroke={ink} strokeWidth="1.6" />
              <path d={`M14 ${y - 3} l-3 -6`} stroke={ink} strokeWidth="1" />
              <path d={`M26 ${y - 3} l3 -6`} stroke={ink} strokeWidth="1" />
            </g>
          ))}
        </svg>
      );
    case 'clover':
      return (
        <svg viewBox="0 0 40 40" className="norfolk-glyph" aria-hidden>
          <path d="M20 36 V22" stroke={ink} strokeWidth="2" />
          <circle cx="20" cy="13" r="6" fill={ink} />
          <circle cx="13" cy="20" r="6" fill={ink} />
          <circle cx="27" cy="20" r="6" fill={ink} />
        </svg>
      );
  }
}

export function NorfolkSimulator() {
  const [year, setYear] = useState(0); // 0..3
  const fields = getNorfolkYear(year);
  const prevFields = getNorfolkYear(year - 1);

  return (
    <div>
      <p style={{ marginBottom: '0.5rem' }}>
        Four fields, four crops, four years. Step through the cycle and watch every field take its turn with each
        crop—no field is ever left fallow.
      </p>
      <div className="norfolk-controls">
        <button type="button" className="btn btn--ghost" onClick={() => setYear((y) => (y + 3) % 4)} aria-label="Previous year">
          <ChevronLeft size={16} /> Previous year
        </button>
        <span className="norfolk-year" aria-live="polite">
          Year {year + 1} of 4
        </span>
        <button type="button" className="btn" onClick={() => setYear((y) => (y + 1) % 4)} aria-label="Next year">
          Next year <ChevronRight size={16} />
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setYear(0)}>
          <RotateCcw size={14} /> Reset
        </button>
        <span className="norfolk-timeline" aria-hidden>
          {[0, 1, 2, 3].map((y) => (
            <span key={y} className={`norfolk-timeline__dot${y === year ? ' is-active' : ''}`} />
          ))}
        </span>
      </div>

      <div className="norfolk-layout">
        <div className="norfolk-grid" role="list" aria-label="Four-field farm">
          {fields.map((cropId, i) => {
            const crop = cropMeta[cropId];
            const prev = cropMeta[prevFields[i]];
            return (
              <div
                key={`${year}-${i}`}
                className="norfolk-field"
                style={{ background: crop.color, color: crop.ink }}
                role="listitem"
                aria-label={`Field ${i + 1}: ${crop.name}`}
              >
                <span className="norfolk-field__label">Field {i + 1}</span>
                <CropGlyph id={crop.id} ink={crop.ink} />
                <div style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)' }}>{crop.name}</div>
                <span className="norfolk-field__kind">{crop.kind}</span>
                <span className="norfolk-field__prev">
                  Last year: {prev.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="crop-legend" aria-label="Crop roles">
          {norfolkCrops.map((c) => (
            <div key={c.id} className={`crop-legend__item${fields.includes(c.id) ? '' : ''}`}>
              <span className="crop-legend__swatch" style={{ background: c.color }} />
              <div>
                <strong>
                  {c.name} <span className="chip" style={{ marginLeft: '0.25rem' }}>{c.kind}</span>
                </strong>
                <div style={{ fontSize: '0.9rem' }}>{c.role}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{c.soil}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="callout callout--info" style={{ marginTop: '1.25rem' }}>
        <strong>Why output rose: </strong>
        Before the Norfolk system, farmers left part of their land fallow each year so the soil could recover. Rotating
        wheat, turnips, barley, and clover <strong>kept the soil fertile</strong> and{' '}
        <strong>reduced the need to leave land fallow</strong>. The two fodder years (turnips and clover) also fed more
        livestock through the winter. More land in production every year meant more food from the same farm.
      </div>
    </div>
  );
}
