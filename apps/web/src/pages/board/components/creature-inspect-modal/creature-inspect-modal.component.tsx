import { useCallback, useEffect, useState } from 'react';
import type { CreatureData } from '../duel-board/duel-board.types.ts';
import { SpriteImage } from '../sprite-image/sprite-image.component.tsx';

interface CreatureInspectModalProps {
  creature: CreatureData | null;
  onClose: () => void;
}

export function CreatureInspectModal({ creature, onClose }: CreatureInspectModalProps) {
  const [failedArtworkId, setFailedArtworkId] = useState<string | null>(null);
  const artworkFailed = failedArtworkId === creature?.id;
  const handleClose = useCallback(() => {
    setFailedArtworkId(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!creature) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [creature, handleClose]);

  if (!creature) return null;

  const resolvedSpriteId = creature.spriteId && creature.spriteId.trim().length > 0
    ? creature.spriteId
    : creature.id;

  return (
    <div
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={creature.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050407]/85 p-4 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{ aspectRatio: '63 / 88' }}
        className="relative flex aspect-[63/88] h-[min(82dvh,540px)] w-auto max-w-[92vw] flex-col justify-between overflow-hidden border border-[#c8a45d]/85 bg-[#0e0b12] shadow-[0_24px_60px_rgba(0,0,0,0.98),0_0_32px_rgba(200,164,93,0.22)]"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {!artworkFailed ? (
            <SpriteImage
              spriteId={resolvedSpriteId}
              collection={creature.collection}
              variant="artwork"
              alt={creature.alt}
              onError={() => setFailedArtworkId(creature.id)}
              className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.18)_0%,_#0b090e_75%)] p-8">
              <SpriteImage
                spriteId={resolvedSpriteId}
                collection={creature.collection}
                variant="sprite"
                alt={creature.alt}
                className="h-4/5 w-4/5 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.95)]"
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070609]/85 via-transparent to-[#070609]/95" />
          <div className="absolute inset-0 shadow-[inset_0_0_38px_rgba(0,0,0,0.85)]" />
        </div>

        <div className="pointer-events-none absolute inset-2 z-10 border border-[#c8a45d]/45">
          <div className="absolute -top-[1px] -left-[1px] h-4 w-4 border-t-2 border-l-2 border-[#f7e7c4]" />
          <div className="absolute -top-[1px] -right-[1px] h-4 w-4 border-t-2 border-r-2 border-[#f7e7c4]" />
          <div className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-[#f7e7c4]" />
          <div className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-[#f7e7c4]" />
        </div>

        <div className="relative z-20 flex items-center justify-between px-5 pt-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 border border-[#f7e7c4] bg-[#be123c]" />
            <span className="font-serif text-xs font-semibold uppercase tracking-[0.24em] text-[#d6b87c]">Western Continent</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar"
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#c8a45d]/65 bg-[#120f16]/90 font-serif text-sm text-[#f7e7c4] transition hover:border-[#f7e7c4] hover:bg-[#9f1239]"
          >
            ✕
          </button>
        </div>

        <div className="relative z-20 flex flex-col items-center px-5 pb-5">
          <div className="mb-2 flex w-full items-center justify-center gap-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/80" />
            <h2 className="text-center font-serif text-xl font-bold tracking-[0.08em] text-[#f7e7c4] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">{creature.alt}</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
