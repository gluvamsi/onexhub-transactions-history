export type LoginField = 'identifier' | 'password';

export type DemoAuthResult =
  | { status: 'success' }
  | { status: 'invalid'; fieldErrors: Partial<Record<LoginField, string>> }
  | { status: 'failure' };

const DEMO_CREDENTIALS = {
  identifier: 'BH12696',
  password: 'POC123',
} as const;

export function authenticateDemoCredentials(
  identifier: string,
  password: string,
): DemoAuthResult {
  const fieldErrors: Partial<Record<LoginField, string>> = {};

  if (identifier.length === 0) {
    fieldErrors.identifier = 'Employee ID, Network ID, or Email is required.';
  }

  if (password.length === 0) {
    fieldErrors.password = 'Password is required.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'invalid', fieldErrors };
  }

  if (
    identifier === DEMO_CREDENTIALS.identifier &&
    password === DEMO_CREDENTIALS.password
  ) {
    return { status: 'success' };
  }

  return { status: 'failure' };
}
