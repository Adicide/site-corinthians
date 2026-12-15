---
name: plano-projeto-corinthians
description: Plano para estruturação e preenchimento das páginas do site do Corinthians
metadata:
  type: project
---

# Plano de Desenvolvimento - Site do Corinthians

## Contexto
O objetivo é organizar e estruturar o projeto final da disciplina de Autoria Web. O site deve conter informações precisas e semânticas sobre o Sport Club Corinthians Paulista, seguindo as diretrizes de conteúdo fornecidas, com design responsivo, uso de tabelas e formulários, e seguindo boas práticas de desenvolvimento web.

## Estrutura das Páginas (4 páginas ou mais)
1.  **Index (Home):** Introdução ao clube, links para as demais seções.
2.  **História:** Detalhamento da fundação, jejuns, conquistas e momento atual (crise financeira).
3.  **Elenco:** Lista organizada por posições (GOL, ZAG, LD, LE, VOL, MC, MEI, ATA) com cards detalhando: País, Posição, Altura, Idade e Valor de Mercado.
4.  **Títulos e Ídolos (Sugestão: combinar ou separar):** 
    *   Página de Ídolos com a lista detalhada e descrições fornecidas.
    *   Página de Títulos (uso da tabela aqui).
5.  **Contato/Cadastro (Formulário):** Definir página de formulário (ex: "Fale com a Fiel" ou "Cadastro de Torcedor").

## Implementação Detalhada

### 1. Organização e Semântica
*   **Menu Horizontal:** Implementar navegação responsiva em todas as páginas.
*   **Imagens:** Manter a pasta `imgs/` organizada (logos, fotos de fundo, fotos de jogadores se houver).
*   **Tabela:** Utilizar na página de Títulos para organizar cronologicamente ou por categoria (Internacional, Nacional, Estadual).
*   **Formulário:** Criar em uma página de "Contato" ou "Cadastro".
*   **Código:** Aplicar HTML5 semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), CSS flexbox/grid para alinhamento.

### 2. Conteúdo (Dados fornecidos)
*   **História:** Utilizar os textos fornecidos ("FUNDAÇÃO" até "CRISE FINANCEIRA ATUAL").
*   **Elenco:** Organizar os dados dos jogadores fornecidos por posição em *cards* ou *tabela* dentro da página de Elenco.
*   **Ídolos:** Utilizar as descrições detalhadas fornecidas para cada ídolo na página correspondente.

### 3. Ponto Extra (Figma)
*   Desenvolver o frame do layout seguindo o design atual, para fins de documentação do ponto extra.

## Verificação
*   **Validar HTML/CSS:** Verificar a semântica e ausência de bugs visuais (como as linhas de separação indesejadas).
*   **Responsividade:** Testar com diferentes níveis de zoom.
*   **Consistência:** Garantir que o design do header/footer esteja idêntico em todas as 4+ páginas.
*   **Fidelidade:** Confirmar se todos os 35+ jogadores do elenco e 14 ídolos foram inseridos corretamente conforme os dados fornecidos.

---
**Próximos passos:**
1. Aprovação deste plano.
2. Criação da estrutura de tabelas e formulário.
3. Distribuição das tarefas aos agentes para preenchimento de cada página com os dados fornecidos.
