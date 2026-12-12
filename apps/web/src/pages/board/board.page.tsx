import {
  DuelBoard,
  type CreatureData,
} from './components/duel-board/duel-board.component.tsx';

const INITIAL_CREATURES: CreatureData[] = [
  {
    id: 'anubis',
    spriteId: 'anubis',
    alt: 'Anubis',
    hp: 20,
    maxHp: 20,
    energies: ['yellow', 'yellow'],
    col: 2,
    row: 1,
  },
  {
    id: 'mud-monster-left',
    spriteId: 'mud-monster',
    alt: 'Mud Monster',
    hp: 14,
    maxHp: 20,
    energies: ['green', 'green'],
    col: 1,
    row: 2,
  },
  {
    id: 'mud-monster-center',
    spriteId: 'mud-monster',
    alt: 'Mud Monster (Mid)',
    hp: 14,
    maxHp: 20,
    energies: ['blue'],
    col: 2,
    row: 2,
  },
  {
    id: 'desert-scorpion',
    spriteId: 'desert-scorpion',
    alt: 'Desert Scorpion',
    hp: 12,
    maxHp: 20,
    energies: ['purple'],
    col: 3,
    row: 2,
  },
  {
    id: 'sand-dragon',
    spriteId: 'sand-dragon',
    alt: 'Sand Dragon',
    hp: 18,
    maxHp: 20,
    energies: ['red', 'red', 'colorless'],
    col: 2,
    row: 3,
  },
  {
    id: 'priestess-of-kemet',
    spriteId: 'priestess-of-kemet',
    alt: 'Priestess of Kemet',
    hp: 16,
    maxHp: 20,
    energies: ['colorless', 'colorless'],
    col: 2,
    row: 4,
  },
];

export function BoardPage() {
  return (
    <DuelBoard
      fullScreen
      creatures={INITIAL_CREATURES}
      opponentHandCount={4}
      playerHandCount={5}
      opponentDeckCount={24}
      opponentTrashCount={3}
      playerDeckCount={26}
      playerTrashCount={2}
    />
  );
}
