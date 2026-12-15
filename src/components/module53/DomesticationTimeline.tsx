import { useState } from 'react';
import { domesticationTimeline } from '../../data/hearths';

export function DomesticationTimeline() {
  const [activeId, setActiveId] = useState(domesticationTimeline[0].id);
  const active = domesticationTimeline.find((e) => e.id === activeId) ?? domesticationTimeline[0];

  return (
    <div>
      <div className="timeline" role="list">
        {domesticationTimeline.map((event) => (
          <button
            key={event.id}
            type="button"
            className={`timeline__item${activeId === event.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(event.id)}
            aria-pressed={activeId === event.id}
            role="listitem"
          >
            <div className="timeline__year">{event.year}</div>
            <div className="timeline__title">{event.title}</div>
            <div className="timeline__region">{event.region}</div>
          </button>
        ))}
      </div>
      <div className="panel" aria-live="polite">
        <h4 className="panel__title">
          {active.year}: {active.title}
        </h4>
        <p>{active.detail}</p>
        <p className="callout callout--info">
          Dates are approximate. Domestication unfolded over long periods and varied by crop, animal, and place.
        </p>
      </div>
    </div>
  );
}
