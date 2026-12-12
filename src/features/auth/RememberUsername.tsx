type RememberUsernameProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function RememberUsername({ checked, onChange }: RememberUsernameProps) {
  return (
    <label className="remember-username">
      <input
        checked={checked}
        name="rememberUsername"
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      <span>Remember my username</span>
    </label>
  );
}
