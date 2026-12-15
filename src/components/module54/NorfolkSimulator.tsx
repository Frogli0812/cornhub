import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { getNorfolkYear, norfolkCrops } from '../../data/technologies';
import type { CropId } from '../../data/technologies';

const cropMeta: Record<CropId, { name: string; color: string; role: string }> = Object.fromEntries(
  norfolkCrops.map((c) => [c.id, { name: c.name, color: c.color, role: c.role }]),
) as Record<CropId, { name: string; color: string; role: string }>;

export function NorfolkSimulator() {
  const [year, setYear] = useState(0); // 0..3
  const fields = getNorfolkYear(year);

  return (
    <div>
      <div className="norfolk-controls">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setYear((y) => (y + 3) % 4)}
          aria-label="Previous year"
        >
          <ChevronLeft size={16} /> Previous year
        </button>
        <span className="norfolk-year" aria-live="polite">
          Year {year + 1} of 4
        </span>
        <button
          type="button"
          className="btn"
          onClick={() => setYear((y) => (y + 1) % 4)}
          aria-label="Next year"
        >
          Next year <ChevronRight size={16} />
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setYear(0)}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="norfolk-grid" role="list" aria-label="Four-field farm">
        {fields.map((cropId, i) => {
          const crop = cropMeta[cropId];
          return (
            <div
              key={`${year}-${i}`}
              className="norfolk-field"
              style={{ background: crop.color }}
              role="listitem"
              aria-label={`Field ${i + 1}: ${crop.name}`}
            >
              <strong>Field {i + 1}</strong>
              <div style={{ fontSize: '1.15rem' }}>{crop.name}</div>
              <span>{crop.role}</span>
            </div>
          );
        })}
      </div>

      <div className="crop-legend">
        {norfolkCrops.map((c) => (
          <div key={c.id} className="crop-legend__item">
            <span className="crop-legend__swatch" style={{ background: c.color }} />
            <div>
              <strong>{c.name}: </strong>
              {c.role}
            </div>
          </div>
        ))}
      </div>

      <div className="callout callout--info" style={{ marginTop: '1.25rem' }}>
        <strong>Why productivity rose: </strong>
        The Norfolk system reduced the need to leave fields fallow, improved soil fertility (especially via clover’s
        nitrogen fixation), increased livestock feed (turnips and clover), and supported greater overall food
        production.
      </div>
    </div>
  );
}
