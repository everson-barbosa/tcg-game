import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { EnergyOrbs } from '../energy-orbs/energy-orbs.component.tsx';
import type { EnergyToken } from '../duel-board/duel-board.types.ts';
import { SpriteImage } from '../sprite-image/sprite-image.component.tsx';

interface CreatureSlotProps {
  id: string;
  spriteId?: string;
  collection?: string;
  alt: string;
  hp: number;
  maxHp?: number;
  energies?: readonly EnergyToken[];
  onLongPress?: () => void;
  onClick?: () => void;
  isSelectionTarget?: boolean;
}

export function CreatureSlot({
  id,
  spriteId,
  collection,
  alt,
  hp,
  maxHp = 20,
  energies,
  onLongPress,
  onClick,
  isSelectionTarget = false,
}: CreatureSlotProps) {
  const clampedHp = Math.max(0, Math.min(hp, maxHp));
  const percentage = (clampedHp / maxHp) * 100;
  const hasHighlight = Boolean(energies && energies.length > 0);
  const resolvedSpriteId = spriteId && spriteId.trim().length > 0 ? spriteId : id;
  const [failedArtworkId, setFailedArtworkId] = useState<string | null>(null);
  const artworkFailed = failedArtworkId === resolvedSpriteId;

  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const didLongPressRef = useRef(false);

  const clearPressTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPressing(false);
    startPosRef.current = null;
  };

  useEffect(() => clearPressTimer, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    didLongPressRef.current = false;
    startPosRef.current = { x: event.clientX, y: event.clientY };
    setIsPressing(true);
    timerRef.current = window.setTimeout(() => {
      setIsPressing(false);
      timerRef.current = null;
      didLongPressRef.current = true;
      onLongPress?.();
    }, 350);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!startPosRef.current) return;
    const dx = Math.abs(event.clientX - startPosRef.current.x);
    const dy = Math.abs(event.clientY - startPosRef.current.y);
    if (dx > 10 || dy > 10) clearPressTimer();
  };

  const handleClick = () => {
    if (!didLongPressRef.current) onClick?.();
    didLongPressRef.current = false;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={clearPressTimer}
      onPointerCancel={clearPressTimer}
      onPointerLeave={clearPressTimer}
      onClick={handleClick}
      onContextMenu={(event) => event.preventDefault()}
      className={`relative flex h-full w-full cursor-pointer touch-none flex-col items-center justify-center transition-transform duration-200 ${isPressing ? 'scale-95 brightness-110' : 'scale-100'} ${isSelectionTarget ? 'ring-2 ring-[#f7e7c4] ring-offset-2 ring-offset-[#120f16] drop-shadow-[0_0_16px_rgba(200,164,93,0.8)]' : ''}`}
    >
      <div
        style={{ aspectRatio: '63 / 88', width: 'min(92%, 11.8125dvh, 103px)' }}
        className={`pointer-events-none absolute top-1/2 left-1/2 z-0 h-auto -translate-x-1/2 -translate-y-1/2 overflow-hidden border bg-[#0e0b12] shadow-[0_6px_14px_rgba(0,0,0,0.95)] ${hasHighlight ? 'border-[#c8a45d]/85 shadow-[0_6px_14px_rgba(0,0,0,0.95),0_0_12px_rgba(200,164,93,0.22)]' : 'border-[#c8a45d]/45'} ${clampedHp === 0 ? 'opacity-35 grayscale' : ''}`}
      >
        {!artworkFailed ? (
          <SpriteImage
            spriteId={resolvedSpriteId}
            collection={collection}
            variant="artwork"
            alt=""
            aria-hidden="true"
            onError={() => setFailedArtworkId(resolvedSpriteId)}
            className="h-full w-full object-cover object-center opacity-75 contrast-[1.08] saturate-[0.92]"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.16)_0%,_#0b090e_80%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070609]/45 via-[#070609]/15 to-[#070609]/80" />
        <div className="absolute inset-[2px] border border-[#c8a45d]/30" />
      </div>

      <div className={`relative z-10 flex h-[88%] w-full items-center justify-center ${clampedHp === 0 ? 'opacity-35 grayscale contrast-125' : ''}`}>
        <SpriteImage
          spriteId={resolvedSpriteId}
          collection={collection}
          variant="sprite"
          alt={alt}
          className="relative -mt-1 h-full max-h-full w-auto max-w-[118%] object-contain contrast-[1.08] saturate-[0.95] drop-shadow-[0_4px_0_rgba(8,7,10,0.98)] drop-shadow-[0_12px_14px_rgba(0,0,0,0.95)]"
        />
      </div>

      <div className="relative z-20 -mt-7 flex w-[92%] max-w-30 flex-col items-center">
        <div className="mb-1 flex min-h-2 w-full items-center justify-center">
          <EnergyOrbs energies={energies} maxOrbs={5} />
        </div>
        <div
          style={{ clipPath: 'polygon(7px 0, calc(100% - 7px) 0, 100% 50%, calc(100% - 7px) 100%, 7px 100%, 0 50%)' }}
          className="relative mb-[2px] flex w-full items-center justify-between border-y border-[#c8a45d]/75 bg-gradient-to-r from-[#120f14] via-[#1c171f] to-[#120f14] px-2.5 py-[2px] shadow-[0_3px_6px_rgba(0,0,0,0.95)]"
        >
          <span className="font-serif text-[clamp(0.45rem,0.92dvh,0.58rem)] font-semibold uppercase tracking-[0.22em] text-[#d6b87c]">HP</span>
          <span className="font-serif text-[clamp(0.6rem,1.28dvh,0.76rem)] font-bold leading-none tracking-tight text-[#f7e7c4] tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,1)]">
            {clampedHp}<span className="font-normal text-[#9c8c74]">/{maxHp}</span>
          </span>
        </div>
        <div className="relative flex h-2 w-full items-center border border-[#c8a45d]/80 bg-[#09080b] p-[1.5px] shadow-[0_3px_6px_rgba(0,0,0,0.95)]">
          <div className="relative h-full w-full overflow-hidden bg-[#17131a]">
            <div
              className={`h-full ${percentage <= 25 ? 'bg-gradient-to-r from-[#881337] via-[#e11d48] to-[#fda4af]' : 'bg-gradient-to-r from-[#881337] via-[#be123c] to-[#e5c170]'}`}
              style={{ width: `${percentage}%` }}
            />
            <div className="pointer-events-none absolute inset-0 flex justify-evenly">
              <div className="h-full w-[1px] bg-[#09080b]/85" />
              <div className="h-full w-[1px] bg-[#09080b]/85" />
              <div className="h-full w-[1px] bg-[#09080b]/85" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
