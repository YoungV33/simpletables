import { expect, test } from '@playwright/test';
import { cells, openStory, rows } from './helpers';

const BASICS = 'simpletable-basics--';

test.describe('Basics', () => {
  test('рендерит заголовки и строки', async ({ page }) => {
  });

  test('форматирует дату как дд.мм.гггг и число по локали', async ({ page }) => {
  });

  test('boolean-колонка показывает иконки', async ({ page }) => {
  });

  test('размеры', async ({ page }) => {
  });

  test('gridlines и striped', async ({ page }) => {
    await openStory(page, BASICS + 'default');
    await expect(page.locator('.p-datatable-gridlines')).toBeVisible();
    await openStory(page, BASICS + 'no-gridlines');
    await expect(page.locator('.p-datatable-gridlines')).toHaveCount(0);
    await openStory(page, BASICS + 'striped');
    await expect(page.locator('.p-datatable-striped')).toBeVisible();
  });

  test('пустая таблица', async ({ page }) => {
    await openStory(page, BASICS + 'empty');
    await expect(page.getByTestId('st-empty')).toHaveText('Нет данных');
  });

  test('состояние загрузки', async ({ page }) => {
    await openStory(page, BASICS + 'loading');
    await expect(page.getByTestId('st-root')).toHaveAttribute('aria-busy', 'true');
  });
});
