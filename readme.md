# testeQafandi

Testes automatizados (Playwright + TS) da tela do desafio de QA da Fandi
(https://provaqa.fandi.com.br/).

## Como rodar

npm install
npx playwright install chromium
npm test

Pra ver o navegador abrindo: npm run test:headed
Pra ver o relatório da última rodada: npm run report

## O que tem aqui

- tests/ — os casos de teste (CT01 a CT09)
- tests/locators.ts — os seletores usados nos testes

A tela não tem backend de verdade, os dados voltam do zero a cada vez
que a página carrega. Por isso os testes não precisam preparar nada
antes de rodar. Além disso não existe endpoint de teste, tudo foi realizado a nivel de front(interações visuais)