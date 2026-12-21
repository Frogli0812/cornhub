import { useState } from 'react';
import { Fence, Sprout, Beef, Rows3, Scissors, Cog, Shovel, type LucideIcon } from 'lucide-react';
import { secondAgTechnologies, type TechCategory } from '../../data/technologies';

const icons: Record<string, LucideIcon> = {
  enclosure: Fence,
  norfolk: Sprout,
  'selective-breeding': Beef,
  'seed-drill': Rows3,
  reaper: Scissors,
  threshing: Cog,
  mouldboard: Shovel,
};

const categories: TechCategory[] = ['Land ownership', 'Planting methods', 'Livestock management', 'Tools & machines'];

export function TechLab() {
  const [activeId, setActiveId] = useState(secondAgTechnologies[0].id);
  const [filter, setFilter] = useState<TechCategory | 'All'>('All');
  const active = secondAgTechnologies.find((t) => t.id === activeId) ?? secondAgTechnologies[0];
  const visible = filter === 'All' ? secondAgTechnologies : secondAgTechnologies.filter((t) => t.category === filter);
  const ActiveIcon = icons[active.id];

  return (
    <div>
      <p style={{ marginBottom: '0.75rem', color: 'var(--ink-muted)' }}>
        Seven exhibits, four areas of change. Open each one to see what it was, how it worked, and how it raised
        productivity. Filter by the kind of change Britain made.
      </p>
      <div className="factor-tags" role="group" aria-label="Filter exhibits by category">
        {(['All', ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            className={`factor-tag${filter === c ? ' is-active' : ''}`}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="tech-grid" role="list">
        {visible.map((tech) => {
          const Icon = icons[tech.id];
          return (
            <button
              key={tech.id}
              type="button"
              className={`tech-card${activeId === tech.id ? ' is-active' : ''}`}
              onClick={() => setActiveId(tech.id)}
              aria-pressed={activeId === tech.id}
              role="listitem"
            >
              <Icon size={20} aria-hidden className="tech-card__icon" />
              <div className="tech-card__name">{tech.name}</div>
              <div className="tech-card__cat">{tech.category}</div>
            </button>
          );
        })}
      </div>

      <div className="tech-detail" aria-live="polite">
        <div className="tech-detail__head">
          <ActiveIcon size={28} aria-hidden />
          <div>
            <p className="section__eyebrow" style={{ marginBottom: '0.2rem' }}>
              {active.category}
            </p>
            <h4 className="panel__title" style={{ marginBottom: 0 }}>
              {active.name}
            </h4>
          </div>
        </div>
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
            <dt>How it changed productivity</dt>
            <dd>{active.impact}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
