import type { ReactNode } from 'react';

type InlineFeedbackProps = {
  children: ReactNode;
  tone?: 'error' | 'info';
  className?: string;
};

export function InlineFeedback({
  children,
  tone = 'info',
  className,
}: InlineFeedbackProps) {
  return (
    <div
      className={['inline-feedback', `inline-feedback--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
    >
      {children}
    </div>
  );
}
