import { useState } from 'react';
import { QuizQuestion } from '../shared/QuizQuestion';
import { module54Check } from '../../data/quiz';

interface Node {
  id: string;
  label: string;
  detail: string;
  branch: 'root' | 'food' | 'labor' | 'end';
}

/** Branching chain transcribed from the handout's "Second Agricultural Revolution cause-and-effect chain" */
const nodes: Node[] = [
  {
    id: 'innovations',
    branch: 'root',
    label: 'Agricultural innovations',
    detail:
      'Enclosure, crop rotation, the seed drill, selective breeding, and mechanization—a package of changes that worked together.',
  },
  {
    id: 'productivity',
    branch: 'root',
    label: 'Higher productivity',
    detail: 'More food per acre of land and per worker. This is the hinge of the whole chain: both branches start here.',
  },
  {
    id: 'reliable',
    branch: 'food',
    label: 'More reliable food supply',
    detail: 'Increased food production decreased the cost of food, so more people could afford to eat well year-round.',
  },
  {
    id: 'diets',
    branch: 'food',
    label: 'Better diets & lower mortality',
    detail: 'Better-fed people resisted disease more successfully and fewer starved, so death rates fell.',
  },
  {
    id: 'population',
    branch: 'food',
    label: 'Population growth & longer life expectancy',
    detail: 'Increased food production increased population growth and life expectancy.',
  },
  {
    id: 'fewer',
    branch: 'labor',
    label: 'Fewer farm workers needed',
    detail: 'Machines took over for human laborers, and consolidated farms needed fewer hands.',
  },
  {
    id: 'migration',
    branch: 'labor',
    label: 'Rural-to-urban migration',
    detail: 'People were forced to move into cities for work in the new economic system of factories of the Industrial Revolution.',
  },
  {
    id: 'factory',
    branch: 'labor',
    label: 'Supply of factory labor',
    detail: 'Displaced rural workers became the labor force that industrial cities needed.',
  },
  {
    id: 'urban',
    branch: 'end',
    label: 'Urbanization & industrialization',
    detail:
      'Both branches converge here. Economic growth followed too: increased food production led to greater profits for farmers, and railroads invented during this time expanded markets because food could be transported further and faster.',
  },
];

function Box({ node, active, onSelect }: { node: Node; active: boolean; onSelect: (id: string) => void }) {
  return (
    <button
      type="button"
      className={`chainmap__node chainmap__node--${node.branch}${active ? ' is-active' : ''}`}
      onClick={() => onSelect(node.id)}
      aria-pressed={active}
    >
      {node.label}
    </button>
  );
}

export function SocialConsequences() {
  const [activeId, setActiveId] = useState('productivity');
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const byId = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <div>
      <p style={{ marginBottom: '0.75rem' }}>
        The handout's cause-and-effect chain splits in two after productivity rises. Click any box to read what
        happened at that step.
      </p>

      <div className="chainmap" role="group" aria-label="Second Agricultural Revolution cause-and-effect chain">
        <div className="chainmap__col">
          <Box node={byId('innovations')} active={activeId === 'innovations'} onSelect={setActiveId} />
        </div>
        <div className="chainmap__arrow" aria-hidden>→</div>
        <div className="chainmap__col">
          <Box node={byId('productivity')} active={activeId === 'productivity'} onSelect={setActiveId} />
        </div>
        <div className="chainmap__arrow chainmap__arrow--split" aria-hidden>
          <span>↗</span>
          <span>↘</span>
        </div>
        <div className="chainmap__branches">
          <div className="chainmap__row">
            <span className="chainmap__tag chainmap__tag--food">People live longer</span>
            <Box node={byId('reliable')} active={activeId === 'reliable'} onSelect={setActiveId} />
            <span className="chainmap__arrow" aria-hidden>→</span>
            <Box node={byId('diets')} active={activeId === 'diets'} onSelect={setActiveId} />
            <span className="chainmap__arrow" aria-hidden>→</span>
            <Box node={byId('population')} active={activeId === 'population'} onSelect={setActiveId} />
          </div>
          <div className="chainmap__row">
            <span className="chainmap__tag chainmap__tag--labor">People leave the farm</span>
            <Box node={byId('fewer')} active={activeId === 'fewer'} onSelect={setActiveId} />
            <span className="chainmap__arrow" aria-hidden>→</span>
            <Box node={byId('migration')} active={activeId === 'migration'} onSelect={setActiveId} />
            <span className="chainmap__arrow" aria-hidden>→</span>
            <Box node={byId('factory')} active={activeId === 'factory'} onSelect={setActiveId} />
          </div>
        </div>
        <div className="chainmap__arrow chainmap__arrow--merge" aria-hidden>
          <span>↘</span>
          <span>↗</span>
        </div>
        <div className="chainmap__col">
          <Box node={byId('urban')} active={activeId === 'urban'} onSelect={setActiveId} />
        </div>
      </div>

      <div className="chain__detail" aria-live="polite">
        <strong>{active.label}. </strong>
        {active.detail}
      </div>

      <div className="compare-cols" style={{ marginTop: '1.25rem' }}>
        <div className="compare-cols__pos">
          <h4>Social change</h4>
          <ul>
            <li>
              <strong>Increased food production</strong> decreased the cost of food and increased population growth and
              life expectancy.
            </li>
            <li>
              <strong>Rural-to-urban migration:</strong> machines took over for human laborers, which forced people into
              cities for factory work.
            </li>
            <li>
              <strong>Economic growth:</strong> greater profits for farmers, and railroads expanded markets by moving food
              further, faster.
            </li>
          </ul>
        </div>
        <div className="compare-cols__neg">
          <h4>Read the chain carefully</h4>
          <ul>
            <li>Agricultural change contributed to these outcomes alongside other economic and social factors.</li>
            <li>Better food supply lowered mortality and raised population, but it did not erase poverty.</li>
            <li>Enclosure removed common land from shared use, and mechanization displaced rural laborers.</li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <p className="section__eyebrow">Knowledge check</p>
        <QuizQuestion question={module54Check[0]} />
      </div>
    </div>
  );
}
