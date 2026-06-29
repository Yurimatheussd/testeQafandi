CASOS DE TESTE — Fandi QA
Formato: Gherkin (Given / When / Then)
 
 
CT01 — Filtra a listagem pelo campo Tipo
-----------------------------------------
Feature: Filtros da listagem
 
  Scenario: Filtrar modelos pelo campo Tipo
    Given que estou na tela de listagem de modelos
    When seleciono a opção "MOTOCICLETA" no filtro "Tipo"
    Then todos os registros exibidos na tabela devem ter o tipo "MOTOCICLETA"
 
 
CT02 — Filtro por Modelo não altera a listagem (BUG #04)
-----------------------------------------------------
  Scenario: Filtrar modelos pelo campo Modelo
    Given que estou na tela de listagem de modelos
    And a tabela possui registros carregados
    When preencho o campo de filtro "Modelo" com um texto inexistente
    Then a quantidade de linhas na tabela deve permanecer a mesma
    And nenhum filtro deve ser aplicado
 
 
CT03 — Cadastra um modelo com todos os campos preenchidos
-----------------------------------------
Feature: Cadastro de modelo
 
  Scenario: Cadastrar um novo modelo com sucesso
    Given que estou na tela de listagem de modelos
    And clico em "Novo Modelo"
    When preencho todos os campos obrigatórios com dados válidos
    And clico em "Salvar"
    Then o modal deve ser fechado
    And a tabela deve exibir uma linha a mais do que antes
    And o último registro da tabela deve conter o modelo cadastrado
 
 
CT04 — Não salva o cadastro com campos obrigatórios em branco
----------------------------------------
  Scenario: Tentar salvar um modelo sem preencher os campos obrigatórios
    Given que estou no modal de cadastro de novo modelo
    When clico em "Salvar" sem preencher nenhum campo
    Then o modal deve permanecer aberto
    And deve ser exibida uma mensagem de validação contendo "Campo Obrigatório"
 
 
CT05 — Cancela o cadastro sem adicionar linha na tabela
--------------------------------------------------
  Scenario: Cancelar o cadastro de um novo modelo
    Given que estou no modal de cadastro de novo modelo
    And preencho o campo "Modelo" com algum valor
    When clico em "Cancelar"
    Then a quantidade de linhas na tabela deve permanecer a mesma de antes
 
 
CT06 — Aceita 0 portas no cadastro sem exibir validação (BUG #11)
--------------------------------------------------------------
  Scenario: Cadastrar um modelo com 0 portas
    Given que estou no modal de cadastro de novo modelo
    When preencho todos os campos e defino "Portas" como 0
    And clico em "Salvar"
    Then o modal deve ser fechado
    And o registro com 0 portas deve aparecer na tabela
 
 
CT07 — Aceita texto sem limite de caracteres no campo Modelo (BUG #12)
----------------------------------------------------
  Scenario: Cadastrar um modelo com texto gigante no campo Modelo
    Given que estou no modal de cadastro de novo modelo
    When preencho o campo "Modelo" com uma string de 150 caracteres ou mais
    And preencho os demais campos com dados válidos
    And clico em "Salvar"
    Then o modal deve ser fechado
    And o registro com o texto gigante deve aparecer na tabela
 
 
CT08 — Atualiza a linha da tabela ao editar um modelo existente
-----------------------------------------------------------
Feature: Edição de modelo
 
  Scenario: Editar um modelo existente com sucesso
    Given que estou na tela de listagem de modelos
    And existe ao menos um registro na tabela
    When clico no botão de editar da primeira linha
    And altero o campo "Modelo" para "MODELO EDITADO PELO TESTE"
    And clico em "Salvar"
    Then o modal deve ser fechado
    And a primeira linha da tabela deve exibir "MODELO EDITADO PELO TESTE"
 
 
CT09 — Exclui o modelo imediatamente sem pedir confirmação (BUG #14)
---------------------------------------------------------
Feature: Exclusão de modelo
 
  Scenario: Excluir um modelo sem confirmação
    Given que estou na tela de listagem de modelos
    And existe ao menos um registro na tabela
    When clico no botão de excluir da primeira linha
    Then o registro deve ser removido imediatamente da tabela
    And nenhum modal de confirmação deve ser exibido