import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CauseEffectChain, type ChainStep } from '../shared/CauseEffectChain';

const enclosureChain: ChainStep[] = [
  {
    id: 'acts',
    label: 'Enclosure',
    detail:
      'Scattered strips and common land were consolidated into larger, privately controlled farms, marked by hedges, fences, walls, or ditches.',
  },
  {
    id: 'control',
    label: 'Private control of land',
    detail:
      'The key idea is control, not barriers. One owner now made decisions for a whole consolidated farm instead of many villagers sharing strips and commons.',
  },
  {
    id: 'commercial',
    label: 'Commercial, mechanized farming easier',
    detail:
      'With consolidated fields, owners could adopt crop rotation, selective breeding, seed drills, and machines across the whole farm and sell the surplus.',
  },
  {
    id: 'productivity',
    label: 'Higher productivity',
    detail: 'More food was produced per acre of land and per worker.',
  },
  {
    id: 'fewer',
    label: 'Fewer farm workers needed',
    detail:
      'Villagers lost access to common land, and machines took over tasks that laborers had done by hand, so fewer people were needed on the land.',
  },
  {
    id: 'migration',
    label: 'Rural-to-urban migration',
    detail: 'People without land or farm work moved to cities in search of work.',
  },
  {
    id: 'factory',
    label: 'Supply of factory labor',
    detail:
      'Those migrants became the workforce for the new economic system of factories during the Industrial Revolution.',
  },
];

const STRIPS = 12;

export function EnclosureCompare() {
  const [value, setValue] = useState(0); // 0 = before, 100 = after
  const t = value / 100;
  const afterOpacity = t;
  const beforeOpacity = 1 - t;
  const phase = value < 34 ? 'before' : value > 66 ? 'after' : 'transition';

  return (
    <div className="enclosure">
      <div className="enclosure__stage" aria-label="Before and after enclosure landscape">
        {/* BEFORE: open fields with scattered strips and common land */}
        <svg
          className="enclosure__layer"
          style={{ opacity: beforeOpacity }}
          viewBox="0 0 800 450"
          aria-hidden={value > 50}
        >
          <rect width="800" height="450" fill="#b9a67c" />
          {/* Three great open fields made of many strips */}
          {Array.from({ length: STRIPS }).map((_, i) => (
            <rect
              key={`s1-${i}`}
              x={40 + i * 40}
              y={60}
              width={34}
              height={130}
              fill={i % 3 === 0 ? '#9aaa6a' : i % 3 === 1 ? '#c4b07a' : '#a8a070'}
              stroke="#826A4F"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: STRIPS }).map((_, i) => (
            <rect
              key={`s2-${i}`}
              x={40 + i * 40}
              y={205}
              width={34}
              height={110}
              fill={i % 4 === 0 ? '#c4b07a' : i % 4 === 2 ? '#9aaa6a' : '#b3a26f'}
              stroke="#826A4F"
              strokeWidth="1"
            />
          ))}
          {/* Common grazing land */}
          <ellipse cx="400" cy="375" rx="300" ry="42" fill="#7a9a6a" opacity="0.8" />
          {Array.from({ length: 7 }).map((_, i) => (
            <ellipse key={`sheep-${i}`} cx={200 + i * 65} cy={372 + (i % 2) * 10} rx="9" ry="6" fill="#f5f1e8" stroke="#5c5346" />
          ))}
          <path d="M560 60 v255" stroke="#826A4F" strokeWidth="1.5" strokeDasharray="6 5" />
          <text x="400" y="34" textAnchor="middle" fill="#2a4a38" fontSize="18" fontWeight="700" fontFamily="serif">
            Before: open fields and common land
          </text>
          <text x="400" y="432" textAnchor="middle" fill="#5c5346" fontSize="13" fontFamily="sans-serif">
            Scattered strips · Shared grazing on the commons · Many households, no single owner
          </text>
        </svg>

        {/* AFTER: consolidated, hedged private farms */}
        <svg className="enclosure__layer" style={{ opacity: afterOpacity }} viewBox="0 0 800 450" aria-hidden={value < 50}>
          <rect width="800" height="450" fill="#a89870" />
          <rect x="50" y="60" width="340" height="170" fill="#8fad6e" stroke="#355E46" strokeWidth="3" />
          <rect x="410" y="60" width="340" height="170" fill="#9aaa6a" stroke="#355E46" strokeWidth="3" />
          <rect x="50" y="250" width="340" height="150" fill="#7a9860" stroke="#355E46" strokeWidth="3" />
          <rect x="410" y="250" width="340" height="150" fill="#c4b07a" stroke="#355E46" strokeWidth="3" />
          {/* Hedgerows */}
          <path d="M50 240 H750 M400 60 V400" stroke="#2a4a38" strokeWidth="8" strokeLinecap="round" />
          <path d="M50 240 H750 M400 60 V400" stroke="#4a7a5c" strokeWidth="3" strokeDasharray="2 6" />
          {/* Farmhouse + drilled rows */}
          <rect x="590" y="300" width="40" height="28" fill="#826A4F" />
          <polygon points="585,300 610,280 635,300" fill="#5c5346" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`row-${i}`} x1="70" y1={85 + i * 24} x2="370" y2={85 + i * 24} stroke="#355E46" strokeWidth="1.5" opacity="0.5" />
          ))}
          <text x="400" y="34" textAnchor="middle" fill="#2a4a38" fontSize="18" fontWeight="700" fontFamily="serif">
            After: larger, privately controlled farms
          </text>
          <text x="400" y="432" textAnchor="middle" fill="#5c5346" fontSize="13" fontFamily="sans-serif">
            Consolidated fields · Hedges, fences, walls, or ditches · One owner decides
          </text>
        </svg>
      </div>

      <div className="enclosure__controls">
        <span className={`chip${phase === 'before' ? ' chip--green' : ''}`}>Before</span>
        <input
          className="enclosure__slider"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Enclosure before and after slider"
          aria-valuetext={phase === 'before' ? 'Open fields' : phase === 'after' ? 'Enclosed farms' : 'In transition'}
        />
        <span className={`chip${phase === 'after' ? ' chip--green' : ''}`}>After</span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setValue(0)}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="compare-cols">
        <div className="compare-cols__pos" style={{ borderTopColor: 'var(--earth)' }}>
          <h4>Before enclosure</h4>
          <ul>
            <li>Open-field farming in large shared fields</li>
            <li>Scattered strips of farmland worked by many households</li>
            <li>Common land for grazing animals and gathering</li>
            <li>Shared land-use rights—no single owner decided</li>
          </ul>
        </div>
        <div className="compare-cols__neg" style={{ borderTopColor: 'var(--forest)' }}>
          <h4>After enclosure</h4>
          <ul>
            <li>Larger, privately controlled farms</li>
            <li>Consolidated fields marked by hedges, fences, walls, or ditches</li>
            <li>Owners could adopt rotation, breeding, and machines across the whole farm</li>
            <li>Commercial, mechanized farming became easier</li>
          </ul>
        </div>
      </div>

      <h4 style={{ marginTop: '1.25rem' }}>Cause and effect — click each step</h4>
      <CauseEffectChain steps={enclosureChain} ariaLabel="Enclosure cause and effect chain" />

      <div className="callout callout--risk">
        <strong>Keep it balanced. </strong>
        Enclosure helped make industrialization possible by raising productivity and pushing some rural people toward
        cities, but it was <strong>not the sole cause</strong> of the Industrial Revolution. Villagers lost access to
        common land, and the better food supply that followed did not erase rural poverty.
      </div>
    </div>
  );
}
