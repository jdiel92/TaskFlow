# TaskFlow

Aplicação web para organizar tarefas e acompanhar a produtividade, criada com React, JavaScript e Vite.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Começar

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento.
- `npm run build` — gera a versão de produção em `dist`.
- `npm run preview` — pré-visualiza localmente a versão de produção.

## Estrutura

```text
src/
  App.jsx       # Estado e operações da lista de tarefas
  components/
    BrandIcon.jsx
    Footer.jsx
    Header.jsx
    TaskFilters.jsx
    TaskIndicators.jsx
    TaskCard.jsx
    TaskForm.jsx
  storage/
    taskStorage.js
  main.jsx      # Inicialização do React
  styles.css    # Estilos globais e responsivos
index.html      # Documento HTML de entrada
vite.config.js  # Configuração do Vite
```

## Funcionalidades

- Cadastrar tarefas com título, descrição e prioridade.
- Editar tarefas, alterar o status, concluir ou reabrir.
- Excluir tarefas após confirmação.
- Atualizar a lista e o contador em tempo real.
- Pesquisar por título ou ID, combinar filtros e ordenar resultados.
- Acompanhar indicadores de tarefas por status.
- Persistir tarefas no LocalStorage e restaurá-las ao reabrir a aplicação.

Quando os dados do LocalStorage estiverem corrompidos, o app preserva o conteúdo existente, mostra um aviso e usa os dados iniciais somente na sessão atual.
