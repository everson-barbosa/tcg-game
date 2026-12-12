import type { HandCardData } from '../duel-board/duel-board.types.ts';
import { SpriteImage } from '../sprite-image/sprite-image.component.tsx';

interface DuelHandProps {
  count: number;
  position: 'opponent' | 'player';
  cards?: readonly HandCardData[];
  selectableCardIds?: readonly string[];
  selectedCardId?: string | null;
  onCardClick?: (cardId: string) => void;
}

function PlayerHandCard({
  card,
  index,
  isSelectable,
  isSelected,
  onClick,
}: {
  readonly card: HandCardData;
  readonly index: number;
  readonly isSelectable: boolean;
  readonly isSelected: boolean;
  readonly onClick?: (cardId: string) => void;
}) {
  return (
    <button
      type="button"
      disabled={!isSelectable}
      aria-pressed={isSelected}
      aria-label={`${card.name}${isSelectable ? `, ${card.selectionLabel ?? 'selecionar'}` : ''}`}
      onClick={() => onClick?.(card.id)}
      style={{ aspectRatio: '63 / 88' }}
      className={`relative flex h-[13dvh] max-h-28 min-h-14 w-auto shrink-0 flex-col justify-between overflow-hidden border bg-[#120e16] py-1.5 font-serif text-[clamp(0.44rem,0.9dvh,0.58rem)] font-semibold uppercase tracking-[0.1em] text-[#f7e7c4] shadow-[0_5px_12px_rgba(0,0,0,0.95)] transition ${index > 0 ? '-ml-4 sm:-ml-5' : ''} ${isSelectable ? 'cursor-pointer hover:z-10 hover:-translate-y-2 hover:border-[#f7e7c4] hover:brightness-110 focus-visible:z-10 focus-visible:-translate-y-2 focus-visible:outline-2 focus-visible:outline-[#f7e7c4]' : 'cursor-not-allowed opacity-55 grayscale'} ${isSelected ? 'z-20 -translate-y-3 border-[#fff4dc] ring-2 ring-[#c8a45d] shadow-[0_0_18px_rgba(200,164,93,0.75)]' : 'border-[#c8a45d]/75'}`}
    >
      <SpriteImage
        spriteId={card.spriteId}
        collection={card.collection}
        variant="artwork"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09070c]/15 via-[#09070c]/10 to-[#09070c]/90" />
      <div className="pointer-events-none absolute inset-[3px] border border-[#c8a45d]/30" />
      <div className="pointer-events-none relative z-10 flex items-center justify-center gap-1 px-1">
        <div className="h-[1px] w-2 bg-[#c8a45d]/60" />
        <div className="h-1.5 w-1.5 rotate-45 border border-[#f7e7c4]/80 bg-[#9f1239]" />
        <div className="h-[1px] w-2 bg-[#c8a45d]/60" />
      </div>
      <span className="relative z-10 line-clamp-2 px-1 text-center leading-tight text-[#fff4dc] drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
        {card.name}
      </span>
      <span className="relative z-10 px-1 text-center text-[0.42rem] tracking-[0.16em] text-[#d6b87c]">
        Actor
      </span>
    </button>
  );
}

function CardBack({ index, isPlayer }: { readonly index: number; readonly isPlayer: boolean }) {
  return (
    <div
      style={{ aspectRatio: '63 / 88' }}
      className={`relative flex ${isPlayer ? 'h-[13dvh] max-h-28' : 'h-[12dvh] max-h-26'} min-h-14 w-auto aspect-[63/88] shrink-0 ${isPlayer ? 'flex-col justify-between border-[#c8a45d]/75 bg-gradient-to-b from-[#1d1722] via-[#120e16] to-[#09070c] py-1.5 font-serif text-[clamp(0.55rem,1.2dvh,0.7rem)] font-semibold uppercase tracking-[0.16em] text-[#f7e7c4] shadow-[0_5px_12px_rgba(0,0,0,0.95)]' : 'items-center justify-center border-[#c8a45d]/65 bg-gradient-to-b from-[#1a151e] to-[#0b090e] shadow-[0_4px_10px_rgba(0,0,0,0.95)]'} overflow-hidden border ${index > 0 ? '-ml-4 sm:-ml-5' : ''}`}
    >
      {isPlayer ? (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-[#9f1239]" />
          <div className="pointer-events-none absolute inset-[3px] border border-[#c8a45d]/30" />
          <div className="relative z-10 flex items-center gap-1"><div className="h-[1px] w-2 bg-[#c8a45d]/60" /><div className="h-1.5 w-1.5 rotate-45 border border-[#f7e7c4]/80 bg-[#9f1239]" /><div className="h-[1px] w-2 bg-[#c8a45d]/60" /></div>
          <div className="relative z-10 flex w-3/5 items-center justify-center gap-1"><div className="h-[1px] flex-1 bg-[#c8a45d]/50" /><div className="h-1 w-1 rotate-45 bg-[#f7e7c4]" /><div className="h-[1px] flex-1 bg-[#c8a45d]/50" /></div>
        </>
      ) : (
        <>
          <div className="absolute inset-x-0 top-0 h-[2px] bg-[#9f1239]" />
          <div className="relative flex h-[84%] w-[80%] items-center justify-center border border-[#c8a45d]/40 bg-[#110e14]">
            <div className="h-5 w-5 rotate-45 border border-[#f7e7c4]/55 bg-[#1e1824]/60" />
            <div className="absolute h-5 w-5 border border-[#c8a45d]/40" />
            <div className="absolute h-1.5 w-1.5 rotate-45 bg-[#be123c]" />
          </div>
        </>
      )}
    </div>
  );
}

export function DuelHand({
  count,
  position,
  cards,
  selectableCardIds = [],
  selectedCardId,
  onCardClick,
}: DuelHandProps) {
  const isPlayer = position === 'player';
  const visibleCards = isPlayer ? cards : undefined;

  return (
    <div className={`${isPlayer ? 'z-20 h-[15dvh] min-h-18' : 'z-10 h-[14dvh] min-h-16'} flex max-h-28 shrink-0 items-center justify-center px-4`}>
      <div className="flex max-w-[80vw] items-center justify-center">
        {visibleCards
          ? visibleCards.map((card, index) => (
            <PlayerHandCard
              key={card.id}
              card={card}
              index={index}
              isSelectable={selectableCardIds.includes(card.id)}
              isSelected={selectedCardId === card.id}
              onClick={onCardClick}
            />
          ))
          : Array.from({ length: count }).map((_, index) => (
            <CardBack key={index} index={index} isPlayer={isPlayer} />
          ))}
      </div>
    </div>
  );
}
