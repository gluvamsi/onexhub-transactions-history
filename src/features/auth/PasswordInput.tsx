import { FormField, getFieldErrorProps } from '../../components/FormField';

type PasswordInputProps = {
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  onVisibilityChange: (visible: boolean) => void;
  error?: string;
};

export function PasswordInput({
  value,
  onChange,
  visible,
  onVisibilityChange,
  error,
}: PasswordInputProps) {
  return (
    <FormField id="password" label="Password" error={error}>
      <div className="password-control">
        <input
          {...getFieldErrorProps('password', error)}
          autoComplete="current-password"
          className="form-input password-control__input"
          id="password"
          name="password"
          onChange={(event) => onChange(event.target.value)}
          required
          type={visible ? 'text' : 'password'}
          value={value}
        />
        <button
          aria-controls="password"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="password-control__toggle"
          onClick={() => onVisibilityChange(!visible)}
          type="button"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
    </FormField>
  );
}
