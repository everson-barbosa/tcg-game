# TCG Game

Monorepo npm para o jogo.

- `apps/web`: cliente Vite + React.
- `apps/api`: API Nest.
- `packages/domain`: contratos declarativos de cartas, efeitos, ataques e habilidades.
- `packages/cards`: catálogo de cartas e receitas de efeitos reutilizáveis.
- `packages/engine`: resolução de efeitos e, progressivamente, regras e estado do duelo.

## Documentação

- [Cartas e regras do jogo](docs/game-rules.md)

## Desenvolvimento

```bash
npm install
npm run dev
```

O frontend abre em `http://localhost:5173`; a API responde em
`http://localhost:3001/api/health`.

## Comandos

```bash
npm run build
npm run lint
npm test
```
