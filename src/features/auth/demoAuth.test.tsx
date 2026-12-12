import { describe, expect, it } from 'vitest';
import { authenticateDemoCredentials } from './demoAuth';

describe('authenticateDemoCredentials', () => {
  it('accepts only the exact demo credential pair', () => {
    expect(authenticateDemoCredentials('BH12696', 'POC123')).toEqual({
      status: 'success',
    });
    expect(authenticateDemoCredentials('bh12696', 'POC123')).toEqual({
      status: 'failure',
    });
    expect(authenticateDemoCredentials('BH12696', 'poc123')).toEqual({
      status: 'failure',
    });
  });

  it('reports every missing required field', () => {
    expect(authenticateDemoCredentials('', '')).toEqual({
      status: 'invalid',
      fieldErrors: {
        identifier: 'Employee ID, Network ID, or Email is required.',
        password: 'Password is required.',
      },
    });
  });

  it('identifies the missing identifier independently', () => {
    expect(authenticateDemoCredentials('', 'POC123')).toEqual({
      status: 'invalid',
      fieldErrors: {
        identifier: 'Employee ID, Network ID, or Email is required.',
      },
    });
  });

  it('identifies the missing password independently', () => {
    expect(authenticateDemoCredentials('BH12696', '')).toEqual({
      status: 'invalid',
      fieldErrors: { password: 'Password is required.' },
    });
  });

  it('returns a generic failure for other non-empty pairs', () => {
    expect(authenticateDemoCredentials('wrong-user', 'wrong-pass')).toEqual({
      status: 'failure',
    });
  });
});
