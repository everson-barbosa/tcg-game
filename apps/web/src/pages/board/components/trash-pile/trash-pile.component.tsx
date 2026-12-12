interface TrashPileProps {
  count: number;
}

export function TrashPile({ count }: TrashPileProps) {
  return (
    <div style={{ aspectRatio: '63 / 88', clipPath: 'polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)' }} className="relative flex h-[38%] max-h-28 min-h-14 w-auto aspect-[63/88] shrink-0 flex-col items-center justify-center overflow-hidden border-y border-[#c8a45d]/70 bg-gradient-to-b from-[#1a151e] via-[#110e14] to-[#0a080c] px-1.5 text-center shadow-[0_4px_10px_rgba(0,0,0,0.95)]">
      <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(247, 231, 196, 0.22) 1px, transparent 1px)', backgroundSize: '6px 6px' }} />
      <div className="pointer-events-none absolute inset-[3px] border border-[#c8a45d]/30" />
      <div className="relative z-10 mb-1 flex items-center gap-1"><div className="h-[1px] w-2 bg-[#c8a45d]/60" /><div className="h-1.5 w-1.5 rotate-45 border border-[#f7e7c4]/80 bg-[#9f1239]" /><div className="h-[1px] w-2 bg-[#c8a45d]/60" /></div>
      <span className="relative z-10 font-serif text-[clamp(0.44rem,0.95dvh,0.56rem)] font-semibold uppercase leading-tight tracking-[0.2em] text-[#d6b87c]">Trash</span>
      <div className="relative z-10 my-1.5 flex w-4/5 items-center justify-center"><div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/75" /><div className="mx-1 h-1 w-1 rotate-45 bg-[#f7e7c4]" /><div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/75" /></div>
      <span className="relative z-10 font-serif text-[clamp(0.85rem,1.9dvh,1.08rem)] font-black leading-none text-[#f7e7c4] tabular-nums drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">{count}</span>
    </div>
  );
}
