import { useState, type FormEvent } from 'react';
import { FormField, getFieldErrorProps } from '../../components/FormField';
import { InlineFeedback } from '../../components/InlineFeedback';
import { authenticateDemoCredentials, type LoginField } from './demoAuth';
import { PasswordInput } from './PasswordInput';
import { RememberUsername } from './RememberUsername';

export type LoginSuccess = {
  identifier: string;
  rememberUsername: boolean;
};

type LoginFormProps = {
  initialIdentifier: string;
  onAuthenticated: (login: LoginSuccess) => void;
  onRememberChange: (remember: boolean) => void;
};

const GENERIC_AUTH_ERROR = 'Unable to sign in. Check your details and try again.';

export function LoginForm({
  initialIdentifier,
  onAuthenticated,
  onRememberChange,
}: LoginFormProps) {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [password, setPassword] = useState('');
  const [rememberUsername, setRememberUsername] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<LoginField, string>>>({});
  const [authenticationError, setAuthenticationError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthenticationError('');

    const result = authenticateDemoCredentials(identifier, password);
    if (result.status === 'invalid') {
      setFieldErrors(result.fieldErrors);
      return;
    }

    setFieldErrors({});
    if (result.status === 'failure') {
      setPassword('');
      setAuthenticationError(GENERIC_AUTH_ERROR);
      return;
    }

    onAuthenticated({ identifier, rememberUsername });
  }

  function handleRememberChange(checked: boolean) {
    setRememberUsername(checked);
    onRememberChange(checked);
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <FormField
        id="identifier"
        label="Employee ID/Network ID/Email"
        error={fieldErrors.identifier}
      >
        <input
          {...getFieldErrorProps('identifier', fieldErrors.identifier)}
          autoComplete="username"
          className="form-input"
          id="identifier"
          name="identifier"
          onChange={(event) => {
            setIdentifier(event.target.value);
            setAuthenticationError('');
          }}
          required
          type="text"
          value={identifier}
        />
      </FormField>

      <PasswordInput
        error={fieldErrors.password}
        onChange={(value) => {
          setPassword(value);
          setAuthenticationError('');
        }}
        onVisibilityChange={setShowPassword}
        value={password}
        visible={showPassword}
      />

      <RememberUsername checked={rememberUsername} onChange={handleRememberChange} />

      {authenticationError ? (
        <InlineFeedback className="login-form__feedback" tone="error">
          {authenticationError}
        </InlineFeedback>
      ) : null}

      <button className="login-form__submit" type="submit">
        Log In
      </button>
    </form>
  );
}
