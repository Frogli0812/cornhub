import { useState } from 'react';
import { agriculturalHearths } from '../../data/hearths';

export function HearthsMap() {
  const [activeId, setActiveId] = useState(agriculturalHearths[0].id);
  const active = agriculturalHearths.find((h) => h.id === activeId) ?? agriculturalHearths[0];

  return (
    <div className="map-wrap">
      <svg
        className="world-map"
        viewBox="0 0 1000 500"
        role="img"
        aria-label="Interactive world map of major agricultural hearths"
      >
        <rect width="1000" height="500" fill="#dfe8e2" />
        {/* Simplified continental silhouettes */}
        <path
          className="world-map__land"
          d="M80 140 C120 100 180 95 240 120 C280 140 300 180 290 220 C270 280 220 300 170 290 C110 275 70 220 80 140 Z"
        />
        <path
          className="world-map__land"
          d="M200 300 C240 290 270 320 275 360 C280 410 250 440 210 430 C170 420 160 360 200 300 Z"
        />
        <path
          className="world-map__land"
          d="M480 120 C540 100 600 110 640 150 C680 190 700 240 680 280 C650 340 580 360 520 340 C470 320 450 250 460 190 C465 150 470 130 480 120 Z"
        />
        <path
          className="world-map__land"
          d="M620 200 C700 180 780 190 840 230 C880 260 900 300 870 330 C830 370 760 360 710 330 C660 300 620 250 620 200 Z"
        />
        <path
          className="world-map__land"
          d="M780 340 C820 330 860 350 870 390 C875 430 840 450 800 440 C760 430 750 370 780 340 Z"
        />
        <text x="20" y="30" fill="#355E46" fontSize="14" fontFamily="Source Sans 3, sans-serif" fontWeight="700">
          Agricultural Hearths — click a hotspot
        </text>
        {agriculturalHearths.map((h) => (
          <g
            key={h.id}
            className={`hearth-hotspot${activeId === h.id ? ' is-active' : ''}`}
            transform={`translate(${h.x}, ${h.y})`}
            onClick={() => setActiveId(h.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveId(h.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={h.name}
            aria-pressed={activeId === h.id}
          >
            <circle r="10" />
            <circle r="18" fill="none" stroke="#D5AA55" strokeWidth="1.5" opacity="0.7">
              <animate attributeName="r" values="14;22;14" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <text y="28" textAnchor="middle">
              {h.name.split(' ')[0]}
            </text>
          </g>
        ))}
      </svg>

      <aside className="panel" aria-live="polite">
        <p className="section__eyebrow" style={{ marginBottom: '0.35rem' }}>
          Selected hearth
        </p>
        <h3 className="panel__title">{active.name}</h3>
        <p>
          <strong>Location: </strong>
          {active.region}
        </p>
        <p>
          <strong>Approximate period: </strong>
          {active.period}
        </p>
        <p>
          <strong>Major crops: </strong>
          {active.crops.join(', ')}
        </p>
        {active.animals.length > 0 && (
          <p>
            <strong>Animals: </strong>
            {active.animals.join(', ')}
          </p>
        )}
        <div className="callout">{active.explanation}</div>
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
          Domestication was gradual, and agriculture developed independently in multiple regions—not from a single
          origin point.
        </p>
      </aside>
    </div>
  );
}
