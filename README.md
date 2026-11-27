# TaskFlow

Aplicação responsiva para organizar tarefas, acompanhar prioridades e visualizar o progresso do dia.

[English version](README.en.md) · [Repositório no GitHub](https://github.com/jdiel92/TaskFlow) · [Aplicação publicada](https://task-flow-xi-ecru.vercel.app)

## Funcionalidades

- Cadastro, edição e exclusão de tarefas.
- Alteração de status e prioridades.
- Pesquisa por título ou ID, sem diferenciar maiúsculas/minúsculas ou acentos.
- Filtros combináveis e ordenação por criação, prioridade ou título.
- Indicadores de tarefas atualizados a partir da lista.
- Persistência local com recuperação após recarregar a página.
- Avisos para dados corrompidos ou indisponibilidade do LocalStorage.

## Tecnologias

- React 19.3.1 e JavaScript.
- Vite 8.4.0.
- CSS responsivo.
- LocalStorage para persistência no navegador.
- Node.js Test Runner para testes automatizados, sem dependências adicionais.

## Requisitos

- Node.js 20.19+ ou 22.12+.
- npm.

## Executar localmente

```bash
npm install
npm run dev
```

O Vite informará o endereço local da aplicação.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm test` | Executa os testes automatizados. |
| `npm run build` | Gera a aplicação de produção em `dist`. |
| `npm run preview` | Pré-visualiza a versão de produção. |

## Estrutura

```text
src/
  components/   Componentes da interface
  data/         Tarefas iniciais
  hooks/        Estado das tarefas e filtros
  storage/      Leitura e gravação no LocalStorage
  utils/        Funções de domínio testáveis
  App.jsx       Composição da aplicação
  main.jsx      Inicialização do React
  styles.css    Estilos responsivos
tests/          Testes de utilitários e persistência
```

## Persistência e privacidade

As tarefas são mantidas no LocalStorage do navegador e não são enviadas a um servidor. O armazenamento é específico para o navegador e a origem da aplicação. Se os dados estiverem inválidos, o TaskFlow preserva o conteúdo armazenado, mostra um aviso e utiliza as tarefas iniciais somente durante a sessão atual.

## Publicação na Vercel

O projeto pode ser importado da integração GitHub da Vercel usando as configurações padrão do Vite:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Não são necessárias variáveis de ambiente.
