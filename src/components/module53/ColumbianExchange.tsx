import { useState } from 'react';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { columbianExchangeItems } from '../../data/hearths';

type Direction = 'new-to-old' | 'old-to-new' | 'all';

export function ColumbianExchange() {
  const [direction, setDirection] = useState<Direction>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const newToOld = columbianExchangeItems.filter((i) => i.direction === 'new-to-old');
  const oldToNew = columbianExchangeItems.filter((i) => i.direction === 'old-to-new');
  const active = columbianExchangeItems.find((i) => i.id === activeId);

  function highlight(itemDirection: 'new-to-old' | 'old-to-new') {
    if (direction === 'all') return true;
    return direction === itemDirection;
  }

  return (
    <div>
      <div className="exchange">
        <div className="exchange__col">
          <h4>New World → Old World</h4>
          {newToOld.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`exchange__item${activeId === item.id ? ' is-active' : ''}`}
              style={{ opacity: highlight('new-to-old') ? 1 : 0.35 }}
              onClick={() => {
                setActiveId(item.id);
                setDirection('new-to-old');
              }}
            >
              <span className="chip chip--green">{item.category}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="exchange__arrows">
          <button
            type="button"
            className={`exchange__arrow-btn${direction === 'new-to-old' ? ' is-active--new' : ''}`}
            onClick={() => setDirection('new-to-old')}
            aria-pressed={direction === 'new-to-old'}
          >
            <ArrowRight size={18} aria-hidden />
            New → Old
          </button>
          <button
            type="button"
            className={`exchange__arrow-btn${direction === 'all' ? ' is-active' : ''}`}
            onClick={() => setDirection('all')}
            aria-pressed={direction === 'all'}
          >
            <ArrowLeftRight size={18} aria-hidden />
            Both ways
          </button>
          <button
            type="button"
            className={`exchange__arrow-btn${direction === 'old-to-new' ? ' is-active' : ''}`}
            onClick={() => setDirection('old-to-new')}
            aria-pressed={direction === 'old-to-new'}
          >
            <ArrowRight size={18} aria-hidden style={{ transform: 'rotate(180deg)' }} />
            Old → New
          </button>
        </div>

        <div className="exchange__col">
          <h4>Old World → New World</h4>
          {oldToNew.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`exchange__item${activeId === item.id ? ' is-active' : ''}`}
              style={{ opacity: highlight('old-to-new') ? 1 : 0.35 }}
              onClick={() => {
                setActiveId(item.id);
                setDirection('old-to-new');
              }}
            >
              <span className="chip">{item.category}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="callout" style={{ marginTop: '1rem' }} aria-live="polite">
          <strong>{active.name}: </strong>
          {active.note}
        </div>
      )}

      <div className="callout callout--info">
        The Columbian Exchange altered global diets, agriculture, and population growth by redistributing calorie-rich
        crops, livestock, and farming practices between the Americas and Afro-Eurasia. New World crops such as potato and
        maize supported population expansion in many Old World regions, while Old World grains and animals reshaped New
        World farming systems.
      </div>
    </div>
  );
}
