import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { DEMO_ADMIN } from '../src/lib/demo-auth';
async function organizer(page: Page) {
  await page.goto('/sign-in');
  await page.getByLabel('Email address').fill(DEMO_ADMIN.email);
  await page.getByLabel('Password', { exact: true }).fill(DEMO_ADMIN.password);
  await page.getByRole('button', { name: 'Open organizer preview' }).click();
  await expect(
    page.getByRole('heading', { name: 'A little preparation. A great evening.' }),
  ).toBeVisible();
}

test('landing, optional referral, quantity, draft payment and print', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kwerdas');
  await expect(page.getByText('₱250 · General admission')).toBeVisible();
  await page.screenshot({ path: 'artifacts/home-desktop.png', fullPage: true });
  await page.locator('.hero').screenshot({ path: 'artifacts/hero-preview.png' });
  await page.getByRole('button', { name: 'Be part of the evening' }).click();
  await page.getByRole('button', { name: 'Continue to payment draft' }).click();
  await expect(page.getByLabel('Full name')).toBeFocused();
  await expect(page.getByText('Enter a name for the sample ticket.')).toBeVisible();
  await page.getByLabel('Full name').fill('Preview Guest');
  await page.getByLabel('Email address').fill('guest@example.com');
  await page.getByRole('button', { name: 'Add one ticket' }).click();
  await page.getByLabel('I have a code').check();
  await page.getByLabel('Member referral code').fill('WRONG');
  await page.getByRole('button', { name: 'Continue to payment draft' }).click();
  await expect(page.getByText('Code not found. Check the spelling, or choose Pass.')).toBeVisible();
  await page.getByLabel('Member referral code').fill('scfr-demo');
  await page.getByRole('button', { name: 'Continue to payment draft' }).click();
  await expect(page.getByText('Demo member · SCFR-DEMO')).toBeVisible();
  await expect(page.getByText('₱500', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Payments not open' })).toBeDisabled();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByLabel('Full name')).toHaveValue('Preview Guest');
  await page.getByLabel('Pass', { exact: true }).check();
  await page.getByRole('button', { name: 'Continue to payment draft' }).click();
  await expect(page.getByText('No referral', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Preview sample ticket' }).click();
  await expect(page.locator('.sample-ticket')).toContainText('Kwerdas of the South');
  await expect(page.locator('.ticket-stub')).toContainText('NOT VALID');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.sample-ticket')).toBeVisible();
  await expect(page.locator('header.header')).not.toBeVisible();
  await page.screenshot({ path: 'artifacts/sample-ticket-print.png' });
  await page.emulateMedia({ media: 'screen' });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Be part of the evening' })).toBeFocused();
});

test('sign-in validation, Google explanation and organizer flow', async ({ page }) => {
  await page.goto('/admin');
  await expect(page.getByRole('link', { name: 'Go to sign in' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to sign in' }).click();
  await expect(page.locator('body')).not.toContainText(DEMO_ADMIN.email);
  await expect(page.locator('body')).not.toContainText(DEMO_ADMIN.password);
  await expect(page.getByRole('button', { name: 'Fill demo details' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Continue with Google' }).click();
  await expect(
    page.getByText('Google sign-in isn’t connected yet.', { exact: false }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Open organizer preview' }).click();
  await expect(page.getByLabel('Email address')).toBeFocused();
  await page.getByLabel('Email address').fill('wrong@example.com');
  await page.getByLabel('Password', { exact: true }).fill('wrong');
  await page.getByRole('button', { name: 'Open organizer preview' }).click();
  await expect(page.locator('.form-error-banner')).toContainText('incorrect');
  await page.getByLabel('Email address').fill(DEMO_ADMIN.email);
  await page.getByLabel('Password', { exact: true }).fill(DEMO_ADMIN.password);
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(page.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'text');
  await page.screenshot({ path: 'artifacts/sign-in-desktop.png', fullPage: true });
  await page.getByRole('button', { name: 'Open organizer preview' }).click();
  await expect(
    page.getByRole('heading', { name: 'A little preparation. A great evening.' }),
  ).toBeVisible();
  await page.screenshot({ path: 'artifacts/admin-desktop.png', fullPage: true });
  await page.getByRole('button', { name: 'Reservations', exact: false }).first().click();
  await page.getByLabel('Search sample reservations').fill('nothing');
  await expect(page.getByRole('heading', { name: 'No matching reservations' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByRole('button', { name: 'Pending', exact: true }).click();
  await expect(
    page.getByText('Showing 3 of 6 sample reservations.', { exact: false }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Confirm DEMO-002 sample', exact: true }).click();
  await expect(
    page.getByText('Showing 2 of 6 sample reservations.', { exact: false }),
  ).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export samples' }).click();
  expect((await download).suggestedFilename()).toBe('scfr-sample-reservations.csv');
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page).toHaveURL(/sign-in/);
  await page.goto('/admin');
  await expect(page.getByRole('link', { name: 'Go to sign in' })).toBeVisible();
});

test('concert edits and member codes connect to the public preview', async ({ page }) => {
  await organizer(page);
  await page.getByRole('button', { name: 'Concert settings', exact: true }).click();
  await page.getByLabel('Concert title', { exact: true }).fill('Kwerdas Test Concert');
  await page.getByLabel('Ticket price (PHP)').fill('300');
  await page.getByRole('button', { name: 'Save concert changes' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Concert changes saved' })).toBeVisible();
  await page.getByRole('button', { name: 'Member referrals', exact: true }).click();
  await page.getByRole('button', { name: 'Add member', exact: true }).click();
  await page.getByLabel('Member name', { exact: true }).nth(1).fill('Preview Member');
  await page.getByLabel('Referral code', { exact: true }).nth(1).fill('scfr-test');
  await page.getByRole('button', { name: 'Save member referrals' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'Member referrals saved' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'View concert site' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kwerdas Test Concert');
  await expect(page.getByText('₱300 · General admission')).toBeVisible();
  await page.getByRole('button', { name: 'Be part of the evening' }).click();
  await page.getByLabel('Full name').fill('Guest');
  await page.getByLabel('Email address').fill('guest@example.com');
  await page.getByLabel('I have a code').check();
  await page.getByLabel('Member referral code').fill('SCFR-TEST');
  await page.getByRole('button', { name: 'Continue to payment draft' }).click();
  await expect(page.getByText('Preview Member · SCFR-TEST')).toBeVisible();
});

test('mobile layouts, menu and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({ path: 'artifacts/home-mobile.png', fullPage: true });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('link', { name: 'The ensemble', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.getByRole('button', { name: 'Be part of the evening' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.screenshot({ path: 'artifacts/booking-mobile.png' });
  await page.keyboard.press('Escape');
  await organizer(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({ path: 'artifacts/admin-mobile.png', fullPage: true });
});

test('automated accessibility on landing, dialog, sign-in and dashboard', async ({ page }) => {
  const audit = async () => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  };
  await page.goto('/');
  await audit();
  await page.getByRole('button', { name: 'Be part of the evening' }).click();
  await audit();
  await page.keyboard.press('Escape');
  await page.goto('/sign-in');
  await audit();
  await organizer(page);
  await audit();
});

test('editor drafts survive sibling saves, duplicate codes fail and saved settings reload', async ({
  page,
}) => {
  await organizer(page);
  await page.getByRole('button', { name: 'Concert settings', exact: true }).click();
  await page.getByLabel('Concert title', { exact: true }).fill('Preserved concert draft');
  await page.getByRole('button', { name: 'Member referrals', exact: true }).click();
  await page.getByRole('button', { name: 'Add member', exact: true }).click();
  await page.getByLabel('Member name', { exact: true }).nth(1).fill('New member');
  await page.getByLabel('Referral code', { exact: true }).nth(1).fill('SCFR-DEMO');
  await page.getByRole('button', { name: 'Save member referrals' }).click();
  await expect(page.getByText('Each member needs a unique code.').first()).toBeVisible();
  await page.getByLabel('Referral code', { exact: true }).nth(1).fill('SCFR-NEW');
  await page.getByRole('button', { name: 'Save member referrals' }).click();
  await page.getByRole('button', { name: 'Concert settings', exact: true }).click();
  await expect(page.getByLabel('Concert title', { exact: true })).toHaveValue(
    'Preserved concert draft',
  );
  await page.getByRole('button', { name: 'Save concert changes' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Concert settings', exact: true }).click();
  await expect(page.getByLabel('Concert title', { exact: true })).toHaveValue(
    'Preserved concert draft',
  );
  await page.getByLabel('Ticket price (PHP)').fill('0');
  await page.getByRole('button', { name: 'Save concert changes' }).click();
  await expect(page.getByLabel('Ticket price (PHP)')).toBeFocused();
  await page.getByRole('button', { name: 'Discard edits', exact: true }).click();
  await expect(page.getByLabel('Ticket price (PHP)')).toHaveValue('250');
});

test('narrow mobile sign-out and dialog keyboard containment', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Be part of the evening' }).click();
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(
      true,
    );
  }
  await page.keyboard.press('Escape');
  await organizer(page);
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page).toHaveURL(/sign-in/);
});

test('spotlight visibly reveals the photograph and respects reduced motion', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(5, 5);
  const hero = page.locator('.hero');
  const light = page.locator('.spotlight');
  await expect(light).toHaveCSS('opacity', '0');
  const before = await hero.screenshot({ path: 'artifacts/spotlight-before.png' });
  const bounds = (await hero.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width * 0.72, bounds.y + bounds.height * 0.55);
  await expect(light).toHaveCSS('opacity', '1');
  const after = await hero.screenshot({ path: 'artifacts/spotlight-after.png' });
  expect(before.equals(after)).toBe(false);
  await page.mouse.move(5, 5);
  await expect(light).toHaveCSS('opacity', '0');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.mouse.move(bounds.x + bounds.width * 0.72, bounds.y + bounds.height * 0.55);
  await expect(light).not.toBeVisible();
});
