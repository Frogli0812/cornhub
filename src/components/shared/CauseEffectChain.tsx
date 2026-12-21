import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface ChainStep {
  id: string;
  label: string;
  detail: string;
}

interface Props {
  steps: ChainStep[];
  ariaLabel: string;
  tone?: 'neutral' | 'risk';
  /** Optional intro rendered above the chain */
  intro?: string;
}

/**
 * A clickable linear cause-and-effect chain. Selecting a step reveals its
 * explanation beneath the chain so students read the mechanism, not just labels.
 */
export function CauseEffectChain({ steps, ariaLabel, tone = 'neutral', intro }: Props) {
  const [activeId, setActiveId] = useState<string | null>(steps[0]?.id ?? null);
  const active = steps.find((s) => s.id === activeId) ?? null;

  return (
    <div className={`chain chain--${tone}`}>
      {intro && <p className="chain__intro">{intro}</p>}
      <div className="flow flow--chain" role="group" aria-label={ariaLabel}>
        {steps.map((step, i) => (
          <span key={step.id} style={{ display: 'contents' }}>
            <button
              type="button"
              className={`flow__step flow__step--btn${activeId === step.id ? ' is-active' : ''}`}
              onClick={() => setActiveId(step.id)}
              aria-pressed={activeId === step.id}
            >
              <span className="flow__num" aria-hidden>
                {i + 1}
              </span>
              {step.label}
            </button>
            {i < steps.length - 1 && (
              <span className="flow__arrow" aria-hidden>
                <ArrowRight size={14} />
              </span>
            )}
          </span>
        ))}
      </div>
      {active && (
        <div className="chain__detail" aria-live="polite">
          <strong>{active.label}. </strong>
          {active.detail}
        </div>
      )}
    </div>
  );
}
