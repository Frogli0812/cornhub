import { useState } from 'react';
import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { StimulusMCQ } from './StimulusMCQ';
import { SAQActivity } from './SAQActivity';
import { ClassificationChallenge } from './ClassificationChallenge';

export function APChallenge() {
  const [mcCorrect, setMcCorrect] = useState(0);
  const [mcTotal, setMcTotal] = useState(5);

  return (
    <section id="ap-challenge" className="section section--alt" aria-labelledby="ap-title">
      <div className="container">
        <p className="section__eyebrow">Module 04 · Assessment</p>
        <h2 id="ap-title" className="section__title">
          AP Challenge
        </h2>
        <p className="section__lead">
          Test your understanding across Topics 5.3, 5.4, and 5.5 with stimulus-based multiple choice, a short-answer
          writing task, and a classification challenge.
        </p>

        <div className="challenge-progress">
          <span className="score-badge">
            MCQ score tracker: {mcCorrect} correct (of {mcTotal} questions)
          </span>
        </div>

        <div className="lepc">
          <LepcBlock type="CHECK" title="Stimulus-based multiple choice">
            <StimulusMCQ
              onScoreChange={(correct, total) => {
                setMcCorrect(correct);
                setMcTotal(total);
              }}
            />
          </LepcBlock>

          <LepcBlock type="CHECK" title="AP short answer (SAQ / FRQ)">
            <SAQActivity />
          </LepcBlock>

          <LepcBlock type="CHECK" title="Final knowledge challenge — classify the concepts">
            <ClassificationChallenge />
          </LepcBlock>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Stimulus analysis and comparison across agricultural revolutions and regions."
        />
      </div>
    </section>
  );
}
