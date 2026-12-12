import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { DIVISIONS } from './divisions';
import { DivisionSelector } from './DivisionSelector';

function InteractiveSelector() {
  const [division, setDivision] = useState<(typeof DIVISIONS)[number]>(DIVISIONS[0]);
  return <DivisionSelector onChange={setDivision} value={division} />;
}

describe('DivisionSelector', () => {
  it('starts with Macy’s and exposes all four divisions', async () => {
    const user = userEvent.setup();
    render(<InteractiveSelector />);
    const trigger = screen.getByRole('button', { name: 'Division: Macy’s' });

    expect(trigger).toBeTruthy();
    await user.click(trigger);

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(4);
    expect(options.map((option) => option.textContent)).toEqual([...DIVISIONS]);
    expect(options[0]?.getAttribute('aria-selected')).toBe('true');
  });

  it('supports arrow-key selection, Enter, and closes after selection', async () => {
    const user = userEvent.setup();
    render(<InteractiveSelector />);
    await user.click(screen.getByRole('button', { name: 'Division: Macy’s' }));
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(screen.getByRole('button', { name: 'Division: Macy’s Backstage' })).toBeTruthy();
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('closes with Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<InteractiveSelector />);
    const trigger = screen.getByRole('button', { name: 'Division: Macy’s' });
    await user.click(trigger);
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('listbox')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
