import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8');
const pages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
if (!pages.length) throw new Error('No public pages found in the sitemap');

test.beforeEach(async ({ context, baseURL }) => {
  // Keep the browser offline outside the test server and prevent writes to its API proxy.
  await context.route('**/*', route => {
    const request = route.request();
    if (new URL(request.url()).origin !== baseURL || request.method() !== 'GET') {
      return route.abort();
    }
    return route.continue();
  });
});

for (const url of pages) {
  test(`${url.pathname} renders without horizontal scrolling`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(url.pathname);
    expect(response.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url.href);
    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return root.scrollWidth - root.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

test('navigation opens Contact and the project brief closes with Escape', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Main navigation' });
  await nav.getByRole('link', { name: /^Contact/ }).click();
  await expect(page).toHaveURL('/contact');
  await page.getByRole('button', { name: /Prepare My Brief/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Your Project Brief' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('brief validates the phone and retries a failed save with the original ID', async ({ page }) => {
  const submissions = [];
  await page.route('**/api/leads', async route => {
    const lead = route.request().postDataJSON();
    submissions.push(lead);
    if (submissions.length === 1) return route.fulfill({ status: 503, json: { ok: false } });
    return route.fulfill({ json: { ok: true, persisted: true, leadId: lead.leadId } });
  });
  await page.goto('/contact');
  await page.getByRole('button', { name: /Prepare My Brief/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Your Project Brief' });
  const button = name => dialog.getByRole('button', { name });
  await button(/A Website That Needs Work/).click();
  await button(/Continue to Step 2/).click();
  await button(/Prefer Not to Share/).click();
  await button(/Contact Details/).click();
  await dialog.getByLabel(/Your Full Name/).fill('Test Visitor');
  await dialog.getByLabel(/Business \/ Brand Name/).fill('Example Company');
  const phone = dialog.getByLabel(/WhatsApp Number/);
  await phone.fill('123');
  await expect(button(/Review My Brief/)).toBeDisabled();
  await phone.fill('2025550100');
  await button(/Review My Brief/).click();
  expect(submissions).toHaveLength(0);
  await button(/Send My Request/).click();
  await expect(dialog.getByRole('alert')).toContainText('could not save');
  await button(/Send My Request/).click();
  await expect(dialog.getByRole('heading', { name: /Request Has Been Received/ })).toBeVisible();
  expect(submissions).toHaveLength(2);
  expect(submissions[0]).toMatchObject({
    leadId: expect.stringMatching(/.+/), sourcePage: '/contact', challenge: 'website', stage: 'private',
  });
  expect(submissions[1]).toEqual(submissions[0]);
});
