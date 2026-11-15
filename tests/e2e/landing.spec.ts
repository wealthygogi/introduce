import { expect, test } from '@playwright/test';
import { NEW_IDS } from './fixtures';
test('landing routes into the sheet and coupling workspaces', async ({ page }) => {
  await page.goto('/introduce/');
  const sheets = page.locator('main a[href$="/sheets"]');
  const characters = page.locator('main a[href$="/characters"]');
  await expect(sheets).toBeVisible();
  await expect(characters).toBeVisible();
  await characters.click();
  await expect(page).toHaveURL(/\/characters$/);
  const coupling = page.locator('main .character-related-card[href$="/coupling"]');
  await expect(coupling).toBeVisible();
  await coupling.click();
  await expect(page).toHaveURL(/\/coupling$/);
  await expect(page.locator('main .coupling-hub-card')).toHaveCount(4);

  await page.goto('/introduce/');
  await sheets.click();
  await expect(page).toHaveURL(/\/sheets$/);
  const compact = page.locator('main a[href$="/compact"]');
  const wide = page.locator('main a[href$="/wide"]');
  await expect(compact).toBeVisible();
  await expect(wide).toBeVisible();
  await compact.click();
  await expect(page).toHaveURL(/\/compact$/);
  await expect(page.locator('main a[href*="/concept/"]')).toHaveCount(10);
  await page.goto('/introduce/sheets');
  await wide.click();
  await expect(page).toHaveURL(/\/wide$/);
  await expect(page.locator('main a[href*="/wide/"]')).toHaveCount(4);
});
test('landing exposes the current Compact designs by registry ID', async ({ page }) => {
  await page.goto('/introduce/compact');
  const cards = page.locator('main a[href*="/concept/"]');
  await expect(cards).toHaveCount(NEW_IDS.length);
  const hrefs = await cards.evaluateAll(elements => elements.map(element => element.getAttribute('href')));
  expect(new Set(hrefs)).toEqual(new Set(NEW_IDS.map(id => `/introduce/concept/${id}`)));
});

test('unregistered concept IDs return to the mode landing', async ({ page }) => {
  await page.goto('/introduce/concept/zzz');
  await expect(page).toHaveURL(/\/introduce\/$/);
});

for (const path of ['concept/a', 'concept/o', 'v1/concept/k']) {
  test(`retired v1 path /${path} returns home without importing its shared draft`, async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('introduce:form:v2', JSON.stringify({
        nickname: '현재 저장된 초안',
        profileImage: 'data:image/png;base64,existing-photo',
      }));
    });
    const retiredShare = Buffer.from(JSON.stringify({ n: '예전 공유 초안' })).toString('base64url');
    await page.goto(`/introduce/${path}?c=${retiredShare}`);
    await expect(page).toHaveURL(/\/introduce\/$/);
    const savedDraft = await page.evaluate(() => JSON.parse(localStorage.getItem('introduce:form:v2') ?? '{}'));
    expect(savedDraft.nickname).toBe('현재 저장된 초안');
    expect(savedDraft.profileImage).toBe('data:image/png;base64,existing-photo');
  });
}
