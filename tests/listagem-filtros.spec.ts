import { test, expect } from '@playwright/test';
import * as locators from './locators';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await  locators.botaoComecar(page).click();
});

test.describe('Filtros', () => {
  test('CT01 - Filtra a listagem pelo campo Tipo', async ({ page }) => {
    const linhas = locators.linhasTabela(page);

    await locators.campoFiltro(page, 'Tipo').selectOption({ label: 'MOTOCICLETA' });

    const tipos = await linhas.locator('td:nth-child(1)').allTextContents();
    for (const tipo of tipos) {
      expect(tipo.trim()).toBe('MOTOCICLETA');
    }
  });

  // BUG 04 - o campo "Modelo" do filtro não tem nenhum efeito sobre a tabela
  test('CT02 - Não filtra a listagem pelo campo Modelo', async ({ page }) => {
    const linhas = locators.linhasTabela(page);
    const totalAntes = await linhas.count();

    await locators.campoFiltro(page, 'Modelo').fill('asdkjaslkdjaslkdj');

    await expect(linhas).toHaveCount(totalAntes);
  });
});
