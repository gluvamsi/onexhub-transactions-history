import { useState } from 'react';
import { LoginScreen } from './features/auth/LoginScreen';
import type { LoginSuccess } from './features/auth/LoginForm';
import {
  clearRememberedUsername,
  readRememberedUsername,
  saveRememberedUsername,
} from './features/auth/rememberedUsername';
import { DEFAULT_DIVISION, type Division } from './features/division/divisions';
import { OneXHubShell } from './features/shell/OneXHubShell';

type AppView = 'login' | 'hub';

export default function App() {
  const [view, setView] = useState<AppView>('login');
  const [division, setDivision] = useState<Division>(DEFAULT_DIVISION);
  const [initialIdentifier] = useState(readRememberedUsername);

  function handleRememberChange(remember: boolean) {
    if (!remember) clearRememberedUsername();
  }

  function handleAuthenticated({ identifier, rememberUsername }: LoginSuccess) {
    if (rememberUsername) {
      saveRememberedUsername(identifier);
    } else {
      clearRememberedUsername();
    }

    setView('hub');
  }

  return view === 'login' ? (
    <LoginScreen
      initialIdentifier={initialIdentifier}
      onAuthenticated={handleAuthenticated}
      onRememberChange={handleRememberChange}
    />
  ) : (
    <OneXHubShell division={division} onDivisionChange={setDivision} />
  );
}
