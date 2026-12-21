import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../shared/QuizQuestion';
import { apChallengeMCQ } from '../../data/quiz';

interface Props {
  onScoreChange: (correct: number, answered: number) => void;
}

export function StimulusMCQ({ onScoreChange }: Props) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState(0);

  useEffect(() => {
    const values = Object.values(results);
    onScoreChange(values.filter(Boolean).length, values.length);
  }, [results, onScoreChange]);

  function handleAnswered(id: string, correct: boolean) {
    setResults((prev) => ({ ...prev, [id]: correct }));
  }

  function handleReset(id: string) {
    setResults((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function resetAll() {
    setResults({});
    setRound((r) => r + 1);
  }

  const answered = Object.keys(results).length;

  return (
    <div>
      <div className="challenge-progress">
        <span>
          Progress: {answered} / {apChallengeMCQ.length} answered
        </span>
        <span className="score-badge">Correct so far: {Object.values(results).filter(Boolean).length}</span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={resetAll} style={{ marginLeft: 'auto' }}>
          <RotateCcw size={14} /> Restart quiz
        </button>
      </div>
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {apChallengeMCQ.map((q, i) => (
          <div key={`${round}-${q.id}`}>
            <p className="section__eyebrow">Question {i + 1}</p>
            <QuizQuestion
              question={q}
              onAnswered={(c) => handleAnswered(q.id, c)}
              onReset={() => handleReset(q.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
