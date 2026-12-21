import { CheckCircle2 } from 'lucide-react';
import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { QuizQuestion } from '../shared/QuizQuestion';
import { GreenExplainer } from './GreenExplainer';
import { FarmingSimulator } from './FarmingSimulator';
import { ConsequencesCompare } from './ConsequencesCompare';
import { UnevenOutcomes } from './UnevenOutcomes';
import { module55Check } from '../../data/quiz';

const takeaways = [
  'The Green Revolution was a package of HYV seeds, chemicals, irrigation, and machinery, and the package matters more than any one part.',
  'The original Green Revolution used selective breeding, so do not automatically label it GMO agriculture.',
  'Intensification means more output from the same land, and that is the core geographic idea here.',
  'India is the standard case because grain production rose sharply and dependence on food aid fell.',
  'Green Revolution diffusion was uneven because adoption depended on capital, infrastructure, government support, and environment.',
  'More food production can raise carrying capacity without solving hunger, because food security also depends on access and distribution.',
  'A country can show success in national grain output while small farmers still face debt, displacement, or migration.',
  'The same changes that raised yields also drove many of the biggest environmental costs, especially water depletion, pollution, and biodiversity loss.',
];

export function Module55() {
  return (
    <section id="topic-55" className="section" aria-labelledby="t55-title">
      <div className="container">
        <p className="section__eyebrow">Module 02 · Topic 5.5</p>
        <h2 id="t55-title" className="section__title">
          The Green Revolution
        </h2>
        <p className="section__question">Can We Feed More People Without Damaging the Environment?</p>
        <p className="section__lead">
          This module asks you to <strong>evaluate</strong>—weigh the input package against its costs, and decide why a
          revolution that raised national grain output still left many farmers behind.
        </p>

        <div className="lepc">
          <LepcBlock type="LEARN" title="How the Green Revolution works">
            <GreenExplainer />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Interactive farming simulator">
            <FarmingSimulator />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Positive vs. negative consequences">
            <ConsequencesCompare />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Uneven outcomes — who adopted, who gained, who paid">
            <UnevenOutcomes />
          </LepcBlock>

          <LepcBlock type="THINK" title="Carrying capacity vs. food security">
            <p>
              More food production can raise carrying capacity without solving hunger. If a country's grain output rises
              sharply while small farmers take on debt or leave the land, has that country become more food secure—for
              whom? What would have to change about <em>access</em> and <em>distribution</em>, not just production?
            </p>
          </LepcBlock>

          <LepcBlock type="CHECK" title="Knowledge check">
            <QuizQuestion question={module55Check[0]} />
          </LepcBlock>
        </div>

        <div className="takeaways" aria-label="Key takeaways for Topic 5.5">
          <h3>Key takeaways</h3>
          <ul>
            {takeaways.map((t) => (
              <li key={t}>
                <CheckCircle2 size={16} aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Skill 2.D: explain why outcomes differed between farms and regions that could and could not adopt the package. Skill 4.D: compare patterns in the consequence lists and cause-and-effect chains to draw conclusions about tradeoffs."
        />
      </div>
    </section>
  );
}
