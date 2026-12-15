import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { GreenExplainer } from './GreenExplainer';
import { FarmingSimulator } from './FarmingSimulator';
import { ConsequencesCompare } from './ConsequencesCompare';
import { RegionalComparison } from './RegionalComparison';
import { CloseReading } from './CloseReading';

export function Module55() {
  return (
    <section id="topic-55" className="section" aria-labelledby="t55-title">
      <div className="container">
        <p className="section__eyebrow">Module 03 · Topic 5.5</p>
        <h2 id="t55-title" className="section__title">
          The Green Revolution
        </h2>
        <p className="section__question">Can We Feed More People Without Damaging the Environment?</p>
        <p className="section__lead">
          This module asks you to <strong>evaluate</strong> technologies, tradeoffs, and uneven regional outcomes.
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

          <LepcBlock type="EXPLORE" title="Regional comparison — Mexico, India, Sub-Saharan Africa">
            <RegionalComparison />
          </LepcBlock>

          <LepcBlock type="THINK" title="Close-reading activity">
            <CloseReading />
          </LepcBlock>

          <LepcBlock type="CHECK" title="Evaluation checkpoint">
            <div className="callout callout--info">
              Before the AP Challenge, check yourself: Can you explain how HYVs, chemicals, irrigation, and machines
              interact? Can you contrast Mexico, India, and Sub-Saharan Africa without treating Africa as uniform? Can
              you name both food-security gains and environmental or social costs?
            </div>
          </LepcBlock>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Compare regional patterns and interpret visual/tabular sources to explain uneven Green Revolution outcomes."
        />
      </div>
    </section>
  );
}
