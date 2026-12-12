import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearRememberedUsername,
  readRememberedUsername,
  saveRememberedUsername,
} from './rememberedUsername';

describe('remembered username storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('stores and reads only the identifier', () => {
    saveRememberedUsername('BH12696');

    expect(readRememberedUsername()).toBe('BH12696');
    expect(window.localStorage.length).toBe(1);
    expect(window.localStorage.getItem('password')).toBeNull();
  });

  it('clears a previously remembered identifier', () => {
    saveRememberedUsername('BH12696');
    clearRememberedUsername();

    expect(readRememberedUsername()).toBe('');
  });
});
