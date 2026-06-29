import { test, expect } from '@playwright/test';
import * as locators from './locators';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await locators.botaoComecar(page).click();
  await locators.botaoNovoModelo(page).click();
});

test.describe('Cadastro de modelo', () => {
  test('CT03 - Cadastra um modelo novo com todos os campos preenchidos', async ({ page }) => {
    const linhas = locators.linhasTabela(page);
    const totalAntes = await linhas.count();

    await locators.selectFabricante(page).selectOption({ label: 'CHEVROLET' });
    await locators.selectFamilia(page).selectOption({ index: 1 });
    await locators.campoModal(page, 'Molicar').fill('00099999-1');
    await locators.campoModal(page, 'Modelo').fill('TESTE QA AUTOMATIZADO');
    await locators.campoModal(page, 'Combustível').selectOption({ label: 'Gasolina' });
    await locators.campoModal(page, 'Portas').pressSequentially('4');
    await locators.campoModal(page, 'Ano início').pressSequentially('2022');
    await locators.campoModal(page, 'Ano fim').fill('2023');
    await locators.campoModal(page, 'Cilindradas').fill('2000');
    await locators.campoModal(page, 'Cavalos').fill('150');

    await locators.botaoSalvar(page).click();

    await expect(locators.modal(page)).not.toBeVisible();
    await expect(linhas).toHaveCount(totalAntes + 1);
    await expect(linhas.last()).toContainText('TESTE QA AUTOMATIZADO');
  });

  test('CT04 - Não salva o cadastro com os campos obrigatórios em branco', async ({ page }) => {
    await locators.botaoSalvar(page).click();

    await expect(locators.modal(page)).toBeVisible();
    await expect(locators.mensagensValidacao(page).first()).toContainText('Campo Obrigatório');
  });

  test('CT05 - Cancela o cadastro sem adicionar nenhuma linha na tabela', async ({ page }) => {
    const linhas = locators.linhasTabela(page);
    const totalAntes = await linhas.count();

    await locators.campoModal(page, 'Modelo').fill('NAO DEVERIA SER SALVO');
    await locators.botaoCancelar(page).click();

    await expect(linhas).toHaveCount(totalAntes);
  });

  // BUG 11 - o campo Portas aceita 0 sem nenhuma validação
  test('CT06 - Aceita 0 portas no cadastro sem exibir validação', async ({ page }) => {
    await locators.selectFabricante(page).selectOption({ label: 'CHEVROLET' });
    await locators.selectFamilia(page).selectOption({ index: 1 });
    await locators.campoModal(page, 'Molicar').fill('00099999-2');
    await locators.campoModal(page, 'Modelo').fill('TESTE 0 PORTAS');
    await locators.campoModal(page, 'Combustível').selectOption({ label: 'Gasolina' });
    await locators.campoModal(page, 'Portas').pressSequentially('0');
    await locators.campoModal(page, 'Ano início').pressSequentially('2022');
    await locators.campoModal(page, 'Ano fim').fill('2023');
    await locators.campoModal(page, 'Cilindradas').fill('1000');
    await locators.campoModal(page, 'Cavalos').fill('100');

    await locators.botaoSalvar(page).click();

    await expect(locators.modal(page)).not.toBeVisible();
    await expect(locators.linhasTabela(page).last()).toContainText('TESTE 0 PORTAS');
  });

  // BUG 12 - não existe limite de caracteres no campo Modelo
  test('CT07 - Aceita um texto sem limite de caracteres no campo Modelo', async ({ page }) => {
    const textoGigante = 'A'.repeat(150);

    await locators.selectFabricante(page).selectOption({ label: 'CHEVROLET' });
    await locators.selectFamilia(page).selectOption({ index: 1 });
    await locators.campoModal(page, 'Molicar').fill('00099999-3');
    await locators.campoModal(page, 'Modelo').fill(textoGigante);
    await locators.campoModal(page, 'Combustível').selectOption({ label: 'Gasolina' });
    await locators.campoModal(page, 'Portas').pressSequentially('4');
    await locators.campoModal(page, 'Ano início').pressSequentially('2022');
    await locators.campoModal(page, 'Ano fim').fill('2023');
    await locators.campoModal(page, 'Cilindradas').fill('1000');
    await locators.campoModal(page, 'Cavalos').fill('100');

    await locators.botaoSalvar(page).click();

    await expect(locators.modal(page)).not.toBeVisible();
    await expect(locators.linhasTabela(page).last()).toContainText(textoGigante);
  });
});
