import { test, expect } from '@playwright/test';
import { botaoComecar, botaoEditarLinha, botaoExcluirLinha, botaoSalvar, campoModal, linhasTabela, modal } from './locators';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await botaoComecar(page).click();
});

test.describe('Edição de modelo', () => {
  test('CT08 - Atualiza a linha da tabela ao editar um modelo existente', async ({ page }) => {
    const linhas = linhasTabela(page);

    await botaoEditarLinha(linhas.first()).click();
    await campoModal(page, 'Modelo').fill('MODELO EDITADO PELO TESTE');
    await botaoSalvar(page).click();

    await expect(modal(page)).not.toBeVisible();
    await expect(linhas.first()).toContainText('MODELO EDITADO PELO TESTE');
  });
});

test.describe('Exclusão de modelo', () => {
  // BUG 14 - excluir um modelo não pede nenhuma confirmação, a linha é removida na hora
  test('CT09 - Exclui o modelo imediatamente, sem pedir confirmação', async ({ page }) => {
    const linhas = linhasTabela(page);
    const totalAntes = await linhas.count();
    const molicarRemovido = await linhas.first().locator('td:nth-child(11)').textContent();

    await botaoExcluirLinha(linhas.first()).click();

    await expect(linhas).toHaveCount(totalAntes - 1);
    const molicaresRestantes = await linhas.locator('td:nth-child(11)').allTextContents();
    expect(molicaresRestantes).not.toContain(molicarRemovido);
  });
});
