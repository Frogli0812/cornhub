import { useState } from 'react';
import { secondAgTechnologies } from '../../data/technologies';

export function TechLab() {
  const [activeId, setActiveId] = useState(secondAgTechnologies[0].id);
  const active = secondAgTechnologies.find((t) => t.id === activeId) ?? secondAgTechnologies[0];

  return (
    <div>
      <p style={{ marginBottom: '1rem', color: 'var(--ink-muted)' }}>
        Open each exhibit to examine innovations of the Second Agricultural Revolution.
      </p>
      <div className="tech-grid" role="list">
        {secondAgTechnologies.map((tech) => (
          <button
            key={tech.id}
            type="button"
            className={`tech-card${activeId === tech.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(tech.id)}
            aria-pressed={activeId === tech.id}
            role="listitem"
          >
            <div className="tech-card__name">{tech.name}</div>
          </button>
        ))}
      </div>

      <div className="tech-detail" aria-live="polite">
        <h4 className="panel__title">{active.name}</h4>
        <dl>
          <div>
            <dt>Historical context</dt>
            <dd>{active.context}</dd>
          </div>
          <div>
            <dt>What it is</dt>
            <dd>{active.what}</dd>
          </div>
          <div>
            <dt>How it works</dt>
            <dd>{active.how}</dd>
          </div>
          <div>
            <dt>Impact on productivity</dt>
            <dd>{active.impact}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
