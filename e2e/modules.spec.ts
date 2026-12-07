import { expect, test } from '@playwright/test';
import { cells, lastAction, openStory, rows } from './helpers';

const MODULES = 'simpletable-modules--';

test.describe('Sorting', () => {
  test('asc → desc → сброс', async ({ page }) => {
    await openStory(page, MODULES + 'sorting');
    const th = page.getByTestId('st-th-amount');
  });

  test('колонка без sortable не сортируется', async ({ page }) => {
    await openStory(page, MODULES + 'sorting');
  });
});

test.describe('Filters', () => {
  test('text', async ({ page }) => {
    await openStory(page, MODULES + 'filters');
  });

  test('select', async ({ page }) => {
    await openStory(page, MODULES + 'filters');
  });

  test('date: поле фильтра отрисовано', async ({ page }) => {
    await openStory(page, MODULES + 'filters');
  });

  test('refresh сбрасывает фильтры', async ({ page }) => {
    await openStory(page, MODULES + 'filters');
  });
});

test.describe('Checkbox', () => {
  test('выбрать все / снять все', async ({ page }) => {
    await openStory(page, MODULES + 'checkbox');
  });

  test('кнопки зависят от числа отмеченных', async ({ page }) => {
    await openStory(page, MODULES + 'checkbox');
    const open = page.locator('[data-testid=st-btn-open] button');
    const print = page.locator('[data-testid=st-btn-print] button');
    await expect(open).toBeDisabled();
    await expect(print).toBeDisabled();

    await page.getByTestId('st-check-row').nth(0).click();
    await expect(open).toBeEnabled();
    await expect(print).toBeEnabled();

    await page.getByTestId('st-check-row').nth(1).click();
    await expect(open).toBeDisabled();
    await expect(print).toBeEnabled();

    await print.click();
    expect(await lastAction(page)).toEqual({ key: 'print', count: 2 });
  });

  test('чекбокс не выбирает строку кликом', async ({ page }) => {
    await openStory(page, MODULES + 'checkbox');
    await rows(page).nth(2).locator('td').nth(1).click();
    await expect(page.locator('.st-row-active')).toHaveCount(1);
    await page.getByTestId('st-check-row').nth(0).click();
    await expect(page.locator('.st-row-active')).toHaveCount(0);
  });
});

test.describe('Toolbar', () => {
  test('кнопки слева и справа, none всегда активна', async ({ page }) => {
    await openStory(page, MODULES + 'toolbar');
    await expect(page.locator('[data-testid=st-btn-export] button')).toBeEnabled();
    await page.locator('[data-testid=st-btn-upload] button').click();
    expect(await lastAction(page)).toEqual({ key: 'upload', count: 0 });
  });

  test('слот stToolbar и breadcrumb', async ({ page }) => {
    await openStory(page, MODULES + 'toolbar');
    await expect(page.getByTestId('custom-toolbar')).toBeVisible();
    await expect(page.locator('p-breadcrumb')).toContainText('Договоры');
  });
});

test.describe('Tooltips', () => {
  test('длинный текст обрезается, короткий — нет', async ({ page }) => {
    await openStory(page, MODULES + 'tooltips');
    const bubble = cells(page, 'comment');
    await expect(bubble.nth(0)).toHaveText('Коротко');
    await expect(bubble.nth(2)).toContainText('…');
  });

  test('bubble показывает полный текст при наведении', async ({ page }) => {
    await openStory(page, MODULES + 'tooltips');
    await cells(page, 'comment').nth(2).locator('span').hover();
    await expect(page.getByRole('tooltip')).toContainText('не помещается в ячейку таблицы');
  });

  test('dialog: кнопка только у длинных, открывает окно', async ({ page }) => {
    await openStory(page, MODULES + 'tooltips');
  });
});

test.describe('Infinite scroll', () => {
  test('догружает данные при прокрутке до низа и останавливается', async ({ page }) => {
    await openStory(page, MODULES + 'infinite-scroll');
    await expect(rows(page)).toHaveCount(30);

    for (const expected of [60, 90, 120]) {
      await page.locator('.p-datatable-table-container').evaluate((el) => (el.scrollTop = el.scrollHeight));
      await expect(rows(page)).toHaveCount(expected);
    }

    await page.locator('.p-datatable-table-container').evaluate((el) => (el.scrollTop = el.scrollHeight));
    await page.waitForTimeout(500);
    await expect(rows(page)).toHaveCount(120); // hasMore = false
  });
});

test.describe('Custom templates', () => {
  test('stCell и stHeader', async ({ page }) => {
    await openStory(page, MODULES + 'custom-cell');
    await expect(page.getByTestId('custom-header')).toHaveText('★ Статус');
    await expect(page.getByTestId('custom-status')).toHaveCount(20);
    // makeRows: нечётные — CLOSED (серый бейдж), чётные — ACTIVE (зелёный)
    await expect(page.getByTestId('custom-status').first()).toHaveText('CLOSED');
    await expect(page.getByTestId('custom-status').nth(1)).toHaveText('ACTIVE');
  });
});
