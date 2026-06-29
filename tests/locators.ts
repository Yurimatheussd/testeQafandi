import { Locator, Page } from '@playwright/test';

export const botaoComecar = (page: Page) => page.getByText('Começar');

export const linhasTabela = (page: Page) => page.locator('#tableModelos tbody tr');
export const botaoEditarLinha = (linha: Locator) => linha.locator('.action.primary');
export const botaoExcluirLinha = (linha: Locator) => linha.locator('.action.danger');

export const campoFiltro = (page: Page, rotulo: string) =>
  page.locator('.filter .form-group', { hasText: rotulo }).locator('input, select');

export const botaoNovoModelo = (page: Page) => page.locator('#botaoNovoVeiculo');
export const selectFabricante = (page: Page) => page.locator('#novoFabricante');
export const selectFamilia = (page: Page) => page.locator('#novaFamilia');
export const campoModal = (page: Page, rotulo: string) =>
  page.locator('.modal-body .form-group', { hasText: rotulo }).locator('input, select');

export const modal = (page: Page) => page.locator('.modal-dialog');
export const mensagensValidacao = (page: Page) => page.locator('.validationMessage');
export const botaoSalvar = (page: Page) => page.locator('#btnSalvar');
export const botaoCancelar = (page: Page) => page.locator('#btnCancelar');
