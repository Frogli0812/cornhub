import type { ReactNode } from 'react';
import { BookOpen, Compass, HelpCircle, Brain } from 'lucide-react';

const icons = {
  LEARN: BookOpen,
  EXPLORE: Compass,
  THINK: Brain,
  CHECK: HelpCircle,
} as const;

interface Props {
  type: keyof typeof icons;
  title?: string;
  children: ReactNode;
}

export function LepcBlock({ type, title, children }: Props) {
  const Icon = icons[type];
  return (
    <div className="lepc__block">
      <div className="lepc__label">
        <Icon aria-hidden />
        {type}
        {title ? ` — ${title}` : ''}
      </div>
      {children}
    </div>
  );
}
