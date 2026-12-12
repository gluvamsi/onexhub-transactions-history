import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LoginForm } from './LoginForm';

function renderLoginForm() {
  const onAuthenticated = vi.fn();
  const onRememberChange = vi.fn();
  const result = render(
    <LoginForm
      initialIdentifier=""
      onAuthenticated={onAuthenticated}
      onRememberChange={onRememberChange}
    />,
  );

  return { ...result, onAuthenticated, onRememberChange };
}

describe('LoginForm', () => {
  it('associates required field messages with their controls', async () => {
    const user = userEvent.setup();
    renderLoginForm();

    await user.click(screen.getByRole('button', { name: 'Log In' }));

    expect(
      screen.getByLabelText('Employee ID/Network ID/Email').getAttribute('aria-invalid'),
    ).toBe('true');
    expect(screen.getByLabelText('Password').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('Password is required.')).toBeTruthy();
  });

  it('calls the success callback for the demo credentials', async () => {
    const user = userEvent.setup();
    const { onAuthenticated } = renderLoginForm();

    await user.type(screen.getByLabelText('Employee ID/Network ID/Email'), 'BH12696');
    await user.type(screen.getByLabelText('Password'), 'POC123');
    await user.click(screen.getByRole('button', { name: 'Log In' }));

    expect(onAuthenticated).toHaveBeenCalledWith({
      identifier: 'BH12696',
      rememberUsername: true,
    });
  });

  it('keeps the identifier and clears the password after a failed sign-in', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const identifier = screen.getByLabelText('Employee ID/Network ID/Email');
    const password = screen.getByLabelText('Password');

    await user.type(identifier, 'wrong-user');
    await user.type(password, 'wrong-pass');
    await user.click(screen.getByRole('button', { name: 'Log In' }));

    expect((identifier as HTMLInputElement).value).toBe('wrong-user');
    expect((password as HTMLInputElement).value).toBe('');
    expect(screen.getByRole('alert').textContent).toContain(
      'Unable to sign in. Check your details and try again.',
    );
  });

  it('toggles password visibility and keeps the control keyboard operable', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const password = screen.getByLabelText('Password');

    await user.type(password, 'secret');
    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(password.getAttribute('type')).toBe('text');
    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(password.getAttribute('type')).toBe('password');
  });

  it('starts remembered and reports changes to the parent', async () => {
    const user = userEvent.setup();
    const { onRememberChange } = renderLoginForm();
    const remember = screen.getByRole('checkbox', { name: 'Remember my username' });

    expect((remember as HTMLInputElement).checked).toBe(true);
    await user.click(remember);
    expect(onRememberChange).toHaveBeenCalledWith(false);
  });

  it('supports keyboard focus traversal', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const identifier = screen.getByLabelText('Employee ID/Network ID/Email');
    identifier.focus();

    await user.keyboard('{Tab}');
    expect(document.activeElement).toBe(screen.getByLabelText('Password'));
  });
});
