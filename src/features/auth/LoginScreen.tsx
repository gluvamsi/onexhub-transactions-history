import { BrandMark } from '../../components/BrandMark';
import { LoginForm, type LoginSuccess } from './LoginForm';
import './auth.css';

type LoginScreenProps = {
  initialIdentifier: string;
  onAuthenticated: (login: LoginSuccess) => void;
  onRememberChange: (remember: boolean) => void;
};

const FOOTER_REFERENCES = [
  'Cookies & Privacy Policy',
  'Terms & Conditions',
  'Having Trouble?',
];

export function LoginScreen({
  initialIdentifier,
  onAuthenticated,
  onRememberChange,
}: LoginScreenProps) {
  return (
    <div className="login-screen">
      <main className="login-screen__main">
        <section aria-labelledby="login-title" className="login-panel">
          <div aria-label="Pulse Secure" className="pulse-brand">
            <BrandMark className="pulse-brand__mark" variant="pulse" />
            <h1 className="pulse-brand__name" id="login-title">
              Pulse Secure
            </h1>
          </div>

          <LoginForm
            initialIdentifier={initialIdentifier}
            onAuthenticated={onAuthenticated}
            onRememberChange={onRememberChange}
          />

          <span className="login-panel__recovery">
            Forgot / Unlock / Change Password
          </span>
        </section>
      </main>

      <footer aria-label="Information" className="login-footer">
        <nav aria-label="Information links" className="login-footer__links">
          {FOOTER_REFERENCES.map((reference) => (
            <span className="login-footer__link" key={reference}>
              {reference}
            </span>
          ))}
        </nav>
        <span className="login-footer__version">7.1.2 - build 2024.04.09</span>
      </footer>
    </div>
  );
}
