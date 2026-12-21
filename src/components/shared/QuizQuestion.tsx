import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { MCQQuestion } from '../../data/quiz';
import { StimulusVisual } from './StimulusVisual';

interface Props {
  question: MCQQuestion;
  onAnswered?: (correct: boolean) => void;
  onReset?: () => void;
}

export function QuizQuestion({ question, onAnswered, onReset }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const answered = selected !== null;
  const correctId = question.options.find((o) => o.correct)?.id;
  const isCorrect = selected === correctId;
  const selectedOpt = question.options.find((o) => o.id === selected);
  const correctOpt = question.options.find((o) => o.correct);

  function choose(id: string) {
    if (answered) return;
    setSelected(id);
    onAnswered?.(id === correctId);
  }

  function reset() {
    setSelected(null);
    onReset?.();
  }

  return (
    <div className="panel">
      {question.stimulusVisual && <StimulusVisual kind={question.stimulusVisual} />}
      {question.stimulus && (
        <div className="callout callout--info" role="note">
          <strong>Stimulus: </strong>
          {question.stimulus}
        </div>
      )}
      <p style={{ fontWeight: 600, marginBottom: '1rem' }}>{question.prompt}</p>
      <div role="group" aria-label="Answer choices">
        {question.options.map((opt) => {
          let cls = 'quiz-option';
          if (selected === opt.id) cls += ' is-selected';
          if (answered && opt.correct) cls += ' is-correct';
          if (answered && selected === opt.id && !opt.correct) cls += ' is-wrong';
          return (
            <button
              key={opt.id}
              type="button"
              className={cls}
              disabled={answered}
              onClick={() => choose(opt.id)}
              aria-pressed={selected === opt.id}
            >
              <strong style={{ marginRight: '0.4rem' }}>{opt.id.toUpperCase()}.</strong>
              {opt.text}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`feedback ${isCorrect ? 'feedback--ok' : 'feedback--no'}`} role="status">
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            {isCorrect ? 'Correct' : 'Not quite'}
          </p>
          {!isCorrect && correctOpt && (
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>Correct answer: {correctOpt.id.toUpperCase()}.</strong> {correctOpt.text}
            </p>
          )}
          <p>{question.explanation}</p>
          {!isCorrect && selectedOpt?.whyWrong && (
            <p style={{ marginTop: '0.5rem' }}>
              <em>Why {selectedOpt.id.toUpperCase()} is incorrect: </em>
              {selectedOpt.whyWrong}
            </p>
          )}
          <details style={{ marginTop: '0.6rem', fontSize: '0.9rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Why the other choices are incorrect</summary>
            <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem' }}>
              {question.options
                .filter((o) => !o.correct && o.id !== selected && o.whyWrong)
                .map((o) => (
                  <li key={o.id} style={{ marginBottom: '0.3rem' }}>
                    <strong>{o.id.toUpperCase()}.</strong> {o.whyWrong}
                  </li>
                ))}
            </ul>
          </details>
          <button type="button" className="btn btn--ghost btn--sm" style={{ marginTop: '0.75rem' }} onClick={reset}>
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
