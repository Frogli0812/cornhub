import { useCallback, useState } from 'react';
import { Trophy } from 'lucide-react';
import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { StimulusMCQ } from './StimulusMCQ';
import { SAQActivity } from './SAQActivity';
import { ClassificationChallenge } from './ClassificationChallenge';
import { apChallengeMCQ, classificationItems } from '../../data/quiz';

export function APChallenge() {
  const [mcCorrect, setMcCorrect] = useState(0);
  const [mcAnswered, setMcAnswered] = useState(0);
  const [classScore, setClassScore] = useState<number | null>(null);
  const handleMcqScore = useCallback((correct: number, answered: number) => {
    setMcCorrect(correct);
    setMcAnswered(answered);
  }, []);

  const mcTotal = apChallengeMCQ.length;
  const classTotal = classificationItems.length;
  const overallTotal = mcTotal + classTotal;
  const overallScore = mcCorrect + (classScore ?? 0);
  const stepsDone = (mcAnswered === mcTotal ? 1 : 0) + (classScore !== null ? 1 : 0);

  return (
    <section id="ap-challenge" className="section section--alt" aria-labelledby="ap-title">
      <div className="container">
        <p className="section__eyebrow">Module 03 · Assessment</p>
        <h2 id="ap-title" className="section__title">
          AP Challenge
        </h2>
        <p className="section__lead">
          Test your understanding across Topics 5.4 and 5.5 with stimulus-based multiple choice, a short-answer
          writing task, and a classification challenge.
        </p>

        <div className="challenge-progress" aria-live="polite">
          <span className="score-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Trophy size={16} aria-hidden />
            Overall score: {overallScore} / {overallTotal}
          </span>
          <span>MCQ: {mcCorrect} correct · {mcAnswered}/{mcTotal} answered</span>
          <span>Classification: {classScore === null ? 'not checked yet' : `${classScore}/${classTotal}`}</span>
          <span className="challenge-progress__steps" aria-label="Scored activities completed">
            {[0, 1].map((i) => (
              <span key={i} className={`navbar__dot${i < stepsDone ? ' is-done' : ''}`} aria-hidden />
            ))}
            {stepsDone}/2 scored activities complete
          </span>
        </div>

        <div className="lepc">
          <LepcBlock type="CHECK" title="Stimulus-based multiple choice">
            <StimulusMCQ onScoreChange={handleMcqScore} />
          </LepcBlock>

          <LepcBlock type="CHECK" title="AP short answer (SAQ / FRQ)">
            <SAQActivity />
          </LepcBlock>

          <LepcBlock type="CHECK" title="Final knowledge challenge — classify the concepts">
            <ClassificationChallenge onScore={setClassScore} />
          </LepcBlock>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Skill 2.D: explain the significance of geographic similarities and differences between the two revolutions and between farmers who could and could not adopt new technology. Skill 4.D: compare patterns in visual sources such as the runoff and salinization map and the productivity chain."
        />
      </div>
    </section>
  );
}
