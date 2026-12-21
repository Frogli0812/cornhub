import { useState } from 'react';
import { Wheat } from 'lucide-react';

const stages = [
  {
    id: 'rotation',
    era: 'Second Agricultural Revolution · Britain, 1600s–early 1800s',
    title: 'Stage 1 — Wheat enters the Norfolk rotation',
    text: 'On enclosed British farms, wheat took its turn in the four-course rotation with turnips, barley, and clover. Fields no longer had to sit fallow, so more land stayed in production each year.',
    link: '#topic-54',
  },
  {
    id: 'machines',
    era: 'Second Agricultural Revolution · Tools and machines',
    title: 'Stage 2 — Planted, cut, and threshed by machine',
    text: 'The seed drill placed wheat in rows, the reaper cut it more quickly, and the threshing machine separated the grain from the stalks. More food per acre and per worker meant fewer farm hands were needed.',
    link: '#topic-54',
  },
  {
    id: 'cities',
    era: 'Major impacts · Population and cities',
    title: 'Stage 3 — Cheaper bread, growing cities',
    text: 'A more reliable wheat supply lowered food costs and supported population growth, while displaced farm workers moved to cities and supplied factory labor during industrialization.',
    link: '#topic-54',
  },
  {
    id: 'hyv',
    era: 'Green Revolution · Mid-1900s',
    title: 'Stage 4 — High-yield wheat and the input package',
    text: 'HYV wheat seeds, paired with fertilizers, pesticides, irrigation, and machinery, produced more grain from the same land. India is the standard case: grain production rose sharply and dependence on food aid fell.',
    link: '#topic-55',
  },
  {
    id: 'tradeoffs',
    era: 'Green Revolution · Consequences',
    title: 'Stage 5 — The cost of intensification',
    text: 'The same changes that raised wheat yields also drove groundwater depletion, fertilizer runoff, salinization, and biodiversity loss—and left many small farmers in debt.',
    link: '#topic-55',
  },
];

export function FollowTheWheat() {
  const [activeId, setActiveId] = useState(stages[0].id);
  const active = stages.find((s) => s.id === activeId) ?? stages[0];

  return (
    <section className="section section--alt" aria-labelledby="wheat-title">
      <div className="container">
        <p className="section__eyebrow">Cross-module story</p>
        <h2 id="wheat-title" className="section__title">
          Follow the Wheat
        </h2>
        <p className="section__lead">
          One crop connects both topics—from British crop rotation and machines to high-yield seeds and their
          environmental costs. Select a stage to follow the grain.
        </p>

        <div className="wheat-track" role="tablist" aria-label="Wheat story stages">
          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeId === s.id}
              className={`wheat-node${activeId === s.id ? ' is-active' : ''}${s.link === '#topic-55' ? ' wheat-node--green' : ''}`}
              onClick={() => setActiveId(s.id)}
            >
              <span className="wheat-node__num">{i + 1}</span>
              <Wheat size={16} aria-hidden />
            </button>
          ))}
        </div>

        <article className="wheat-detail" role="tabpanel" aria-live="polite">
          <p className="wheat-detail__era">{active.era}</p>
          <h3 className="wheat-detail__title">{active.title}</h3>
          <p>{active.text}</p>
          <a className="btn btn--ghost btn--sm" href={active.link}>
            Go to {active.link === '#topic-54' ? 'Topic 5.4' : 'Topic 5.5'}
          </a>
        </article>
      </div>
    </section>
  );
}
