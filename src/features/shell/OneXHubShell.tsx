import type { Division } from '../division/divisions';
import { OneXHubHeader } from './OneXHubHeader';
import { OneXHubLanding } from './OneXHubLanding';
import './shell.css';

type OneXHubShellProps = {
  division: Division;
  onDivisionChange: (division: Division) => void;
};

export function OneXHubShell({ division, onDivisionChange }: OneXHubShellProps) {
  return (
    <div className="hub-shell">
      <OneXHubHeader division={division} onDivisionChange={onDivisionChange} />
      <main>
        <OneXHubLanding />
      </main>
    </div>
  );
}
