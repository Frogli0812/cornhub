import { QuizQuestion } from '../shared/QuizQuestion';
import { module54Check } from '../../data/quiz';

const steps = [
  'Technological improvements',
  'More efficient farming',
  'Agricultural surplus',
  'Greater food availability',
  'Population growth',
  'Urbanization',
  'Labor for industrialization',
];

export function SocialConsequences() {
  return (
    <div>
      <div className="flow" aria-label="Social consequences flowchart">
        {steps.map((step, i) => (
          <span key={step} style={{ display: 'contents' }}>
            <span className="flow__step">{step}</span>
            {i < steps.length - 1 && (
              <span className="flow__arrow" aria-hidden>
                →
              </span>
            )}
          </span>
        ))}
      </div>
      <div className="callout">
        Agricultural change contributed to surplus, population growth, urbanization, and industrial labor supply—
        <strong> alongside</strong> other economic and social factors. Mechanization and enclosure also disrupted rural
        livelihoods for some communities.
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <QuizQuestion question={module54Check[0]} />
      </div>
    </div>
  );
}
