import pulseSecureLogo from '../assets/pulse-secure-logo.png';

type BrandMarkProps = {
  variant?: 'star' | 'pulse';
  className?: string;
};

export function BrandMark({ variant = 'star', className }: BrandMarkProps) {
  const classes = ['brand-mark', `brand-mark--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  if (variant === 'pulse') {
    return (
      <svg aria-hidden="true" className={classes} viewBox="203 58 432 428">
        <image
          height="524"
          href={pulseSecureLogo}
          preserveAspectRatio="none"
          width="782"
          x="0"
          y="0"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className={classes} viewBox="0 0 32 32" fill="none">
      <path
        d="m16 1.5 3.5 9.9 10.2.3-8.1 6.1 2.9 9.8-8.5-5.6-8.5 5.6 2.9-9.8-8.1-6.1 10.2-.3L16 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
