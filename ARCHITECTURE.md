# Arquitetura da engine TCG

**Status:** arquitetura inicial — decisões pendentes não são requisitos.
**Stack:** Node.js e TypeScript.

## 1. Objetivo

Construir uma engine de TCG com fluxo inspirado em jogos de cartas por turnos, independente da interface e da infraestrutura. A DSL (Domain-Specific Language) é a base da execução dos ataques e habilidades desde a primeira versão.

Este documento define arquitetura, não regras oficiais do jogo. As regras devem ser formalizadas em `RULES.md`; a gramática, os tipos e a semântica da DSL, em `DSL.md`.

## 2. Decisões consolidadas

- A engine é um módulo TypeScript independente de NestJS, React, banco de dados e transporte.
- Ataques e habilidades utilizam o mesmo interpretador de DSL declarativa.
- Definições de cartas são separadas das instâncias durante a partida.
- A DSL é composta por ações, seletores, expressões, condições e contexto de execução.
- A execução pode ser interrompida para solicitar decisões e retomada posteriormente, preservando contexto e progresso.
- Novas operações são introduzidas conforme as cartas exigirem; não se pretende construir uma linguagem de propósito geral.

## 3. Proposta arquitetural

As decisões técnicas das seções seguintes são a proposta de implementação discutida, não regras de jogo aprovadas.

### 3.1. Fronteiras

```mermaid
flowchart TD
    Client[Cliente ou bot] --> Server[Aplicação Node.js]
    Server --> Engine[Game Engine]
    Engine --> Rules[Validação e regras estruturais]
    Engine --> Interpreter[Interpretador da DSL]
    Interpreter --> Operations[Operações de domínio]
    Operations --> State[GameState]
    State --> Result[Estado e eventos]
    Result --> Server
```

As regras estruturais (turnos, zonas, elegibilidade, vitória) pertencem à engine. Comportamentos específicos de cartas pertencem às suas definições DSL. O interpretador utiliza operações de domínio, não altera arbitrariamente qualquer propriedade do estado.

### 3.2. Organização sugerida

```text
packages/
  engine/
    src/
      core/           # entrada e resultado da engine
      state/          # estado serializável
      commands/       # intenções dos jogadores
      events/         # acontecimentos da partida
      rules/          # validações e invariantes
      systems/        # turnos, combate, energia, evolução, zonas
      dsl/
        interpreter/
        actions/
        selectors/
        expressions/
        conditions/
        context/
      tests/
  cards/              # definições e catálogo versionado
  contracts/          # contratos públicos de comunicação
apps/
  server/             # aplicação e transporte
  client/             # apresentação
```

Monorepo e organização de diretórios são sugestões, não exigências. Evitar dependências circulares entre sistemas; operações de domínio devem ser reutilizáveis pelo interpretador e pelos comandos estruturais.

### 3.3. Estado de domínio

| Modelo | Responsabilidade |
| --- | --- |
| GameState | Partida, versão, turno, jogadores, instâncias, resolução pendente e resultado. |
| PlayerState | Zonas, recursos e contadores relacionados ao jogador. |
| CardDefinition | Dados imutáveis da carta, ataques e habilidades declarativos. |
| CardInstance | Identidade única na partida, definição associada, proprietário, controlador, dano, status e modificadores. |
| ExecutionState | Contexto, frames de execução e eventual decisão pendente. |

Manter o estado serializável, sem funções ou referências circulares. Armazenar IDs nas zonas e resolver instâncias pelo registro de cartas. A regra sobre conservar dano acumulado ou vigor restante é uma decisão de modelagem, não uma mecânica definitiva.

As definições de cartas devem ser imutáveis durante uma partida e vinculadas à versão do catálogo e das regras utilizadas.

### 3.4. Contrato da engine

```ts
interface EngineResult {
  state: GameState;
  events: GameEvent[];
}

interface GameEngine {
  execute(state: GameState, command: GameCommand): EngineResult;
}
```

Contrato conceitual; os tipos completos serão definidos na implementação.

- Command: intenção (atacar, evoluir, jogar carta, responder decisão, encerrar turno).
- Event: fato ocorrido (dano aplicado, carta movida, ataque cancelado, turno iniciado).
- Validar identidade, versão, prioridade e legalidade antes de aceitar o comando.
- Comandos inválidos não alteram o estado original.
- Produzir estado atualizado e eventos ordenados para cada transição aceita, inclusive quando a execução pausa.
- Processar um comando por vez por partida.

A proposta é usar transições determinísticas: o mesmo estado, versões de regras e cartas, entradas e estado do gerador aleatório (se houver) produzem o mesmo resultado. Relógio, IDs aleatórios e I/O não devem ser dependências implícitas.

## 4. DSL: fundamento da engine

### 4.1. Componentes

| Componente | Papel |
| --- | --- |
| Action | Operação executável ou controle de fluxo. |
| Selector | Identifica cartas, jogadores ou zonas. |
| Expression | Valor literal, referência ou cálculo. |
| Condition | Predicado avaliado sobre estado e contexto. |
| EffectContext | Origem, alvos, jogador responsável e variáveis locais da resolução. |

Utilizar discriminated unions em TypeScript. Cada tipo de ação tem parâmetros próprios, validados na carga do catálogo. Um registro associa os tipos a executores. Seletores, expressões e condições são avaliados por componentes reutilizáveis.

### 4.2. Exemplo declarativo

```ts
const dragonBreath = {
  id: 'dragon-breath',
  name: 'Dragon Breath',
  cost: [{ color: 'COLORLESS', amount: 2 }],
  actions: [
    { type: 'DEAL_DAMAGE', target: 'SELECTED', amount: 8 },
  ],
};
```

Exemplo de DSL, não uma definição oficial de carta ou regra de custo.

### 4.3. Composição e variáveis

```ts
const actions = [
  {
    type: 'SELECT_CARDS',
    source: 'OWN_DECK',
    filter: { archetype: 'DRAGON', level: 1 },
    amount: 1,
    saveAs: 'chosenCards',
  },
  {
    type: 'MOVE_CARD',
    target: { ref: 'chosenCards' },
    destination: 'OWN_HAND',
  },
];
```

`saveAs` declara um resultado local; `ref` recupera esse resultado. A variável não pertence ao jogador nem à definição da carta. Cada execução possui seu próprio escopo.

```ts
interface EffectContext {
  sourceId: string;
  controllerId: string;
  targetIds: string[];
  variables: Record<string, unknown>;
}
```

O tipo `unknown` representa a fronteira conceitual. A implementação deve validar existência e compatibilidade das referências e restringir valores a dados serializáveis. Referências a cartas devem utilizar IDs, não objetos mutáveis.

### 4.4. Controle de fluxo

```ts
const actions = [
  { type: 'FLIP_COIN', saveAs: 'coinResult' },
  {
    type: 'CONDITIONAL',
    condition: {
      type: 'EQUALS',
      left: { ref: 'coinResult' },
      right: 'HEADS',
    },
    then: [
      { type: 'DEAL_DAMAGE', target: 'SELECTED', amount: 8 },
    ],
    else: [
      { type: 'APPLY_STATUS', target: 'SELF', status: 'PARALYZED' },
    ],
  },
];
```

Esse exemplo testa a composição da DSL; não estabelece que o jogo terá moeda, aleatoriedade ou paralisia. Caso uma operação aleatória seja aprovada, usar um gerador controlado com estado persistível, nunca `Math.random()` diretamente.

### 4.5. Pausa e retomada

O interpretador deve funcionar como uma máquina de execução explícita. Não manter Promises ou closures aguardando a resposta do jogador.

Persistir:

- Identificador e versão da definição em execução.
- Contexto e variáveis já calculadas.
- Pilha de frames com posição da próxima instrução, inclusive em blocos aninhados.
- Decisão pendente: ID, jogador autorizado, tipo e restrições de seleção.

Ao encontrar uma ação que exige interação, retornar um estado suspenso. Ao receber a resposta, validá-la contra a decisão e o estado atual, registrar o resultado no contexto e continuar do ponto correto, sem reexecutar operações já concluídas.

Manter separados os frames do interpretador (controle de fluxo interno) e a eventual pilha de efeitos (ordem de resolução de ataques e reações).

### 4.6. Operações iniciais sugeridas

- DEAL_DAMAGE
- HEAL
- DRAW_CARDS
- MOVE_CARD
- SELECT_CARDS
- CONDITIONAL

Expandir por necessidade demonstrada em cartas de teste. Evitar uma classe exclusiva por carta ou código arbitrário dentro das definições. Executores customizados registrados por identificador podem ser considerados para exceções, desde que preservem as mesmas garantias.

## 5. Turnos, habilidades e reações

Proposta: máquina de estados para os turnos, com uma fase principal que aceita operações permitidas pelas regras. Ataques e habilidades invocam o interpretador depois de validar sua elegibilidade e seus custos.

Categorias de habilidades discutidas:

- IGNITION: ativação manual.
- TRIGGER: reação a um acontecimento.
- MODIFIER: alteração contínua ou temporária de atributos ou regras.

Separar modificadores contínuos de ações pontuais: atributos efetivos podem ser calculados a partir do estado, evitando reaplicar bônus a cada evento.

Para reações que cancelam ataques ou negam habilidades, o efeito original precisa permanecer pendente até que a janela de resposta seja resolvida. A ordem de prioridade, gatilhos, verificação de destruição e vitória deve ser definida nas regras oficiais. Não assumir uma pilha LIFO universal antes dessa definição.

Proteger a resolução contra ciclos infinitos e limitar o orçamento de execução de uma cadeia de efeitos. Se um limite for atingido, registrar erro controlado; a consequência para a partida deve ser definida separadamente.

## 6. Integração multiplayer (proposta)

Servidor autoritativo: o cliente envia comandos, não mutações no GameState. A engine retorna eventos e estado. Um projetor produz visões específicas por jogador, ocultando informações privadas tanto no estado quanto nos eventos.

NestJS, WebSocket/Socket.IO, Redis, PostgreSQL, Zod, Vitest e pnpm workspaces foram sugeridos; nenhuma dessas dependências é necessária dentro do núcleo da engine.

Usar versão de estado, identificadores de comandos e processamento serializado por partida para controlar concorrência e duplicações. Persistir snapshots e histórico ordenado de entradas e eventos; registrar versões das regras e do catálogo para replay. Não exigir Event Sourcing, Kafka ou microsserviços na primeira versão.

## 7. Estratégia de desenvolvimento e testes

1. Especificar exemplos de cartas antes de implementar o interpretador: composição, condições, valores dinâmicos, seleção, efeitos temporários e reações.
2. Definir tipos da DSL e sua semântica em DSL.md, além das regras mínimas necessárias em RULES.md.
3. Implementar estado mínimo, operações de domínio e interpretador com pausa e retomada.
4. Implementar comandos, turnos e demais sistemas de acordo com as regras aprovadas.
5. Integrar reações e modificadores conforme a semântica for validada.
6. Integrar transporte, projeção de dados e persistência.

Testar sem infraestrutura:

- Cada operação, seletor, expressão e condição isoladamente.
- Branches condicionais e referências inexistentes ou incompatíveis.
- Pausa, serialização, retomada e rejeição de respostas inválidas.
- Interações entre cartas, cancelamento e ordem dos eventos.
- Invariantes: instâncias não duplicadas nas zonas; comandos inválidos não alteram o estado.
- Determinismo e replay, quando as entradas e versões são iguais.
- Visões e eventos não vazam informação privada.

Usar exemplos de cartas como fixtures de testes. Evitar generalizar a DSL antes de encontrar um caso real que justifique uma nova abstração.

## 8. Decisões pendentes

| Tema | Questão a resolver |
| --- | --- |
| Turno | Fases definitivas, ações permitidas e se atacar encerra o turno. |
| Energia | Funcionamento definitivo da fila cíclica, pagamento, anexação e limites. |
| Campo | Zonas, capacidade, movimentação e papel das cartas Líder. |
| Evolução | Requisitos, momento permitido e conservação de estado ou recursos. |
| Combate | Alvos legais, cálculo de dano e momento da destruição. |
| Vitória | Condições definitivas e desempates, inclusive ocorrência simultânea. |
| Reações | Prioridade, janelas, ordem, cancelamento e pagamento ou restituição de custos. |
| DSL | Tipos completos, semântica de alvos inválidos e ordem de processamento de gatilhos. |
| Modificadores | Duração, acumulação, precedência e expiração. |
| Aleatoriedade | Se será utilizada; o exemplo de moeda não é uma decisão de gameplay. |
| Persistência | Estratégia final de armazenamento, concorrência e recuperação. |

## 9. Diretrizes para implementação assistida por IA

- Consultar ARCHITECTURE.md, RULES.md e DSL.md antes de alterar o núcleo.
- Não converter exemplos de cartas ou propostas técnicas em regras oficiais.
- Quando uma regra estiver indefinida, registrar a pendência; não inventar comportamento silenciosamente.
- Propor a menor extensão necessária à DSL e criar testes para sua semântica antes de expandir o catálogo.
- Atualizar a documentação quando uma decisão arquitetural for aprovada.
- Manter a engine independente da infraestrutura e preservar compatibilidade das versões de regras e cartas.

**Princípio central:** a engine interpreta a DSL e aplica as regras do jogo; as cartas descrevem comportamentos utilizando suas operações.
