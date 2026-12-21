import { useState } from 'react';
import { Sprout, FlaskConical, Bug, Droplets, Tractor, type LucideIcon } from 'lucide-react';
import { greenTechnologies, type GreenTech } from '../../data/greenRevolution';

const icons: Record<GreenTech['id'], LucideIcon> = {
  hyv: Sprout,
  fertilizer: FlaskConical,
  pesticide: Bug,
  irrigation: Droplets,
  mechanization: Tractor,
};

export function GreenExplainer() {
  const [activeId, setActiveId] = useState<GreenTech['id']>('hyv');
  const active = greenTechnologies.find((t) => t.id === activeId) ?? greenTechnologies[0];
  const ActiveIcon = icons[active.id];

  return (
    <div>
      <p>
        The Green Revolution was a <strong>mid-1900s</strong> push to grow much more food from the same farmland by using
        new seeds, chemicals, irrigation, and machinery. It helped many countries raise food production fast, but it
        also created uneven social benefits and serious environmental problems.
      </p>
      <p>
        The core geographic idea is <strong>intensification</strong>: more output from the same land. And the{' '}
        <strong>package matters more than any one part</strong>—select a technology to see how it depends on the
        others.
      </p>

      <div className="package" role="tablist" aria-label="Green Revolution technologies">
        {greenTechnologies.map((t) => {
          const Icon = icons[t.id];
          const isActive = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`package__item${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveId(t.id)}
            >
              <Icon size={22} aria-hidden />
              <span className="package__name">{t.name}</span>
              <span className="package__purpose">{t.purpose}</span>
            </button>
          );
        })}
      </div>

      <div className="tech-detail" role="tabpanel" aria-live="polite">
        <div className="tech-detail__head">
          <ActiveIcon size={28} aria-hidden />
          <div>
            <p className="section__eyebrow" style={{ marginBottom: '0.2rem' }}>
              Purpose: {active.purpose}
            </p>
            <h4 className="panel__title" style={{ marginBottom: 0 }}>
              {active.name}
            </h4>
          </div>
        </div>
        <dl>
          <div>
            <dt>What it does</dt>
            <dd>{active.detail}</dd>
          </div>
          <div>
            <dt>How it depends on the rest of the package</dt>
            <dd>{active.dependency}</dd>
          </div>
          <div>
            <dt>The catch</dt>
            <dd>{active.cost}</dd>
          </div>
        </dl>
      </div>

      <div className="compare-cols" style={{ marginTop: '1.25rem' }}>
        <div className="compare-cols__pos">
          <h4>How the parts interact</h4>
          <p style={{ fontSize: '0.95rem' }}>
            HYV seeds produce more grain only when fertilizers supply nutrients and irrigation supplies water on
            schedule. Pesticides protect the dense, uniform fields. Machines keep planting and harvest on time and make
            multiple cropping practical. Remove one part and the others underperform—which is why adoption was expensive
            and uneven.
          </p>
        </div>
        <div className="compare-cols__neg" style={{ borderTopColor: 'var(--forest)' }}>
          <h4>The standard case: India</h4>
          <p style={{ fontSize: '0.95rem' }}>
            India is the standard case because grain production rose sharply and dependence on food aid fell. Yet the
            same country shows the other side of the handout: national success in grain output while small farmers
            still faced debt, displacement, or migration.
          </p>
        </div>
      </div>
    </div>
  );
}
