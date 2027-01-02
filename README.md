# QArena: o playground dos QAs

Ambiente de treino para QAs praticarem testes manuais, testes exploratórios e bug report em uma loja fictícia com 33 bugs plantados de propósito.

Projeto educacional criado por [Andreline Lira](https://github.com/andreline), parte do ecossistema **QA do Zero**.

Ambiente fictício. Todos os dados, produtos e pedidos são simulados para fins de estudo. Nunca use dados reais aqui.

**Site publicado:** [qarenaqa.vercel.app](https://qarenaqa.vercel.app)

> [!NOTA]
> **Repositório de Treino e Evolução em QA:** Esta cópia do **QArena** é utilizada exclusivamente para estudo e prática de Engenharia de Qualidade — incluindo automação E2E com **Playwright**, evolução arquitetural com adição de **Backend** e **testes automatizados de API/BE**. O projeto original pertence a [Andreline Lira](https://github.com/andreline) (**QA do Zero**).

## O que é

O QArena simula uma loja fictícia com cadastro, login, carrinho, cupom, checkout, perfil e pedidos, para quem está aprendendo QA praticar em um ambiente seguro, sem depender de um sistema real. A pessoa cria a própria conta, navega pelo site e vai encontrando problemas plantados de propósito em cada tela, do jeito que aconteceria em um sistema de produção de verdade.

## Laboratórios

| Tela              | Bugs plantados |
| ----------------- | -------------- |
| Cadastro          | 6              |
| Login             | 6              |
| Loja              | 3              |
| Carrinho          | 3              |
| Cupom e Checkout  | 7              |
| Perfil do Usuário | 4              |
| Meus Pedidos      | 4              |
| **Total**         | **33**         |

O gabarito completo (com aviso de spoiler) fica na página **Central de Bugs**, dentro do próprio site.

## Funcionalidades

- Cadastro e login reais, com sessão persistente no navegador
- Rota protegida para a área logada
- Loja com busca, filtro por categoria e carrinho de compras
- Cupom de desconto e checkout com créditos QA
- Perfil editável e histórico de pedidos
- Página de Requisitos, com o comportamento esperado de cada tela
- Massa de dados pronta para copiar (usuários e cupons de teste)
- Missões QA, desafios guiados de investigação
- Central de Bugs, o gabarito completo

## Stack

| Camada    | Tecnologia                                   |
| --------- | -------------------------------------------- |
| Build     | Vite                                         |
| UI        | React 19                                     |
| Linguagem | TypeScript                                   |
| Estilo    | Tailwind CSS v4                              |
| Rotas     | React Router v7                              |
| Estado    | Zustand (com persistência em `localStorage`) |
| Deploy    | Vercel                                       |

Este projeto é 100% front-end na sua versão original (sem backend, banco de dados ou autenticação real, funcionando no navegador).

> [!IMPORTANTE]
> **Nota sobre o Backend neste repositório:** A versão original do QArena não possuía backend, mas, para fins de treinamento, prática de testes de integração/API e crescimento técnico, uma camada de **Backend** e **testes de BE** estão sendo adicionados a esta cópia do repositório.

## Rodando localmente

1. Instale as dependências e inicie o servidor local:

```bash
yarn install
yarn dev
```

2. Acesse a aplicação no navegador em: **[http://localhost:5173](http://localhost:5173)**

Para gerar a build de produção:

```bash
yarn build
```

## Automação de Testes (FE & BE)

Este repositório expande o QArena com uma suíte de automação focada em boas práticas de arquitetura de testes:

- **Front-End / E2E (Playwright + TypeScript):** Padrão _App Actions_ + fixtures customizadas (`app`), múltiplos perfis de sessão pré-autenticados via `storageState` (`setup:user`, `setup:orders`, `setup:lowCredit`) e execução paralela.
- **Back-End / API _(em implementação)_:** Camada de backend adicionada para prática de testes de contrato, regras de negócio, autenticação e integração FE ↔ BE.
- **Roadmap de Automação:** Acompanhe o progresso e os cenários cobertos em [`docs/qa_automation_roadmap.md`](./docs/qa_automation_roadmap.md).

### Executando os testes

Os testes executam localmente contra **[http://localhost:5173](http://localhost:5173)** (configurado como `baseURL` no `playwright.config.ts`). Ao rodar `yarn test` ou `yarn test:ui`, o Playwright sobe o servidor local automaticamente caso ele ainda não esteja ativo:

```bash
# Executar toda a suíte Playwright em modo headless (em http://localhost:5173)
yarn test

# Abrir a interface interativa do Playwright (UI Mode)
yarn test:ui

# Abrir o Playwright Codegen em http://localhost:5173 (requer `yarn dev` rodando em outro terminal)
yarn codegenQA
```

## Estrutura de pastas

```
├── docs/              # roadmap de automação e documentação de apoio
├── src/               # aplicação Front-End original (React + Vite + Zustand)
│   ├── components/    # componentes de interface e de layout
│   ├── data/          # dados estáticos (produtos, cupons, bugs, missões, laboratórios)
│   ├── pages/         # uma página por rota
│   ├── store/         # estado global (Zustand): sessão, carrinho, pedidos, missões
│   └── lib/           # funções utilitárias (máscaras, validações, classes CSS)
└── tests/             # suíte de testes automatizados (Playwright)
    ├── setup/         # projetos de autenticação prévia (storageState)
    ├── specs/         # cenários de teste E2E e funcionais por módulo
    └── support/       # fixtures customizadas, App Actions e massa de dados
```

## Convenção de testes

Todo elemento interativo do site tem um atributo `data-testid`, no padrão `{contexto}-{tipo}-{nome}` (por exemplo, `login-btn-entrar`), pensado para facilitar tanto o teste manual quanto a automação.

## Licença

Todos os direitos reservados. Este código é aberto para visualização e fins de estudo, mas não está licenciado para cópia, redistribuição ou reuso, integral ou parcial, sem autorização prévia de [Andreline Lira](https://github.com/andreline).
