export type EnergyColor = 'red' | 'purple' | 'green' | 'blue' | 'yellow';

export type EnergyToken = EnergyColor | 'colorless';

export interface CreatureData {
  id: string;
  spriteId?: string;
  collection?: string;
  alt: string;
  hp: number;
  maxHp: number;
  energies?: readonly EnergyToken[];
  col: number;
  row: number;
}

/** Carta da mão do jogador. O board não depende dos tipos do sandbox. */
export interface HandCardData {
  id: string;
  spriteId: string;
  collection?: string;
  name: string;
  selectionLabel?: string;
}

/** Uma posição interativa do campo, usada pelos fluxos de seleção de cartas. */
export interface BattleSlotData {
  id: string;
  col: number;
  row: number;
  label: string;
  actionLabel?: string;
  isSelectable?: boolean;
}

export interface DuelBoardProps {
  creatures: readonly CreatureData[];
  opponentHandCount: number;
  playerHandCount: number;
  opponentDeckCount: number;
  opponentTrashCount: number;
  playerDeckCount: number;
  playerTrashCount: number;
  playerHand?: readonly HandCardData[];
  selectablePlayerHandCardIds?: readonly string[];
  selectedPlayerHandCardId?: string | null;
  onPlayerHandCardClick?: (cardId: string) => void;
  playerBattleSlots?: readonly BattleSlotData[];
  onPlayerBattleSlotClick?: (slotId: string) => void;
  fullScreen?: boolean;
  className?: string;
}
