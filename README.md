# ToDo List (LumeLerumi)

Aplicação de organização de tarefas desenvolvida com React e Vite. Usuários podem criar uma conta local, gerenciar tarefas com prioridade e prazo, acompanhar um resumo no painel e visualizar métricas de produtividade.

> **Limitação do projeto:** esta versão é didática. Usuários e tarefas são simulados e persistidos no `localStorage` do navegador; não há API, servidor ou envio real de e-mail. Não use dados pessoais nem estas credenciais em produção.

## Requisitos e execução

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run dev
```

O Vite informa no terminal o endereço local para abrir a aplicação. Os demais comandos disponíveis são:

| Comando | Finalidade |
| --- | --- |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Executa uma prévia local da versão compilada. |
| `npm run lint` | Analisa os arquivos do projeto com ESLint. |

Não há script de testes automatizados configurado no `package.json`.

## Conta de demonstração

O serviço local inicia com um usuário de exemplo:

| Campo | Valor |
| --- | --- |
| E-mail | `demo@todolist.com` |
| Senha | `demo123` |

Os dados iniciais são gravados no navegador na primeira leitura das coleções. Limpar os dados do site remove a sessão, a conta e as tarefas armazenadas localmente.

## Páginas e rotas

As rotas são definidas em `src/routes/routeConfig.jsx`. As páginas públicas usam `PublicLayout`; as páginas privadas são envolvidas por `RequireAuth` e `AuthenticatedLayout`. Uma pessoa sem sessão que tenta abrir uma rota privada é redirecionada para `/login`.

| Rota | Acesso | Página | Responsabilidade |
| --- | --- | --- | --- |
| `/` | Público | `LandingPage` | Apresenta o produto, suas funcionalidades e benefícios, com chamadas para cadastro. |
| `/about` | Público | `About` | Explica o propósito didático do projeto e os conceitos de React utilizados. |
| `/login` | Público | `LoginPage` | Permite entrar com e-mail e senha locais. |
| `/register` | Público | `RegisterPage` | Cria uma conta local, valida os campos e solicita aceite dos termos. |
| `/reset-password` | Público | `RecuperarSenhaPage` | Valida um e-mail e mostra uma confirmação simulada; não envia mensagem. |
| `/dashboard` | Autenticado | `DashboardPage` | Resume tarefas totais, pendentes, concluídas e atrasadas, e destaca até cinco tarefas pendentes próximas. |
| `/tasks` | Autenticado | `TasksPage` | Cria, pesquisa, filtra, ordena, edita, conclui, reabre e exclui tarefas. |
| `/analytics` | Autenticado | `AnalyticsPage` | Mostra taxa de conclusão, total concluído nos últimos sete dias e um gráfico diário. |
| Qualquer outra rota | Público | `NotFoundPage` | Informa que a página não foi encontrada e oferece retorno ao início. |

Erros de carregamento de rota são apresentados por `RouteErrorBoundary`. Estados de carregamento e falha ao buscar dados dentro das páginas são tratados por `PageStateBoundary`.

## Componentes

Os componentes ficam em `src/components/`. Os nomes abaixo correspondem aos arquivos e exports atuais.

### Estrutura e navegação

| Componente | Responsabilidade |
| --- | --- |
| `PublicLayout` | Estrutura as páginas públicas com cabeçalho, conteúdo da rota e link para pular direto ao conteúdo principal. |
| `AuthenticatedLayout` | Organiza a área autenticada com a barra lateral e o conteúdo da rota. |
| `Header` | Cabeçalho público com marca e navegação para início, sobre e login. |
| `Sidebar` (`SideBar.jsx`) | Navegação da área autenticada para painel, tarefas e analytics; também encerra a sessão. |
| `NotFoundPage` | Tela 404 com link para voltar ao início. Embora seja uma página, está implementada em `components/`. |
| `RouteErrorBoundary` (`RouteErrorboundary.jsx`) | Interface alternativa para erros de rota, com link para a página inicial. |

### Componentes de interface reutilizáveis

| Componente | Responsabilidade |
| --- | --- |
| `Button` | Botão padronizado com variantes, tamanhos e suporte às propriedades nativas de `<button>`. |
| `Card` | Contêiner visual reutilizado para agrupar conteúdo. |
| `Badge` | Etiqueta visual com diferentes tons semânticos. |
| `PriorityBadge` | Converte prioridades baixa, média, alta e urgente em etiquetas localizadas. |
| `Input` | Campo de texto com label opcional, referência, estado inválido e mensagem de erro. |
| `Select` | Campo de seleção com label opcional e apresentação de erro. |
| `Modal` | Diálogo renderizado em portal; fecha por Escape, botão ou clique no fundo e devolve o foco ao elemento anterior. |
| `EmptyState` | Apresenta ícone, título, descrição e, opcionalmente, uma ação quando não há conteúdo. |
| `PageStateBoundary` | Alterna entre carregamento, erro, vazio configurado e conteúdo da página. |
| `StatCard` | Exibe um ícone, um valor e um rótulo de métrica. |

### Tarefas

| Componente | Responsabilidade |
| --- | --- |
| `TaskForm` | Cria ou edita tarefa com título obrigatório, prioridade e prazo opcional; usa React Hook Form e Zod para validar. |
| `TaskFilters` | Reúne busca por título, filtros de status e prioridade e opções de ordenação. A busca textual só é aplicada a partir de três caracteres. |
| `TaskList` | Exibe a lista de tarefas ou um estado vazio diferente para lista sem itens e busca sem resultados. |
| `TaskCard` | Mostra uma tarefa, permite marcar como concluída ou reabri-la e oferece edição e exclusão com confirmação. Também sinaliza prazo vencido. |

### Página inicial e formulários

| Componente | Responsabilidade |
| --- | --- |
| `LandingHero` | Seção principal da página inicial, com chamada para cadastro e link para as funcionalidades. |
| `LandingFeatures` | Apresenta os principais recursos da aplicação. |
| `LandingBenefits` | Lista benefícios de organizar tarefas, prioridades e prazos. |
| `LandingCTA` | Chamada final para iniciar o cadastro. |
| `LandingFooter` | Rodapé público com links de navegação e crédito do projeto. |
| `LoginForm` | Valida credenciais, apresenta erros e redireciona para o painel após autenticação. |
| `RegisterForm` (`registerForm.jsx`) | Valida os dados do cadastro, registra o aceite dos termos e abre o modal correspondente. |
| `RecuperarSenhaForm` | Valida o e-mail e mostra a confirmação simulada de recuperação. |
| `TermosDeUsoModal` | Apresenta os termos da aplicação dentro do componente `Modal`. |

## Fluxo de dados

- `AuthProvider` envolve a aplicação e fornece sessão, login, cadastro e logout pelo hook `useAuth`.
- `RequireAuth` consulta o contexto de autenticação antes de renderizar as rotas privadas.
- `useTasks` busca as tarefas do usuário e aplica busca, filtros e ordenação. `useCreateTask`, `useUpdateTask` e `useDeleteTask` encapsulam as operações de gravação.
- `taskService` e `userService` simulam operações assíncronas com pequenos atrasos. `mockStorage` lê e grava coleções JSON no `localStorage`.
- `authStorage` mantém o identificador da sessão. A chave das coleções simuladas segue o formato `todolist:mock:<coleção>`; a chave da sessão é `LumeLerumi:sessao`.
- `useAsync` gerencia dados, carregamento e erros de uma operação assíncrona. `src/utils/tasks.js` contém a formatação de datas e a regra para identificar tarefas atrasadas.

O formulário de recuperação apenas muda o estado da própria tela para exibir uma confirmação. A aplicação não envia e-mail. Como a persistência é local e a demonstração não oferece autenticação segura, ela não deve ser tratada como serviço de produção.

## Organização do projeto

```text
src/
  components/   Componentes de interface, formulários e seções da landing page
  context/      Contexto de autenticação e persistência da sessão
  hooks/        Lógica reutilizável para tarefas e operações assíncronas
  pages/        Páginas associadas às rotas
  routes/       Configuração do React Router e proteção de acesso
  services/     Serviços locais simulados e armazenamento no navegador
  styles/       Estilos globais, módulos CSS e tokens visuais
  utils/        Funções auxiliares de tarefas e datas
```

## Tecnologias

- React 19 e Vite para a interface e o ambiente de desenvolvimento.
- React Router para navegação e rotas protegidas.
- React Hook Form e Zod para formulários e validação.
- Lucide React para ícones.
- CSS Modules e estilos globais para apresentação visual.

## Identidade visual

Os tokens visuais são importados globalmente por `src/styles/index.css` e definidos em `src/styles/tokens/`. Os valores abaixo foram conferidos nos arquivos de tokens atuais.

### Paleta de cores

#### Cores da marca e estados

| Papel | Token | Valor | Uso |
| --- | --- | --- | --- |
| Principal               | `--primary`           | `#2F6F73` | Ações principais, foco e destaques da marca.  |
| Principal pressionada   | `--primary-pressed`   | `#24565A` | Hover e estado pressionado da ação principal. |
| Secundária              | `--secondary`         | `#E4A853` | Ações e elementos de apoio.                   |
| Secundária pressionada  | `--secondary-pressed` | `#C78332` | Estado pressionado da cor secundária.         |
| Destaque                | `--accent`            | `#D96C4A` | Badges e informações importantes.             |
| Sucesso                 | `--success`           | `#4F8A68` | Confirmações e estados positivos.             |
| Atenção                 | `--warning`           | `#D99A3D` | Avisos e situações que exigem atenção.        |
| Erro ou ação destrutiva | `--danger`            | `#B84C4C` | Erros e ações que exigem cuidado.             |

#### Cores neutras

| Papel | Token | Valor | Uso |
| --- | --- | --- | --- |
| Fundo base | `--background` | `#F5F1E8` | Fundo mais distante da interface. |
| Superfície | `--surface` | `#FFFDF8` | Cards, painéis e campos de formulário. |
| Superfície elevada | `--surface-raised` | `#E5F0EF` | Modais e menus suspensos. |
| Texto principal | `--on-surface` | `#20343A` | Texto sobre superfícies neutras. |
| Texto secundário | `--on-surface-muted` | `#63767A` | Descrições e informações auxiliares. |
| Contorno | `--outline` | `#C7D2D0` | Bordas e divisores. |

O texto sobre as cores de marca também possui tokens próprios: `--on-primary` e `--on-accent` usam `#FFFFFF`; `--on-secondary` e `--on-warning` usam `#20343A`; `--on-success` e `--on-danger` usam `#FFFFFF`.

### Tokens de cor

Os estilos usam nomes semânticos para que componentes possam apontar para uma função visual em vez de repetir valores hexadecimais. Os principais grupos definidos em `colors.css` são:

| Grupo | Tokens e finalidade |
| --- | --- |
| Marca e contraste | `--primary`, `--primary-pressed`, `--on-primary`, `--secondary`, `--secondary-pressed`, `--on-secondary`, `--accent`, `--on-accent`. |
| Estados | `--success`, `--on-success`, `--warning`, `--on-warning`, `--danger`, `--on-danger`. |
| Texto | `--text-heading`, `--text-body`, `--text-muted`, `--text-inverse`, `--text-link`, `--text-link-hover`. |
| Superfícies | `--surface-page`, `--surface-card`, `--surface-raised-card`, `--surface-sunken` e `--surface-*` para superfícies por estado. |
| Bordas | `--border-subtle`, `--border-default` e `--border-*` para marca e estados. |
| Interação | `--accent-*`, `--hover-*`, `--active-*`, `--focus-ring` e `--focus-ring-offset`. |
| Formulários | `--input-background`, `--input-border`, `--input-border-focus`, `--input-text`, `--input-placeholder`, `--input-error`, `--input-success`. |
| Acessibilidade | `--selection-background`, `--selection-text` e `--focus-ring` destacam seleção e foco. |
| Desabilitados | `--disabled`, `--disabled-background`, `--disabled-text`, `--disabled-border`. |
| Texto e ícones de estado | `--text-success`, `--text-warning`, `--text-danger`, `--text-accent` e `--icon-*`. |

Exemplo dos tokens-base usados para definir a paleta:

```css
:root {
  --background: #F5F1E8;
  --surface: #FFFDF8;
  --surface-raised: #E5F0EF;
  --on-surface: #20343A;
  --on-surface-muted: #63767A;
  --outline: #C7D2D0;

  --primary: #2F6F73;
  --primary-pressed: #24565A;
  --on-primary: #FFFFFF;
  --secondary: #E4A853;
  --secondary-pressed: #C78332;
  --on-secondary: #20343A;
  --accent: #D96C4A;
  --on-accent: #FFFFFF;

  --success: #4F8A68;
  --on-success: #FFFFFF;
  --warning: #D99A3D;
  --on-warning: #20343A;
  --danger: #B84C4C;
  --on-danger: #FFFFFF;
}
```

#### Significado dos tokens semânticos

| Token | Valor ou referência | Finalidade |
| --- | --- | --- |
| `--text-heading` | `var(--on-surface)` (`#20343A`) | Cor dos títulos. |
| `--text-body` | `var(--on-surface)` (`#20343A`) | Cor do texto principal. |
| `--text-muted` | `var(--on-surface-muted)` (`#63767A`) | Cor de descrições e textos auxiliares. |
| `--text-inverse` | `#FFFFFF` | Texto claro sobre fundos escuros. |
| `--text-link` | `var(--primary-pressed)` (`#24565A`) | Cor padrão de links. |
| `--text-link-hover` | `var(--primary)` (`#2F6F73`) | Cor de links em hover. |
| `--surface-page` | `var(--background)` (`#F5F1E8`) | Fundo da página. |
| `--surface-card` | `var(--surface)` (`#FFFDF8`) | Fundo dos cards. |
| `--surface-raised-card` | `var(--surface-raised)` (`#E5F0EF`) | Fundo de superfícies elevadas. |
| `--surface-sunken` | `var(--background)` (`#F5F1E8`) | Superfícies com aparência recuada. |
| `--border-subtle`, `--border-default` | `var(--outline)` (`#C7D2D0`) | Bordas sutis e padrão. |
| `--accent-primary` | `var(--primary)` (`#2F6F73`) | Acento de marca principal. |
| `--accent-primary-hover` | `var(--primary-pressed)` (`#24565A`) | Acento principal em hover. |
| `--accent-secondary` | `var(--secondary)` (`#E4A853`) | Acento secundário. |
| `--accent-secondary-hover` | `var(--primary-pressed)` (`#24565A`) | Estado hover do acento secundário conforme definido no CSS. |
| `--accent-default` | `var(--accent)` (`#D96C4A`) | Acento padrão para destaques. |
| `--focus-ring` | `var(--primary)` (`#2F6F73`) | Indicador visual de foco por teclado. |
| `--focus-ring-offset` | `var(--background)` (`#F5F1E8`) | Cor do espaço ao redor do indicador de foco. |
| `--disabled` | `var(--on-surface-muted)` (`#63767A`) | Cor geral de elementos desabilitados. |
| `--disabled-background` | `var(--surface)` (`#FFFDF8`) | Fundo de elementos desabilitados. |
| `--disabled-text` | `var(--on-surface-muted)` (`#63767A`) | Texto de elementos desabilitados. |
| `--disabled-border` | `var(--outline)` (`#C7D2D0`) | Borda de elementos desabilitados. |

Também existem tokens de superfície, borda, texto e ícone para cada estado (`primary`, `secondary`, `accent`, `success`, `warning` e `danger`), além dos tokens de hover, ativo, formulário e seleção listados acima. Eles apontam para as cores-base da paleta.

### Tipografia

As fontes são importadas do pacote `@fontsource` em `typography.css`:

| Token | Fonte | Aplicação |
| --- | --- | --- |
| `--font-display` | Inter, com fallbacks de sistema | Família destinada a títulos e destaques. |
| `--font-body` | Lora, com fallbacks de sistema | Família destinada ao texto corrido; aplicada ao `body`. |

Estão importados os pesos 400, 600 e 700 de Lora, além do itálico 400; para Inter, 600 e itálico 600. A escala inclui `--text-xs` (12px), `--text-sm` (14px), `--text-base` (16px), `--text-md` (18px), `--text-xl` (20px), `--text-lg` (22px), `--text-2xl` (24px), `--text-3xl` (30px), `--text-4xl` (36px), `--text-5xl` (48px) e `--text-6xl` (64px). Os tokens de linha são `--leading-tight` (1.25), `--leading-normal` (1.5) e `--leading-relaxed` (1.625); os pesos são `--weight-regular` (400), `--weight-medium` (500), `--weight-semibold` (600) e `--weight-bold` (700).

### Espaçamento e largura

`spacing.css` define uma escala para margens e preenchimentos:

| Tokens | Valores |
| --- | --- |
| `--space-1` a `--space-8` | 4px, 8px, 12px, 16px, 20px, 24px, 28px e 32px. |
| `--space-10`, `--space-12`, `--space-16`, `--space-20` | 40px, 48px, 64px e 80px. |
| `--container-max-width` | 1200px para conteúdo principal. |
| `--container-narrow-max-width` | 600px para conteúdo mais estreito. |

### Breakpoints, bordas e efeitos

| Arquivo | Tokens | Valores e finalidade |
| --- | --- | --- |
| `breakpoint.css` | `--breakpoint-tablet`, `--breakpoint-desktop` | 768px e 1024px para adaptações de layout. |
| `effects.css` | `--radius-clay-sm`, `--radius-clay-md`, `--radius-clay-lg`, `--radius-clay-full` | 16px, 24px, 32px e 999px; os aliases são `--radius-sm`, `--radius-md`, `--radius-lg` e `--radius-pill`. |
| `effects.css` | `--shadow-clay-sm`, `--shadow-clay-md`, `--shadow-clay-lg` | Sombras suaves em três intensidades para superfícies. |
| `effects.css` | `--ease-standard`, `--ease-out`, `--duration-fast`, `--duration-base`, `--duration-slow` | Curvas e durações de transição de 150ms, 200ms e 300ms. |

Os tokens de estilos ficam em `src/styles/tokens/`; os estilos globais e os imports estão em `src/styles/index.css`.

Os estilos globais e tokens de design ficam em `src/styles/` e `src/styles/tokens/`.