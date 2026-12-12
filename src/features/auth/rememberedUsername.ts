const REMEMBERED_USERNAME_KEY = 'macys-th.remembered-username';

function getStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readRememberedUsername(): string {
  try {
    return getStorage()?.getItem(REMEMBERED_USERNAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveRememberedUsername(identifier: string): void {
  try {
    getStorage()?.setItem(REMEMBERED_USERNAME_KEY, identifier);
  } catch {
    // Browser storage can be unavailable; sign-in remains a local POC flow.
  }
}

export function clearRememberedUsername(): void {
  try {
    getStorage()?.removeItem(REMEMBERED_USERNAME_KEY);
  } catch {
    // Ignore unavailable storage and keep the form usable.
  }
}
