import { expect, test } from '@playwright/test';

const username = 'BH12696';
const password = 'POC123';
const divisions = [
  'Macy’s',
  'Macy’s Backstage',
  'Bloomingdale’s',
  'Bloomingdale’s Outlet',
];

async function signIn(page: import('@playwright/test').Page) {
  await page.getByLabel('Employee ID/Network ID/Email').fill(username);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

test.describe('Login flow', () => {
  test('accepts the demo credentials and opens the OneX Hub shell', async ({ page }) => {
    await page.goto('/');
    await signIn(page);

    await expect(page.getByRole('heading', { name: 'What would you like to work on today?' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Division: Macy’s' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Applications' })).toBeVisible();
    await expect(page.getByText('Search across applications, tools, and resources.')).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(8);
  });

  test('shows required feedback for missing credentials', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Log In' }).click();

    await expect(page.getByText('Employee ID, Network ID, or Email is required.')).toBeVisible();
    await expect(page.getByText('Password is required.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pulse Secure' })).toBeVisible();
  });

  test('shows generic failure, retains the identifier, and clears the password', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Employee ID/Network ID/Email').fill('incorrect');
    await page.getByLabel('Password', { exact: true }).fill('incorrect');
    await page.getByRole('button', { name: 'Log In' }).click();

    await expect(page.getByRole('alert')).toHaveText(
      'Unable to sign in. Check your details and try again.',
    );
    await expect(page.getByLabel('Employee ID/Network ID/Email')).toHaveValue('incorrect');
    await expect(page.getByLabel('Password', { exact: true })).toHaveValue('');
  });

  test('remembers the username across a reload but never the password', async ({ page }) => {
    await page.goto('/');
    await signIn(page);
    await page.reload();

    await expect(page.getByLabel('Employee ID/Network ID/Email')).toHaveValue(username);
    await expect(page.getByLabel('Password', { exact: true })).toHaveValue('');
    await expect(page.getByRole('checkbox', { name: 'Remember my username' })).toBeChecked();
  });

  test('clears remembered username immediately when the option is unchecked', async ({ page }) => {
    await page.goto('/');
    await signIn(page);
    await page.reload();
    await page.getByRole('checkbox', { name: 'Remember my username' }).uncheck();
    await expect.poll(() => page.evaluate(() => localStorage.length)).toBe(0);
    await page.reload();

    await expect(page.getByLabel('Employee ID/Network ID/Email')).toHaveValue('');
  });

  for (const width of [320, 768, 1024]) {
    test(`keeps the login view usable without horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');

      await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }
});

test.describe('Division change', () => {
  for (const division of divisions) {
    test(`selects ${division} and closes the menu`, async ({ page }) => {
      await page.goto('/');
      await signIn(page);
      await page.getByRole('button', { name: 'Division: Macy’s' }).click();
      await page.getByRole('option', { name: division, exact: true }).click();

      await expect(page.getByRole('button', { name: `Division: ${division}` })).toBeVisible();
      await expect(page.getByRole('listbox')).toHaveCount(0);
    });
  }

  test('resets to Macy’s after refresh', async ({ page }) => {
    await page.goto('/');
    await signIn(page);
    await page.getByRole('button', { name: 'Division: Macy’s' }).click();
    await page.getByRole('option', { name: 'Bloomingdale’s Outlet' }).click();
    await page.reload();
    await signIn(page);

    await expect(page.getByRole('button', { name: 'Division: Macy’s' })).toBeVisible();
  });

  for (const width of [320, 768, 1024]) {
    test(`keeps the shell usable without horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await signIn(page);

      await expect(page.getByRole('button', { name: 'Division: Macy’s' })).toBeVisible();
      await page.getByRole('button', { name: 'Division: Macy’s' }).click();
      await expect(page.getByRole('option', { name: 'Bloomingdale’s Outlet', exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }
});
