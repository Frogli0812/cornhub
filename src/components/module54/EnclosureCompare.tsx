import { useState } from 'react';

export function EnclosureCompare() {
  const [value, setValue] = useState(0); // 0 = before, 100 = after
  const afterOpacity = value / 100;
  const beforeOpacity = 1 - afterOpacity;

  return (
    <div className="enclosure">
      <div className="enclosure__stage" aria-label="Before and after enclosure landscape">
        <svg className="enclosure__layer" style={{ opacity: beforeOpacity }} viewBox="0 0 800 450" aria-hidden={value > 50}>
          <rect width="800" height="450" fill="#b9a67c" />
          {/* Open-field strips */}
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={40 + i * 72}
              y={60}
              width={56}
              height={280}
              fill={i % 2 === 0 ? '#9aaa6a' : '#c4b07a'}
              stroke="#826A4F"
              strokeWidth="1"
              opacity="0.9"
            />
          ))}
          <ellipse cx="400" cy="380" rx="280" ry="40" fill="#7a9a6a" opacity="0.7" />
          <text x="400" y="30" textAnchor="middle" fill="#2a4a38" fontSize="18" fontWeight="700" fontFamily="serif">
            Before: Open-field & common land
          </text>
          <text x="400" y="420" textAnchor="middle" fill="#5c5346" fontSize="13" fontFamily="sans-serif">
            Scattered strips · Shared grazing · Common rights
          </text>
        </svg>

        <svg
          className="enclosure__layer"
          style={{ opacity: afterOpacity }}
          viewBox="0 0 800 450"
          aria-hidden={value < 50}
        >
          <rect width="800" height="450" fill="#a89870" />
          <rect x="50" y="70" width="330" height="160" fill="#8fad6e" stroke="#355E46" strokeWidth="3" />
          <rect x="420" y="70" width="330" height="160" fill="#9aaa6a" stroke="#355E46" strokeWidth="3" />
          <rect x="50" y="260" width="330" height="140" fill="#7a9860" stroke="#355E46" strokeWidth="3" />
          <rect x="420" y="260" width="330" height="140" fill="#6f8f58" stroke="#355E46" strokeWidth="3" />
          {/* Hedge marks */}
          <path d="M50 230 H750 M380 70 V400" stroke="#355E46" strokeWidth="6" />
          <text x="400" y="30" textAnchor="middle" fill="#2a4a38" fontSize="18" fontWeight="700" fontFamily="serif">
            After: Enclosed private holdings
          </text>
          <text x="400" y="430" textAnchor="middle" fill="#5c5346" fontSize="13" fontFamily="sans-serif">
            Consolidated fields · Private control · Investment possible
          </text>
        </svg>
      </div>

      <div className="enclosure__controls">
        <span className="chip">Before</span>
        <input
          className="enclosure__slider"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Enclosure before and after slider"
        />
        <span className="chip chip--green">After</span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setValue(0)}>
          Reset
        </button>
      </div>

      <div className="compare-cols">
        <div className="compare-cols__pos">
          <h4>Before enclosure</h4>
          <ul>
            <li>Open-field farming</li>
            <li>Common grazing land</li>
            <li>Scattered strips of farmland</li>
            <li>Shared land-use rights</li>
          </ul>
        </div>
        <div className="compare-cols__neg" style={{ borderTopColor: 'var(--forest)' }}>
          <h4>After enclosure</h4>
          <ul>
            <li>Enclosed private holdings</li>
            <li>Consolidated fields</li>
            <li>Greater control over farming decisions</li>
            <li>More opportunities for agricultural investment</li>
          </ul>
        </div>
      </div>

      <h4 style={{ marginTop: '1.25rem' }}>Cause and effect</h4>
      <div className="flow" aria-label="Enclosure cause and effect flowchart">
        {[
          'Enclosure Acts',
          'Land consolidation',
          'Efficient management & investment',
          'Higher productivity',
          'Rural displacement',
          'Urban migration',
          'Industrial labor force',
        ].map((step, i, arr) => (
          <span key={step} style={{ display: 'contents' }}>
            <span className="flow__step">{step}</span>
            {i < arr.length - 1 && (
              <span className="flow__arrow" aria-hidden>
                →
              </span>
            )}
          </span>
        ))}
      </div>

      <div className="callout callout--risk">
        Enclosure helped contribute to industrialization by raising productivity and displacing some rural people toward
        cities—but it was <strong>not the sole cause</strong> of the Industrial Revolution. Loss of common land access
        had unequal effects on rural communities.
      </div>
    </div>
  );
}
