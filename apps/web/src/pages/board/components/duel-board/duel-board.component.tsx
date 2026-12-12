import { useState } from 'react';
import { CreatureInspectModal } from '../creature-inspect-modal/creature-inspect-modal.component.tsx';
import { CreatureSlot } from '../creature-slot/creature-slot.component.tsx';
import { DeckPile } from '../deck-pile/deck-pile.component.tsx';
import { DuelHand } from '../duel-hand/duel-hand.component.tsx';
import { TrashPile } from '../trash-pile/trash-pile.component.tsx';
import type { CreatureData, DuelBoardProps } from './duel-board.types.ts';

/** Tabuleiro visual compartilhado pela tela principal e pelas duas perspectivas do sandbox. */
export function DuelBoard({
  creatures,
  opponentHandCount,
  playerHandCount,
  opponentDeckCount,
  opponentTrashCount,
  playerDeckCount,
  playerTrashCount,
  playerHand,
  selectablePlayerHandCardIds,
  selectedPlayerHandCardId,
  onPlayerHandCardClick,
  playerBattleSlots,
  onPlayerBattleSlotClick,
  fullScreen = false,
  className = '',
}: DuelBoardProps) {
  const [inspectedCreature, setInspectedCreature] = useState<CreatureData | null>(null);

  return (
    <div className={`${fullScreen ? 'fixed inset-0 h-[100dvh]' : 'relative h-full min-h-[680px]'} w-full overflow-hidden overscroll-none bg-[#09080b] text-[#f7e7c4] select-none ${className}`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.14)_0%,_rgba(24,18,28,0.92)_58%,_#060508_100%)]" />
        <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: 'radial-gradient(rgba(247, 231, 196, 0.22) 1px, transparent 1px)', backgroundSize: '6px 6px' }} />
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(to right, #c8a45d 1px, transparent 1px), linear-gradient(to bottom, #c8a45d 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="absolute inset-2 border border-[#c8a45d]/30 sm:inset-3">
          <div className="absolute inset-[4px] border border-[#9f1239]/25" />
          <div className="absolute -top-[1px] -left-[1px] h-6 w-6 border-t border-l border-[#f7e7c4]/75"><div className="m-1 h-2 w-2 border-t border-l border-[#c8a45d]" /></div>
          <div className="absolute -top-[1px] -right-[1px] h-6 w-6 border-t border-r border-[#f7e7c4]/55"><div className="m-1 ml-auto h-2 w-2 border-t border-r border-[#c8a45d]" /></div>
          <div className="absolute -bottom-[1px] -left-[1px] h-6 w-6 border-b border-l border-[#f7e7c4]/55"><div className="absolute bottom-1 left-1 h-2 w-2 border-b border-l border-[#c8a45d]" /></div>
          <div className="absolute -bottom-[1px] -right-[1px] h-6 w-6 border-b border-r border-[#f7e7c4]/75"><div className="absolute right-1 bottom-1 h-2 w-2 border-b border-r border-[#c8a45d]" /></div>
        </div>

        <div className="absolute top-1/2 left-1/2 h-[76dvh] w-[76dvh] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 rounded-full border border-[#c8a45d]/22" />
          <div className="absolute inset-3 rounded-full border border-dashed border-[#f7e7c4]/20" />
          <div className="absolute inset-8 rounded-full border border-[#9f1239]/25" />
          <div className="absolute inset-14 rotate-45 border border-[#c8a45d]/18" />
          <div className="absolute inset-14 border border-[#c8a45d]/18" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#c8a45d]/20 to-transparent" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#c8a45d]/20 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[600px] flex-col justify-between px-2 py-[1dvh] sm:px-4">
        <DuelHand count={opponentHandCount} position="opponent" />

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-between gap-1.5 py-[0.5dvh] sm:gap-4 sm:px-2 lg:px-8">
          <div className="flex h-full shrink-0 flex-col">
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1.2dvh] pb-[1dvh]">
              <TrashPile count={opponentTrashCount} />
              <DeckPile count={opponentDeckCount} side="left" />
            </div>
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1dvh] pt-[1dvh]" />
          </div>

          <div className="flex h-full min-h-0 flex-1 items-center justify-center [perspective:1000px]">
            <div className="relative grid h-full w-full max-w-md grid-cols-3 grid-rows-4 place-items-center gap-x-1 gap-y-[0.5dvh] [transform:rotateX(0deg)] sm:max-w-xl sm:gap-x-2">
              <div className="pointer-events-none absolute inset-x-4 top-1/2 z-0 flex -translate-y-1/2 items-center justify-center">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#c8a45d]/55 to-[#f7e7c4]/80" />
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#c8a45d]/55 to-[#f7e7c4]/80" />
              </div>
              {playerBattleSlots?.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!slot.isSelectable}
                  aria-label={slot.label}
                  onClick={() => onPlayerBattleSlotClick?.(slot.id)}
                  style={{ gridColumnStart: slot.col, gridRowStart: slot.row }}
                  className={`z-0 flex h-[78%] w-[92%] items-center justify-center border border-dashed transition ${slot.isSelectable ? 'cursor-pointer border-[#f7e7c4] bg-[#c8a45d]/15 shadow-[0_0_18px_rgba(200,164,93,0.48)] hover:bg-[#c8a45d]/30 focus-visible:outline-2 focus-visible:outline-[#f7e7c4]' : 'cursor-default border-[#c8a45d]/18 bg-[#09080b]/15'}`}
                >
                  {slot.isSelectable ? (
                    <span className="font-serif text-[clamp(0.42rem,0.9dvh,0.58rem)] font-semibold uppercase tracking-[0.16em] text-[#f7e7c4]">
                      {slot.actionLabel ?? 'Invocar aqui'}
                    </span>
                  ) : null}
                </button>
              ))}
              {creatures.map((creature) => {
                const battleSlot = playerBattleSlots?.find(
                  (slot) => slot.col === creature.col && slot.row === creature.row,
                );

                return (
                  <div key={creature.id} style={{ gridColumnStart: creature.col, gridRowStart: creature.row }} className="z-10 flex h-full w-full items-center justify-center">
                    <CreatureSlot
                      id={creature.id}
                      spriteId={creature.spriteId}
                      collection={creature.collection}
                      alt={creature.alt}
                      hp={creature.hp}
                      maxHp={creature.maxHp}
                      energies={creature.energies}
                      onLongPress={() => setInspectedCreature(creature)}
                      onClick={battleSlot?.isSelectable ? () => onPlayerBattleSlotClick?.(battleSlot.id) : undefined}
                      isSelectionTarget={battleSlot?.isSelectable}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex h-full shrink-0 flex-col">
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1dvh] pb-[1dvh]" />
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1.2dvh] pt-[1dvh]">
              <DeckPile count={playerDeckCount} side="right" />
              <TrashPile count={playerTrashCount} />
            </div>
          </div>
        </div>

        <DuelHand
          count={playerHandCount}
          position="player"
          cards={playerHand}
          selectableCardIds={selectablePlayerHandCardIds}
          selectedCardId={selectedPlayerHandCardId}
          onCardClick={onPlayerHandCardClick}
        />
      </div>

      <CreatureInspectModal creature={inspectedCreature} onClose={() => setInspectedCreature(null)} />
    </div>
  );
}

export type { BattleSlotData, CreatureData, DuelBoardProps, HandCardData } from './duel-board.types.ts';
