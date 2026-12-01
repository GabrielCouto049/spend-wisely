# Auditoria e Plano de Correções

Auditoria geral da base de código, organizada por prioridade para correção.

## Baseline verificado

- `bun run typecheck`: passa com `strict` e `noUncheckedIndexedAccess`.
- `bun run lint`: 0 erros e 16 warnings (`security/detect-object-injection` + `react-refresh`).
- `bun run test`: 14 arquivos e 56 testes passando.
- `bun run build`: passa; bundle de aproximadamente 2,35 MB de JS (aviso de chunk grande).

## P0 — Bloqueadores de correção

- [x] **P0-01. Suíte de testes vermelha por conflito de regra de título**
  - `validateTransaction.ts:46` rejeita título com mais de 25 caracteres.
  - `NewTransactionForm.tsx:126` usa `maxLength={25}`.
  - O teste `validateTransaction.test.ts:20` considera válido um título de 29 caracteres.
  - Decisão: manter o limite de 25 caracteres.
  - Ação: manter `maxLength={25}`, ajustar os testes para títulos válidos de até 25 caracteres e adicionar casos de 25 (válido) e 26 (inválido).

- [x] **P0-02. Teste da lista quebra por import estático do PDF**
  - `TransactionList.tsx:1,26` importa `@react-pdf/renderer` diretamente; em jsdom/Node o teste falha.
  - Ação: mockar o PDF no teste e/ou carregar o PDF sob demanda com `lazy`.

- [x] **P0-03. Dashboard mostra "Este mês" com o último mês que possui dados**
  - `Dashboard.tsx:14` usa `monthlyStats.at(-1)`, que pode ser o mês passado ou até um mês futuro.
  - `Dashboard.tsx:21,27` rotulam esse valor como "Este mês".
  - Ação: calcular o mês atual (`yyyy-MM`) ou exibir o mês real dos dados.

- [x] **P0-04. Ordenação não se mantém ao adicionar transação**
  - `TransactionList.tsx:48-50` reordena apenas quando critério/ordem mudam.
  - `createTransactionsSlice.ts:75-83` apenas faz append da nova transação.
  - Resultado: com ordenação ativa, uma transação nova aparece no fim até o usuário trocar a ordenação.
  - Ação: manter a lista ordenada como dado derivado ou reordenar após `addTransaction`.

- [x] **P0-05. Gráfico de pizza sem diferenciação visual**
  - `DistPieChart.tsx:26-33` aplica um único `fill` e não usa `<Cell>`.
  - Todas as fatias ficam com a mesma cor, tornando a distribuição ilegível.
  - Ação: usar uma paleta com `<Cell>` e cores acessíveis.

## P1 — Alto impacto

- [x] **P1-01. TypeScript sem `strict`**
  - `tsconfig.app.json` e `tsconfig.node.json` não habilitam `strict`, `strictNullChecks` nem `noUncheckedIndexedAccess`.
  - Isso permite acessos como `routeIcons[path]`, `comparators[criteria]` e `errorsData[error]` sem garantia de existência.
  - Ação: habilitar `strict` e `noUncheckedIndexedAccess`, corrigindo os erros revelados.

- [ ] **P1-02. Vazamento de mensagem de erro e falhas sem tratamento**
  - `ErrorPage.tsx:15-16` exibe `error.message` cru para o usuário.
  - `createTransactionsSlice.ts:89,140` lança `transaction-not-found`; nem todo consumidor trata.
  - Não há error boundary de aplicação além do `errorElement` das rotas.
  - Ação: mensagem segura ao usuário, log interno, tratamento explícito de "não encontrado" e boundary global.

- [ ] **P1-03. Bundle inicial carrega PDF, gráficos e todas as rotas**
  - `appRoutes.tsx:3-6` importa todas as páginas de forma estática.
  - `TransactionList.tsx:1,26` importa o PDF estaticamente; `recharts` também entra no bundle inicial.
  - O bundle de aproximadamente 1 MB atrasa o primeiro carregamento, especialmente no mobile.
  - Ação: `React.lazy` por rota, import dinâmico do PDF e `manualChunks`.

- [ ] **P1-04. Dependência circular entre rotas e ícones**
  - `routeIcons.ts:6` importa `navigationRoutes` de `appRoutes.tsx`.
  - `appRoutes.tsx` importa componentes que importam `routeIcons`.
  - Funciona hoje, mas é frágil e pode gerar problema de inicialização/TDZ ao crescer.
  - Ação: separar metadados de navegação em módulo sem componentes; colocar o ícone na própria configuração de rota.

- [x] **P1-05. Não há persistência de dados**
  - `useGlobalStore.ts:19-24`: estado apenas em memória.
  - Recarregar a página apaga todas as transações.
  - Decisão: persistir transações e tema no `localStorage`.
  - Ação: usar `zustand/persist` com `partialize` para salvar apenas `transactions` e `theme`; versionar o schema, implementar migração, converter `date` string -> `Date` na reidratação e reconstruir `monthlyStats` após hidratar. Não persistir `monthlyStats`, erros, toasts ou estado de formulário.

- [ ] **P1-06. Estado derivado reconstruído manualmente**
  - `createAnalyticsSlice.ts:22-26` reconstrói estatísticas via chamadas manuais em `add/update/remove`.
  - Ordenação também altera a ordem canônica da store.
  - Ação: calcular estatísticas e lista ordenada como seletores/`useMemo`, ou centralizar a invalidação em middleware.

- [ ] **P1-07. Nesting inválido de botão dentro de link no PDF**
  - `TransactionList.tsx:58-71`: `PDFDownloadLink` gera um `<a>` contendo um `<button>`.
  - Isso é HTML inválido e prejudica teclado/leitores de tela.
  - Ação: estilizar o próprio link como botão ou dar suporte a `asChild`/`render` no `Button`.

- [x] **P1-08. Erros de formulário não acessíveis**
  - `NewTransactionForm.tsx:145` referencia `aria-describedby="transaction-amount-hint"`, mas esse elemento não existe.
  - Erros só aparecem em toast temporário de 2 s; não há `aria-invalid` nem mensagem junto ao campo.
  - `NewTransactionForm.tsx:257` desabilita o botão sem explicar o que falta.
  - Ação: mensagens inline associadas por `aria-describedby`, `aria-invalid`, resumo de erros e validação no submit.

- [ ] **P1-09. Acessibilidade de gráficos e tabela**
  - A tabela não tem `caption`, `scope="row"` nem `aria-sort`: `TransactionList.tsx:128-154`.
  - Gráficos não têm nome acessível nem alternativa textual/tabela.
  - A pizza depende só de cor e ainda repete a mesma cor.
  - Ação: `caption`/row headers, `aria-sort`, resumo textual dos gráficos e padrões além de cor.

- [x] **P1-10. Toast com corrida de timers e ciclo de vida frágil**
  - `createUISlice.ts:24-27` agenda `setTimeout` sem guardar/cancelar o timer.
  - Notificações rápidas podem fechar a segunda antes do tempo; o Toast só é renderizado em `TransactionList`.
  - Ação: controlar `timerId`, limpar ao notificar/desmontar e renderizar notificações globalmente.

- [ ] **P1-11. Entrada de valor e data com UX enganosa**
  - `NewTransactionForm.tsx:74-81`: entrada inválida vira `0` silenciosamente.
  - Não aceita separador de milhar; letras não geram feedback.
  - O calendário (`:229-242`) não recebe locale `ptBR` nem restringe o intervalo de um ano validado.
  - Ação: parser/máscara de moeda, feedback explícito, locale e `disabled`/`startMonth`/`endMonth`.

- [ ] **P1-12. Fonte e contraste**
  - `variables.css:1-4` usa TTF de 234 KB sem `font-display: swap`.
  - Placeholder `text-neutral-400` em `NewTransactionForm.tsx:124` provavelmente não atende contraste AA.
  - Tema inicia sempre escuro (`createUISlice.ts:31`), sem persistência.
  - Decisão: persistir o tema no `localStorage` e aplicá-lo antes do primeiro render para evitar flash.
  - Ação: WOFF2 + subset/preload, `font-display`, revisar contrastes e aplicar o tema persistido no bootstrap.

## P2 — Médio impacto / manutenção

- [x] **P2-01. Fontes de verdade duplicadas**
  - `CategoryData` em `types/Category.ts:6-9` duplica `CategoryEntry` em `categoriesData.ts:24-27`.
  - Erros existem em `ExpectedError.ts`, `errorsData.ts` e novamente em `createErrorsSlice.ts:13-20,36-46`.
  - Propriedades de transação existem como união, labels e array de ordem.
  - Paleta de gráfico duplicada em CSS e `TransactionsPdf.tsx:12-24`.
  - Ação: derivar tipos/constantes de uma única fonte.

- [ ] **P2-02. Componentes grandes demais**
  - `NewTransactionForm.tsx` tem 296 linhas e mistura formulário, categorias, parsing e fechamento.
  - `TransactionList.tsx` tem 225 linhas e mistura ordenação, tabela, PDF, toast e FAB.
  - Ação: extrair `useTransactionForm`, `TransactionTable`, `SortingControls`, `TransactionRow`.

- [x] **P2-03. Strings, moeda, locale e constantes espalhadas**
  - "pt-BR", "BRL", duração do toast, limite de título, limite de valor, altura dos gráficos e textos vazios estão hardcoded.
  - Decisão: locale fixo em `pt-BR` e moeda fixa em `BRL`; não implementar i18n configurável.
  - Ação: criar constantes `APP_LOCALE`/`APP_CURRENCY`, helpers de formatação de moeda/data/mês e passar `locale={ptBR}` ao calendário. Substituir os usos repetidos em cards, tabela, PDF e gráficos.

- [ ] **P2-04. Gráficos perdem informação em séries longas**
  - `CategoryStackedBarChart.tsx:43-45` mostra só "Jan", repetindo meses de anos diferentes.
  - `CategoryStackedBarChart.tsx:22-29` tem 6 cores para até 12 categorias.
  - `EvoLineChart.tsx:28,43` usa `yyyy-MM` cru no eixo.
  - Ação: rótulos com ano, paleta categórica maior e formatação/tooltip em pt-BR.

- [ ] **P2-05. Testes pouco isolados e sem setup compartilhado**
  - `NewTransactionForm.test.tsx:12-31` e `TransactionList.test.tsx:46-52` resetam apenas parte da store.
  - Mocks de `HTMLDialogElement` são duplicados.
  - `vitest.config.ts` não tem `setupFiles`, `clearMocks`, `restoreMocks` nem thresholds de cobertura.
  - Faltam testes para `translate`, PDF, gráficos com dados, edição/remoção, toasts e ordenação após adicionar.
  - Ação: setup global, reset completo por teste, thresholds e casos de regressão.

- [x] **P2-06. Ações mortas e CRUD incompleto**
  - Botão de opções de cada linha (`TransactionList.tsx:215-221`), configurações (`Header.tsx:13-18`) e insight (`Dashboard.tsx:35-40`) não fazem nada.
  - A store tem `updateTransaction` e `remTransaction`, mas não há UI de editar/excluir.
  - Decisão: edição e exclusão de transações entram no escopo.
  - Ação: implementar menu de ações na linha com "Editar" e "Excluir"; reutilizar o formulário para criar/editar; abrir confirmação antes de excluir; renomear `remTransaction` para `removeTransaction`; emitir notificações específicas para criar, editar e excluir. Configurações e insight devem ser implementados, escondidos ou removidos.

- [ ] **P2-07. Ferramentas e qualidade de projeto**
  - Sem CI, sem `format`/`format:check`, sem `--max-warnings=0`, sem `packageManager`/`engines`.
  - `README.md` ainda é o template padrão do Vite.
  - `sonar-project.properties` exclui os testes da análise.
  - Ação: pipeline de typecheck/lint/test/build, Prettier ou Biome, README real e gate de warnings.

- [ ] **P2-08. Dependências e arquivos mortos**
  - `@fontsource-variable/geist` não é usado.
  - `public/icons.svg` não é referenciado.
  - `src/components/shared/Loading.tsx`, `src/styles/customClasses.css` e `src/contexts/` estão vazios.
  - `TransactionCategory` em `Transaction.ts:15-17` duplica `Category`.
  - Ação: remover ou implementar.

- [ ] **P2-09. PDF com qualidade limitada**
  - `TransactionsPdf.tsx` não repete cabeçalho em páginas seguintes, não tem totais e usa fonte padrão do react-pdf.
  - A paleta e os estilos são duplicados/inline.
  - Ação: header fixo, totais, fonte consistente e estilos extraídos.

- [ ] **P2-10. Lista e PDF renderizam tudo sem paginação/virtualização**
  - `TransactionList.tsx:147` e `TransactionsPdf.tsx:65` percorrem todas as transações.
  - Com muitos registros, a tabela e a geração do PDF degradam.
  - Ação: paginação/virtualização na tabela e geração do PDF em lotes ou sob demanda.

- [ ] **P2-11. Acoplamento entre slices e raiz da store**
  - Cada slice importa `GlobalStoreType` de `useGlobalStore`, criando dependência circular de tipos.
  - Ação: tipos de store em arquivo separado; slices independentes ou contratos explícitos.

- [ ] **P2-12. Tipos que não validam totalmente os dados**
  - `categoryDefaults` (`categoriesData.ts:57`) não é restringido às chaves de `categoryData`.
  - `routeIcons.ts:13` usa `React.ElementType`, perdendo a tipagem de props do ícone.
  - Ação: `satisfies` com os tipos derivados e `LucideIcon`.

## P3 — Baixo impacto / polimento

- [ ] **P3-01. Formatação inconsistente**
  - Mistura de aspas simples/duplas, ponto e vírgula e indentação estranha (`Header.tsx:8,12`, `NewTransactionForm.tsx:23,59`, `ExpectedError.ts:1`).
  - Ação: adotar formatter único.

- [ ] **P3-02. Nomenclatura e rotas**
  - Rota `transactionList` deveria ser `transactions` ou `transacoes`.
  - `remTransaction` deveria ser `removeTransaction`.
  - `TransactionsPdf.tsx` exporta `TransactionsPDF`; padronizar.
  - "Titulo" em `transactionPropsLabels.ts:11` está sem acento.
  - Ação: padronizar nomes e URLs.

- [ ] **P3-03. Comentários obsoletos ou ruído**
  - "ARQUIVO FEITO POR IA", "FUNÇÃO FEITA POR IA", comentários especulativos em `createAnalyticsSlice.ts:22-23` e fallback de crypto descrito incorretamente em `createTransactionsSlice.ts:29`.
  - Ação: remover ou atualizar.

- [ ] **P3-04. Sem `document.title` por rota, meta description ou skip link**
  - `index.html` tem título fixo.
  - Não há "pular para o conteúdo".
  - Há múltiplos `h1` (Header, página e diálogo).
  - Ação: título por rota, meta tags e skip link; revisar hierarquia de headings.

- [x] **P3-05. Botão de tema não representa estado/ação**
  - `Header.tsx:21` sempre mostra sol, inclusive no tema escuro, e não usa `aria-pressed`.
  - Ação: alternar ícone e rótulo, ou usar `aria-pressed`.

- [ ] **P3-06. Layout mobile usa `h-screen`**
  - `App.tsx:17` pode sofrer com barras dinâmicas do navegador; o restante já usa `dvh`.
  - `TransactionList.tsx:211` faz `new Date(transaction.date)` desnecessariamente.
  - Ação: `100dvh` e remover conversão redundante.

- [ ] **P3-07. Estado vazio com imagem redundante**
  - `TransactionList.tsx:157-161` tem `alt` descritivo e texto equivalente logo abaixo.
  - Ação: imagem decorativa (`alt=""`) ou texto único.

- [ ] **P3-08. Metadados de projeto**
  - Falta licença, descrição, `engines`/`packageManager` e instruções reais de execução.
  - Ação: completar `package.json` e README.

## P4 — Carga cognitiva e complexidade acidental

Auditoria focada em carga cognitiva. Itens marcados como "acidental" devem ser simplificados. Itens marcados como "justificada" devem ser mantidos.

### Complexidade acidental: apontar e simplificar

- [ ] **C01. Duas implementações de botão**
  - `components/shared/Button.tsx` e `components/ui/button.tsx` têm APIs, estilos e variantes diferentes.
  - O botão de `ui/` só é usado pelo calendário, mas cria dúvida sobre qual usar e duplica manutenção.
  - Classificação: **acidental**.
  - Ação: unificar em um único botão público ou isolar claramente o botão gerado como detalhe interno do calendário.

- [x] **C02. Modelo de erro em três representações**
  - `validateTransaction` retorna códigos esperados e lança erros inesperados.
  - `createErrorsSlice` converte para `Record<ExpectedError, boolean>` manualmente.
  - `Toast` deriva a mensagem de `errorsData`.
  - A distinção esperado/inesperado tem valor, mas as três representações aumentam a carga cognitiva.
  - Classificação: **acidental na duplicação**, **justificada na distinção**.
  - Ação: manter a distinção, mas centralizar o mapa de erros e derivar os booleanos de uma única lista.

- [x] **C03. `CategoryItem` genérico com casts que anulam a segurança**
  - `CategoryItem.tsx:5` usa `TCategory extends TransactionCategory`.
  - `NewTransactionForm.tsx:277` faz `as Transaction` e `:289` faz `as TransactionCategory`.
  - O genérico não protege o fluxo porque os casts aparecem logo no uso.
  - Classificação: **acidental**.
  - Ação: remover o genérico ou tipar `renderCategoryItems` por tipo de transação, eliminando os casts.

- [x] **C04. `Transaction<T>` condicional e `TransactionPatch` elaborado**
  - `Transaction.ts:5-27` usa tipo condicional, união de patches e `TypeCategoryPair`.
  - A correlação `type`/`category` é útil, mas o parâmetro genérico nunca é usado explicitamente e `Partial<Omit<Union, ...>>` é sutil.
  - Classificação: **parcialmente justificada**.
  - Ação: manter a união discriminada que garante a correlação, mas remover o genérico não usado e simplificar o patch se possível sem perder segurança.

- [ ] **C05. Setters opcionais que fazem duas coisas**
  - `setSortingOrder(order?)` alterna a ordem quando não recebe argumento (`createTransactionsSlice.ts:100-103`).
  - `setTheme(newTheme?)` alterna o tema quando não recebe argumento (`createUISlice.ts:29-30`).
  - O uso real é sempre sem argumento, então a API esconde a intenção.
  - Classificação: **acidental**.
  - Ação: separar `setSortingOrder(order)` de `toggleSortingOrder()` e `setTheme(theme)` de `toggleTheme()`.

- [ ] **C06. Links de navegação duplicados**
  - `Sidebar.tsx:22-38` e `MobileNavBar.tsx:22-38` reimplementam quase o mesmo `PageLink`.
  - Duplicam também `PageLinkProps`.
  - Classificação: **acidental**.
  - Ação: extrair um `NavigationLink` compartilhado com variação de layout.

- [ ] **C07. Geração de UUID com fallback extenso**
  - `createTransactionsSlice.ts:29-53` implementa manualmente UUID v4.
  - O comentário diz "caso crypto não esteja disponível", mas o fallback ainda depende de `crypto.getRandomValues`.
  - Se não houver requisito real de navegadores antigos, são aproximadamente 24 linhas de complexidade desnecessária.
  - Classificação: **questionável**.
  - Ação: usar `crypto.randomUUID()` com fallback mínimo ou documentar o requisito de compatibilidade.

- [x] **C08. Tipo `TransactionProps` duplicado**
  - `transactionPropsLabels.ts:1-14` declara a união e depois repete as mesmas chaves no objeto de labels.
  - A ordem separada é justificada para tabela/PDF, mas o tipo pode ser derivado.
  - Classificação: **acidental**.
  - Ação: `type TransactionProps = keyof typeof transactionPropsLabels`; manter `transactionPropsOrder`.

- [x] **C09. `renderCategoryItems` perde os tipos e força cast**
  - `NewTransactionForm.tsx:281-295` recebe `Record<string, CategoryData>` e converte o id com `as TransactionCategory`.
  - Isso é sintoma de tipagem frouxa no meio de um fluxo que já tem tipos fortes.
  - Classificação: **acidental**.
  - Ação: tipar a função a partir de `categoryData[transaction.type]` ou simplificar junto com C03.

- [ ] **C10. Tema aplicado em dois lugares**
  - `main.tsx:9-12` aplica a classe antes do render.
  - `App.tsx:12-14` repete a mesma side effect em um `useEffect`.
  - Com persistência isso vira duas fontes de verdade para a inicialização do tema.
  - Classificação: **acidental**.
  - Ação: criar um único `applyTheme`/hook; manter uma aplicação inicial antes do render e outra apenas para mudanças.

- [ ] **C11. `translate` com overloads, switch e casts internos**
  - A API centralizada é útil, mas a implementação (`translate.ts:19-42`) usa quatro overloads, switch e `as` casts.
  - O caso de categoria ainda faz fallback silencioso de `expense` para `income`.
  - Classificação: **API justificada, implementação pode simplificar**.
  - Ação: manter a API pública, mas trocar o switch/casts por mapas tipados ou funções pequenas por domínio.

- [x] **C12. Toast sem payload de mensagem**
  - `createUISlice.ts:24-27` só possui `isToastOpen`; a mensagem de sucesso está fixa em `Toast.tsx:71` como "Transação criada com sucesso!".
  - Isso já é limitado e ficará incorreto ao adicionar edição/exclusão.
  - Classificação: **acidental e bloqueante para o novo CRUD**.
  - Ação: modelar notificação com `{ type: "success" | "error"; message: string }` ou equivalente, mantendo os erros de validação separados.

- [ ] **C13. Testes fortemente acoplados ao estado global**
  - `NewTransactionForm.test.tsx:12-31` e `TransactionList.test.tsx:46-52` resetam apenas parte da store.
  - Mocks de `HTMLDialogElement` são repetidos em vários arquivos.
  - Classificação: **acidental**.
  - Ação: `setupFiles`, reset completo da store por teste e helpers compartilhados.

- [ ] **C14. Formulário com ramos duplicados para montar a transação**
  - `NewTransactionForm.tsx:52-72` repete quase todo o objeto nos dois lados do `if` de tipo.
  - A união discriminada justifica parte disso, mas um helper `withType(current, type)` reduziria a repetição.
  - Classificação: **acidental leve**.
  - Ação: extrair a criação tipada de transação por tipo.

### Complexidade justificada: manter

- [x] **K01. `Button` com união de props para botões de ícone**
  - `Button.tsx:33-47` exige `ariaLabel` e `toolTip` quando não há texto.
  - Isso aumenta a complexidade do tipo, mas evita botões inacessíveis. Manter.

- [x] **K02. `Overlay` com `<dialog>` nativo**
  - `Overlay.tsx:24-44` sincroniza `open` com `showModal`/`close`.
  - A complexidade é inerente ao dialog nativo e evita uma dependência de modal. Manter.

- [x] **K03. Store dividida em slices**
  - `useGlobalStore.ts:19-24` mantém domínios separados.
  - A composição é um padrão saudável; só separar o tipo raiz para eliminar o ciclo de tipos. Manter a estrutura.

- [x] **K04. `categoryData` com `satisfies` e tipos derivados**
  - `categoriesData.ts` e `types/Category.ts` usam dados como fonte única das categorias.
  - É uma complexidade que melhora a manutenção. Manter.

- [x] **K05. União discriminada entre `type` e `category`**
  - A correlação impede categorias incompatíveis em tempo de compilação.
  - Manter o conceito; simplificar apenas o genérico não usado.

- [x] **K06. `buildMonthlyStats` com `Map`**
  - `buildMonthlyStats.ts` é linear, legível e evita busca repetida.
  - Manter.

- [x] **K07. `transactionPropsOrder` como array separado**
  - A ordem visual da tabela/PDF é uma decisão de apresentação diferente dos labels.
  - Manter.

- [x] **K08. Separação entre erros esperados e inesperados**
  - É útil para diferenciar validação de usuário de erro de programação.
  - Manter a distinção; consolidar apenas as representações derivadas.

- [x] **K09. ESLint extenso**
  - A configuração é grande, mas os plugins de acessibilidade, segurança, testes e hooks têm valor.
  - Manter; apenas revisar os falsos positivos de `security/detect-object-injection`.

- [x] **K10. Tokens de design no CSS**
  - Espaçamentos, tipografia e cores centralizados em `variables.css`.
  - A complexidade é intencional e melhora consistência. Manter.

## Ordem sugerida para arrumar

1. **Alinhar o limite de título em 25** e corrigir os testes afetados (P0-01).
2. **Criar formatadores centrais** para `pt-BR`/`BRL`, datas, meses e moeda; usar no formulário, tabela, cards, PDF e gráficos (P1-11, P2-03).
3. **Adicionar persistência** de `transactions` e `theme` com `localStorage`, versão, migração e revivência de datas (P1-05, P1-12).
4. **Implementar edição/exclusão**: formulário controlado para criar/editar, menu de ações, confirmação de exclusão e notificações específicas (P2-06, C12).
5. **Corrigir ordenação** para ser derivada e refletir adições/edições/exclusões (P0-04, P1-06).
6. **Corrigir "Este mês"** para usar o mês atual ou exibir o mês real (P0-03).
7. **Simplificar os pontos C01–C14** sem remover as garantias de tipo e acessibilidade.
8. **Estabilizar**: P0-02, P0-05 e testes de regressão.
9. **Fundação de tipos**: `strict`, `noUncheckedIndexedAccess`, tipos derivados únicos.
10. **Robustez/segurança**: erros seguros, error boundary, tratamento de IDs inexistentes.
11. **Performance**: lazy routes, PDF dinâmico, chunks, WOFF2/preload.
12. **Acessibilidade**: formulário, tabela, gráficos, toast, skip link e contraste.
13. **Arquitetura/manutenção**: quebrar componentes, remover duplicações, separar metadados de rotas, CI/formatter.
14. **Polimento**: nomenclatura, formatação, docs, assets e metadados.

## Decisões tomadas

- [x] Título: manter o limite de 25 caracteres.
  - Validar em `validateTransaction`, manter `maxLength={25}` e ajustar os testes que usam títulos maiores.
- [x] Persistência: transações no `localStorage`.
  - Persistir apenas `transactions`; não persistir dados derivados como `monthlyStats`.
  - Incluir versão do schema, migração e conversão de `date` string -> `Date` na reidratação.
- [x] CRUD: implementar edição e exclusão de transações.
  - Reutilizar o formulário para criar/editar.
  - Excluir com confirmação.
  - Renomear `remTransaction` para `removeTransaction`.
- [x] Tema persistido no `localStorage`.
  - Persistir apenas o tema e aplicá-lo antes do primeiro render para evitar flash.
- [x] Locale fixo em `pt-BR`.
  - Moeda fixa em `BRL`.
  - Centralizar locale, moeda e formatadores; não implementar i18n configurável.

## Decisões de UX

- [x] Exclusão abre um diálogo de confirmação.
- [x] Sem tema salvo, seguir `prefers-color-scheme`.
- [x] O mesmo formulário é usado para criar e editar.
- [x] A ordenação não é persistida; apenas transações e tema.
