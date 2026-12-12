import { BrandMark } from '../../components/BrandMark';
import { DivisionSelector } from '../division/DivisionSelector';
import type { Division } from '../division/divisions';

type OneXHubHeaderProps = {
  division: Division;
  onDivisionChange: (division: Division) => void;
};

export function OneXHubHeader({ division, onDivisionChange }: OneXHubHeaderProps) {
  return (
    <header className="hub-header">
      <div className="hub-header__brand">
        <BrandMark className="hub-header__star" />
        <span className="hub-header__brand-name">OneX Hub</span>
      </div>

      <div className="hub-header__controls">
        <DivisionSelector onChange={onDivisionChange} value={division} />
        <span aria-label="User profile" className="hub-header__avatar" role="img">
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="15" fill="#eeeeee" />
            <circle cx="16" cy="12" r="5" fill="#888888" />
            <path d="M6.5 26c1.7-5 5-7.5 9.5-7.5s7.8 2.5 9.5 7.5" fill="#888888" />
          </svg>
        </span>
        <span aria-hidden="true" className="hub-header__sign-out-mark">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10" stroke="currentColor" strokeWidth="1.7" />
          </svg>
        </span>
      </div>
    </header>
  );
}
