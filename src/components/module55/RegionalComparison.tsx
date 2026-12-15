import { useState } from 'react';
import { comparisonFactors, greenRevolutionRegions } from '../../data/greenRevolution';

export function RegionalComparison() {
  const [activeId, setActiveId] = useState(greenRevolutionRegions[0].id);
  const active = greenRevolutionRegions.find((r) => r.id === activeId) ?? greenRevolutionRegions[0];

  return (
    <div>
      <div className="region-tabs" role="tablist" aria-label="Select region">
        {greenRevolutionRegions.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={activeId === r.id}
            className={`region-tab${activeId === r.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(r.id)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="panel" role="tabpanel" aria-live="polite">
        <h4 className="panel__title">{active.name}</h4>
        <p>{active.summary}</p>
        <ul>
          {active.characteristics.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {active.id === 'ssa' && (
          <div className="callout callout--info">
            Sub-Saharan Africa is <strong>not</strong> a single homogeneous agricultural region. Adoption differs across
            countries, environments, crops, and local conditions.
          </div>
        )}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="compare-table">
          <caption style={{ textAlign: 'left', marginBottom: '0.5rem', fontWeight: 700 }}>
            Regional comparison factors
          </caption>
          <thead>
            <tr>
              <th scope="col">Factor</th>
              {greenRevolutionRegions.map((r) => (
                <th key={r.id} scope="col">
                  {r.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonFactors.map((f) => (
              <tr key={f.key}>
                <th scope="row">{f.label}</th>
                {greenRevolutionRegions.map((r) => (
                  <td
                    key={r.id}
                    className={activeId === r.id ? 'is-highlight' : undefined}
                    style={activeId === r.id ? { background: 'rgba(213,170,85,0.12)' } : undefined}
                  >
                    {r.factors[f.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
