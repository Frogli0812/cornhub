import { useState } from 'react';
import { QuizQuestion } from '../shared/QuizQuestion';
import { apChallengeMCQ } from '../../data/quiz';

interface Props {
  onScoreChange: (correct: number, total: number) => void;
}

export function StimulusMCQ({ onScoreChange }: Props) {
  const [results, setResults] = useState<Record<string, boolean>>({});

  function handleAnswered(id: string, correct: boolean) {
    setResults((prev) => {
      const next = { ...prev, [id]: correct };
      const values = Object.values(next);
      onScoreChange(values.filter(Boolean).length, apChallengeMCQ.length);
      return next;
    });
  }

  const answered = Object.keys(results).length;

  return (
    <div>
      <div className="challenge-progress">
        <span>
          Progress: {answered} / {apChallengeMCQ.length} answered
        </span>
        <span className="score-badge">
          Correct so far: {Object.values(results).filter(Boolean).length}
        </span>
      </div>
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {apChallengeMCQ.map((q, i) => (
          <div key={q.id}>
            <p className="section__eyebrow">Question {i + 1}</p>
            <QuizQuestion question={q} onAnswered={(c) => handleAnswered(q.id, c)} />
          </div>
        ))}
      </div>
    </div>
  );
}
