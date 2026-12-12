interface DeckPileProps {
  count: number;
  side?: 'left' | 'right';
}

export function DeckPile({ count, side = 'right' }: DeckPileProps) {
  const cardLayers = Math.max(0, count - 1);
  const deckDepth = Math.min(32, Math.max(10, count * 0.9));
  const deckRotation = side === 'left' ? 'rotateX(12deg) rotateY(24deg)' : 'rotateX(12deg) rotateY(-24deg)';
  const sideTransform = side === 'left' ? 'rotateY(-90deg)' : 'rotateY(90deg)';

  return (
    <div aria-label={`${count} cartas no deck`} style={{ aspectRatio: '63 / 88' }} className="relative h-[38%] max-h-28 min-h-14 w-auto aspect-[63/88] shrink-0 [perspective:420px]">
      <div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform: deckRotation }}>
        {Array.from({ length: cardLayers }).map((_, index) => (
          <div key={index} aria-hidden="true" className="pointer-events-none absolute inset-0 border border-[#5e4727] bg-[#0a080c] shadow-[0_1px_0_#050406]" style={{ transform: `translateZ(-${((index + 1) * deckDepth) / count}px)` }} />
        ))}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 h-full border border-[#4a351e] shadow-[inset_0_0_5px_rgba(0,0,0,0.75)]" style={{ left: side === 'left' ? -deckDepth : '100%', width: `${deckDepth}px`, transform: sideTransform, transformOrigin: side === 'left' ? 'right center' : 'left center', backgroundImage: 'repeating-linear-gradient(to bottom, #72522d 0, #72522d 1px, #171016 1px, #171016 2px)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute left-0 w-full border border-[#4a351e] shadow-[inset_0_0_5px_rgba(0,0,0,0.75)]" style={{ top: '100%', height: `${deckDepth}px`, transform: 'rotateX(-90deg)', transformOrigin: 'top center', backgroundImage: 'repeating-linear-gradient(to bottom, #8a6538 0, #8a6538 1px, #171016 1px, #171016 2px)' }} />
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden border border-[#c8a45d]/65 bg-gradient-to-b from-[#1a151e] to-[#0b090e] shadow-[0_4px_10px_rgba(0,0,0,0.95)]" style={{ transform: 'translateZ(1px)' }}>
          <div className="absolute inset-x-0 top-0 h-[2px] bg-[#9f1239]" />
          <div className="relative flex h-[84%] w-[80%] items-center justify-center border border-[#c8a45d]/40 bg-[#110e14]">
            <div className="h-5 w-5 rotate-45 border border-[#f7e7c4]/55 bg-[#1e1824]/60" />
            <div className="absolute h-5 w-5 border border-[#c8a45d]/40" />
            <div className="absolute h-1.5 w-1.5 rotate-45 bg-[#be123c]" />
          </div>
        </div>
      </div>
    </div>
  );
}
