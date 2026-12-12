import {
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
} from "react";

export type EnergyColor =
  | "red"
  | "purple"
  | "green"
  | "blue"
  | "yellow";

export type EnergyToken = EnergyColor | "colorless";

export interface CreatureData {
  id: string;
  spriteId?: string;
  collection?: string;
  alt: string;
  hp: number;
  maxHp: number;
  energies?: readonly (EnergyColor | "colorless")[];
  col: number;
  row: number;
}

export interface HandCardData {
  cardId: string;
  cardCollection?: string;
}

interface SpriteImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  spriteId: string;
  collection?: string;
  variant?: "sprite" | "artwork";
}

function SpriteImage({
  spriteId,
  collection = "western-continent",
  variant = "sprite",
  alt,
  className,
  ...rest
}: SpriteImageProps) {
  return (
    <img
      src={`cards/${collection}/${spriteId}/${variant}.webp`}
      alt={alt}
      draggable={false}
      className={className}
      {...rest}
    />
  );
}

interface CreatureSlotProps {
  id: string;
  spriteId?: string;
  collection?: string;
  alt: string;
  hp: number;
  maxHp?: number;
  energies?: readonly (EnergyColor | "colorless")[];
  onLongPress?: () => void;
}

function getEnergyOrbClass(color?: EnergyToken): string {
  switch (color) {
    case "red":
      return "border-[#fde68a] bg-gradient-to-br from-[#fb7185] via-[#be123c] to-[#4c0519] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(244,63,94,0.65)]";
    case "purple":
      return "border-[#fde68a] bg-gradient-to-br from-[#d8b4fe] via-[#7e22ce] to-[#3b0764] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(168,85,247,0.65)]";
    case "green":
      return "border-[#fde68a] bg-gradient-to-br from-[#4ade80] via-[#15803d] to-[#052e16] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(34,197,94,0.65)]";
    case "blue":
      return "border-[#fde68a] bg-gradient-to-br from-[#60a5fa] via-[#1d4ed8] to-[#172554] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(59,130,246,0.65)]";
    case "yellow":
      return "border-[#fde68a] bg-gradient-to-br from-[#fde047] via-[#ca8a04] to-[#713f12] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(250,204,21,0.7)]";
    default:
      return "border-[#fde68a] bg-gradient-to-br from-[#ffffff] via-[#e2e8f0] to-[#64748b] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(226,232,240,0.6)]";
  }
}

function EnergyOrbs({
  energies,
  maxOrbs = 5,
}: {
  energies?: readonly (EnergyColor | "colorless")[];
  maxOrbs?: number;
}) {
  const visibleEnergies = energies ? energies.slice(0, maxOrbs) : [];

  if (visibleEnergies.length === 0) {
    return null;
  }

  return (
    <div className="relative z-30 flex w-fit items-center justify-center gap-1.5 rounded-full bg-[#070609]/80 px-2 py-[2px] shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
      {visibleEnergies.map((color, idx) => {
        return (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 90}ms` }}
            className={`animate-energy-orb relative flex h-2 w-2 shrink-0 items-center justify-center border ${getEnergyOrbClass(
              color
            )}`}
          />
        );
      })}
    </div>
  );
}

export function InkSlot({ energy }: { energy?: EnergyColor | null }) {
  return (
    <div
      aria-label="Ink"
      className="relative flex w-14 shrink-0 flex-col items-center justify-between overflow-hidden pt-2 pb-4 sm:w-16"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-[3px]" />

      <span className="relative z-10 font-serif text-[clamp(0.42rem,0.9dvh,0.54rem)] font-semibold uppercase leading-tight tracking-[0.18em] text-[#d6b87c]">
        Ink
      </span>

      <div className="relative z-10 my-1 flex w-4/5 items-center justify-center">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/75" />
        <div className="mx-1 h-1 w-1 rotate-45 bg-[#f7e7c4]" />
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/75" />
      </div>

      <div className="relative z-10 flex h-5 w-5 items-center justify-center py-0.5">
        {energy ? (
          <span
            className={`animate-energy-orb block h-4 w-4 rotate-z-45 border shadow-[0_2px_6px_rgba(0,0,0,0.95)] ${getEnergyOrbClass(
              energy
            )}`}
          />
        ) : (
          <span className="block h-3 w-3 rotate-45 border border-dashed border-[#c8a45d]/35 bg-[#09080b]/60" />
        )}
      </div>
    </div>
  );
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
}: CreatureSlotProps) {
  const clampedHp = Math.max(0, Math.min(hp, maxHp));
  const percentage = (clampedHp / maxHp) * 100;
  const hasHighlight = Boolean(energies && energies.length > 0);

  const resolvedSpriteId =
    spriteId && spriteId.trim().length > 0 ? spriteId : id;

  const [artworkFailed, setArtworkFailed] = useState(false);

  useEffect(() => {
    setArtworkFailed(false);
  }, [resolvedSpriteId]);

  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);

  const clearPressTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPressing(false);
    startPosRef.current = null;
  };

  useEffect(() => {
    return () => clearPressTimer();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    setIsPressing(true);

    timerRef.current = window.setTimeout(() => {
      setIsPressing(false);
      timerRef.current = null;
      onLongPress?.();
    }, 350);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!startPosRef.current) return;
    const dx = Math.abs(e.clientX - startPosRef.current.x);
    const dy = Math.abs(e.clientY - startPosRef.current.y);
    if (dx > 10 || dy > 10) {
      clearPressTimer();
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={clearPressTimer}
      onPointerCancel={clearPressTimer}
      onPointerLeave={clearPressTimer}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative flex h-full w-full cursor-pointer touch-none flex-col items-center justify-center transition-transform duration-200 ${
        isPressing ? "scale-95 brightness-110" : "scale-100"
      }`}
    >
      <div
        style={{ aspectRatio: "63 / 88" }}
        className={`pointer-events-none absolute top-1/2 left-1/2 z-0 aspect-[63/88] h-[16.5dvh] max-h-36 w-auto max-w-[92%] -translate-x-1/2 -translate-y-1/2 overflow-hidden border bg-[#0e0b12] shadow-[0_6px_14px_rgba(0,0,0,0.95)] ${
          hasHighlight
            ? "border-[#c8a45d]/85 shadow-[0_6px_14px_rgba(0,0,0,0.95),0_0_12px_rgba(200,164,93,0.22)]"
            : "border-[#c8a45d]/45"
        } ${clampedHp === 0 ? "opacity-35 grayscale" : ""}`}
      >
        {!artworkFailed ? (
          <SpriteImage
            spriteId={resolvedSpriteId}
            collection={collection}
            variant="artwork"
            alt=""
            aria-hidden="true"
            onError={() => setArtworkFailed(true)}
            className="h-full w-full object-cover object-center opacity-75 contrast-[1.08] saturate-[0.92]"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.16)_0%,_#0b090e_80%)]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-[#070609]/45 via-[#070609]/15 to-[#070609]/80" />
        <div className="absolute inset-[2px] border border-[#c8a45d]/30" />
      </div>

      <div
        className={`relative z-10 flex h-[88%] w-full items-center justify-center ${
          clampedHp === 0 ? "opacity-35 grayscale contrast-125" : ""
        }`}
      >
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
          style={{
            clipPath:
              "polygon(7px 0, calc(100% - 7px) 0, 100% 50%, calc(100% - 7px) 100%, 7px 100%, 0 50%)",
          }}
          className="relative mb-[2px] flex w-full items-center justify-between border-y border-[#c8a45d]/75 bg-gradient-to-r from-[#120f14] via-[#1c171f] to-[#120f14] px-2.5 py-[2px] shadow-[0_3px_6px_rgba(0,0,0,0.95)]"
        >
          <div className="flex items-center gap-1">
            <span className="font-serif text-[clamp(0.45rem,0.92dvh,0.58rem)] font-semibold uppercase tracking-[0.22em] text-[#d6b87c]">
              HP
            </span>
          </div>

          <span className="font-serif text-[clamp(0.6rem,1.28dvh,0.76rem)] font-bold leading-none tracking-tight text-[#f7e7c4] tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,1)]">
            {clampedHp}
            <span className="font-normal text-[#9c8c74]">/{maxHp}</span>
          </span>
        </div>

        <div className="relative flex h-2 w-full items-center border border-[#c8a45d]/80 bg-[#09080b] p-[1.5px] shadow-[0_3px_6px_rgba(0,0,0,0.95)]">
          <div className="relative h-full w-full overflow-hidden bg-[#17131a]">
            <div
              className={`h-full ${
                percentage <= 25
                  ? "bg-gradient-to-r from-[#881337] via-[#e11d48] to-[#fda4af]"
                  : "bg-gradient-to-r from-[#881337] via-[#be123c] to-[#e5c170]"
              }`}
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

export function PlayerHandCard({
  cardId,
  cardCollection,
  overlap = false,
  onLongPress,
}: HandCardData & { overlap?: boolean; onLongPress?: () => void }) {
  const [artworkFailed, setArtworkFailed] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setArtworkFailed(false);
  }, [cardId, cardCollection]);

  const clearPressTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPressing(false);
    startPosRef.current = null;
  };

  useEffect(() => {
    return () => clearPressTimer();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    setIsPressing(true);

    timerRef.current = window.setTimeout(() => {
      setIsPressing(false);
      timerRef.current = null;
      onLongPress?.();
    }, 350);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!startPosRef.current) return;
    const dx = Math.abs(e.clientX - startPosRef.current.x);
    const dy = Math.abs(e.clientY - startPosRef.current.y);
    if (dx > 10 || dy > 10) {
      clearPressTimer();
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={clearPressTimer}
      onPointerCancel={clearPressTimer}
      onPointerLeave={clearPressTimer}
      onContextMenu={(e) => e.preventDefault()}
      style={{ aspectRatio: "63 / 88" }}
      className={`relative flex h-[13dvh] max-h-28 min-h-14 w-auto aspect-[63/88] shrink-0 cursor-pointer touch-none overflow-hidden border border-[#c8a45d]/85 bg-[#0e0b12] shadow-[0_6px_14px_rgba(0,0,0,0.95),0_0_10px_rgba(200,164,93,0.16)] transition-transform duration-200 ${
        overlap ? "-ml-4 sm:-ml-5" : ""
      } ${isPressing ? "-translate-y-1.5 scale-95 brightness-110" : "scale-100"}`}
    >
      {/* Artwork da Carta */}
      {!artworkFailed ? (
        <SpriteImage
          spriteId={cardId}
          collection={cardCollection}
          variant="artwork"
          alt={cardId}
          onError={() => setArtworkFailed(true)}
          className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.02]"
        />
      ) : (
        <div className="h-full w-full bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.18)_0%,_#0b090e_80%)]" />
      )}

      {/* Vinheta sutil nas bordas para destacar a moldura */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070609]/35 via-transparent to-[#070609]/55" />

      {/* Borda Estilizada Art Déco */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#be123c] to-transparent" />
      <div className="pointer-events-none absolute inset-[3px] border border-[#c8a45d]/45">
        <div className="absolute -top-[1px] -left-[1px] h-2 w-2 border-t border-l border-[#f7e7c4]/90" />
        <div className="absolute -top-[1px] -right-[1px] h-2 w-2 border-t border-r border-[#f7e7c4]/90" />
        <div className="absolute -bottom-[1px] -left-[1px] h-2 w-2 border-b border-l border-[#f7e7c4]/90" />
        <div className="absolute -bottom-[1px] -right-[1px] h-2 w-2 border-b border-r border-[#f7e7c4]/90" />
      </div>
    </div>
  );
}

function CardInspectModal({
  card,
  onClose,
}: {
  card: HandCardData | null;
  onClose: () => void;
}) {
  const [artworkFailed, setArtworkFailed] = useState(false);

  useEffect(() => {
    setArtworkFailed(false);
  }, [card?.cardId, card?.cardCollection]);

  useEffect(() => {
    if (!card) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [card, onClose]);

  if (!card) return null;

  const formattedTitle = card.cardId.replace(/-/g, " ");

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={formattedTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050407]/85 p-4 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ aspectRatio: "63 / 88" }}
        className="relative flex aspect-[63/88] h-[min(82dvh,540px)] w-auto max-w-[92vw] flex-col justify-between overflow-hidden border border-[#c8a45d]/85 bg-[#0e0b12] shadow-[0_24px_60px_rgba(0,0,0,0.98),0_0_32px_rgba(200,164,93,0.22)]"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {!artworkFailed ? (
            <SpriteImage
              spriteId={card.cardId}
              collection={card.cardCollection}
              variant="artwork"
              alt={formattedTitle}
              onError={() => setArtworkFailed(true)}
              className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.18)_0%,_#0b090e_75%)] p-8">
              <SpriteImage
                spriteId={card.cardId}
                collection={card.cardCollection}
                variant="sprite"
                alt={formattedTitle}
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
            <span className="font-serif text-xs font-semibold uppercase tracking-[0.24em] text-[#d6b87c]">
              {(card.cardCollection ?? "western-continent").replace(/-/g, " ")}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#c8a45d]/65 bg-[#120f16]/90 font-serif text-sm text-[#f7e7c4] transition hover:border-[#f7e7c4] hover:bg-[#9f1239]"
          >
            ✕
          </button>
        </div>

        <div className="relative z-20 flex flex-col items-center px-5 pb-5">
          <div className="mb-2 flex w-full items-center justify-center gap-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/80" />
            <h2 className="text-center font-serif text-xl font-bold tracking-[0.08em] text-[#f7e7c4] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
              {formattedTitle}
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CreatureInspectModal({
  creature,
  onClose,
}: {
  creature: CreatureData | null;
  onClose: () => void;
}) {
  const [artworkFailed, setArtworkFailed] = useState(false);

  useEffect(() => {
    setArtworkFailed(false);
  }, [creature?.id]);

  useEffect(() => {
    if (!creature) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [creature, onClose]);

  if (!creature) return null;

  const resolvedSpriteId =
    creature.spriteId && creature.spriteId.trim().length > 0
      ? creature.spriteId
      : creature.id;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={creature.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050407]/85 p-4 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ aspectRatio: "63 / 88" }}
        className="relative flex aspect-[63/88] h-[min(82dvh,540px)] w-auto max-w-[92vw] flex-col justify-between overflow-hidden border border-[#c8a45d]/85 bg-[#0e0b12] shadow-[0_24px_60px_rgba(0,0,0,0.98),0_0_32px_rgba(200,164,93,0.22)]"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {!artworkFailed ? (
            <SpriteImage
              spriteId={resolvedSpriteId}
              collection={creature.collection}
              variant="artwork"
              alt={creature.alt}
              onError={() => setArtworkFailed(true)}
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
            <span className="font-serif text-xs font-semibold uppercase tracking-[0.24em] text-[#d6b87c]">
              Western Continent
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#c8a45d]/65 bg-[#120f16]/90 font-serif text-sm text-[#f7e7c4] transition hover:border-[#f7e7c4] hover:bg-[#9f1239]"
          >
            ✕
          </button>
        </div>

        <div className="relative z-20 flex flex-col items-center px-5 pb-5">
          <div className="mb-2 flex w-full items-center justify-center gap-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/80" />
            <h2 className="text-center font-serif text-xl font-bold tracking-[0.08em] text-[#f7e7c4] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
              {creature.alt}
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeckPile({
  count,
  deckSide = "right",
}: {
  count: number;
  deckSide?: "left" | "right";
}) {
  const cardLayers = Math.max(0, count - 1);
  const deckDepth = Math.min(32, Math.max(10, count * 0.9));
  const deckRotation =
    deckSide === "left"
      ? "rotateX(12deg) rotateY(24deg)"
      : "rotateX(12deg) rotateY(-24deg)";
  const sideTransform =
    deckSide === "left" ? "rotateY(-90deg)" : "rotateY(90deg)";

  return (
    <div
      aria-label={`${count} cartas no deck`}
      style={{ aspectRatio: "63 / 88" }}
      className="relative h-[38%] max-h-28 min-h-14 w-auto aspect-[63/88] shrink-0 [perspective:420px]"
    >
      <div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{ transform: deckRotation }}
      >
        {Array.from({ length: cardLayers }).map((_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-[#5e4727] bg-[#0a080c] shadow-[0_1px_0_#050406]"
            style={{
              transform: `translateZ(-${((index + 1) * deckDepth) / count}px)`,
            }}
          />
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-full border border-[#4a351e] shadow-[inset_0_0_5px_rgba(0,0,0,0.75)]"
          style={{
            left: deckSide === "left" ? -deckDepth : "100%",
            width: `${deckDepth}px`,
            transform: sideTransform,
            transformOrigin:
              deckSide === "left" ? "right center" : "left center",
            backgroundImage:
              "repeating-linear-gradient(to bottom, #72522d 0, #72522d 1px, #171016 1px, #171016 2px)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 w-full border border-[#4a351e] shadow-[inset_0_0_5px_rgba(0,0,0,0.75)]"
          style={{
            top: "100%",
            height: `${deckDepth}px`,
            transform: "rotateX(-90deg)",
            transformOrigin: "top center",
            backgroundImage:
              "repeating-linear-gradient(to bottom, #8a6538 0, #8a6538 1px, #171016 1px, #171016 2px)",
          }}
        />

        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden border border-[#c8a45d]/65 bg-gradient-to-b from-[#1a151e] to-[#0b090e] shadow-[0_4px_10px_rgba(0,0,0,0.95)]"
          style={{ transform: "translateZ(1px)" }}
        >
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

export function TrashPile({ count }: { count: number }) {
  const hasCards = count > 0;

  return (
    <div
      aria-label={`${count} cartas no trash`}
      className="relative flex max-h-16 min-h-16 w-auto aspect-square shrink-0 items-center justify-center"
    >
      {/* Camadas sutis de cartas descartadas ao fundo */}
      {count > 1 && (
        <div
          aria-hidden="true"
          style={{
            clipPath:
              "polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)",
          }}
          className="pointer-events-none absolute inset-0 -translate-x-[3px] translate-y-[3px] -rotate-3 border border-[#7f1d1d]/55 bg-[#09070b]/90 shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
        />
      )}

      {hasCards && (
        <div
          aria-hidden="true"
          style={{
            clipPath:
              "polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)",
          }}
          className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[2px] rotate-2 border border-[#c8a45d]/35 bg-[#0e0a10]/95 shadow-[0_4px_10px_rgba(0,0,0,0.95)]"
        />
      )}

      {/* Relicário / Zona de Descarte */}
      <div
        style={{
          clipPath:
            "polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)",
        }}
        className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden border-y px-1.5 py-1.5 text-center transition-colors duration-200 ${
          hasCards
            ? "border-[#c8a45d]/80 bg-gradient-to-b from-[#1d1118] via-[#120c13] to-[#080609] shadow-[0_6px_14px_rgba(0,0,0,0.95),inset_0_0_12px_rgba(159,18,57,0.22)]"
            : "border-[#c8a45d]/40 bg-gradient-to-b from-[#131016] via-[#0d0a10] to-[#070609] opacity-80 shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
        }`}
      >

        {/* Textura pontilhada em chiaroscuro */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(247, 231, 196, 0.24) 1px, transparent 1px)",
            backgroundSize: "6px 6px",
          }}
        />

        {/* Moldura interna Art Déco */}
        <div
          className={`pointer-events-none absolute inset-[3px] border ${
            hasCards ? "border-[#c8a45d]/35" : "border-[#c8a45d]/15"
          }`}
        />

        <span
          className={`relative z-10 font-serif text-[clamp(0.44rem,0.95dvh,0.56rem)] font-semibold uppercase leading-tight tracking-[0.2em] ${
            hasCards ? "text-[#e5c486]" : "text-[#a89572]/70"
          }`}
        >
          Trash
        </span>

        {/* Divisor com emblema de cinzas/lacre */}
        <div className="relative z-10 my-0.5 flex w-4/5 items-center justify-center">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a45d]/70" />
          <span
            className={`mx-1 block h-1.5 w-1.5 rotate-45 border ${
              hasCards
                ? "border-[#fda4af]/70 bg-[#9f1239]"
                : "border-[#c8a45d]/35 bg-transparent"
            }`}
          />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a45d]/70" />
        </div>

        <span
          className={`relative z-10 font-serif text-[clamp(0.85rem,1.9dvh,1.08rem)] font-black leading-none tabular-nums drop-shadow-[0_2px_3px_rgba(0,0,0,1)] ${
            hasCards ? "text-[#f7e7c4]" : "text-[#9c8c74]/75"
          }`}
        >
          {count}
        </span>
      </div>
    </div>
  );
}

const INITIAL_CREATURES: CreatureData[] = [
  {
    id: "anubis",
    spriteId: "anubis",
    alt: "Anubis",
    hp: 20,
    maxHp: 20,
    energies: ["yellow", "yellow"],
    col: 2,
    row: 1,
  },
  {
    id: "mud-monster-left",
    spriteId: "mud-monster",
    alt: "Mud Monster",
    hp: 14,
    maxHp: 20,
    energies: ["green", "green"],
    col: 1,
    row: 2,
  },
  {
    id: "mud-monster-center",
    spriteId: "mud-monster",
    alt: "Mud Monster (Mid)",
    hp: 14,
    maxHp: 20,
    energies: ["blue"],
    col: 2,
    row: 2,
  },
  {
    id: "desert-scorpion",
    spriteId: "desert-scorpion",
    alt: "Desert Scorpion",
    hp: 12,
    maxHp: 20,
    energies: ["purple"],
    col: 3,
    row: 2,
  },
  {
    id: "sand-dragon",
    spriteId: "sand-dragon",
    alt: "Sand Dragon",
    hp: 18,
    maxHp: 20,
    energies: ["red", "red", "colorless", "colorless", "colorless"],
    col: 2,
    row: 3,
  },
  {
    id: "priestess-of-kemet",
    spriteId: "priestess-of-kemet",
    alt: "Priestess of Kemet",
    hp: 16,
    maxHp: 20,
    energies: ["colorless", "colorless"],
    col: 2,
    row: 4,
  },
];

const INITIAL_PLAYER_HAND: HandCardData[] = [
  { cardId: "anubis", cardCollection: "western-continent" },
  { cardId: "mud-monster", cardCollection: "western-continent" },
  { cardId: "desert-scorpion", cardCollection: "western-continent" },
  { cardId: "sand-dragon", cardCollection: "western-continent" },
  { cardId: "priestess-of-kemet", cardCollection: "western-continent" },
];

export interface DuelBoardProps {
  creatures: readonly CreatureData[];
  opponentHandCount: number;
  playerHand: readonly HandCardData[];
  opponentDeckCount: number;
  opponentTrashCount: number;
  playerDeckCount: number;
  playerTrashCount: number;
  opponentInk?: EnergyColor | null;
  playerInk?: EnergyColor | null;
  fullScreen?: boolean;
  className?: string;
}

/** Tabuleiro visual compartilhado pela tela principal e pelas duas perspectivas do sandbox. */
export function DuelBoard({
  creatures,
  opponentHandCount,
  playerHand,
  opponentDeckCount,
  opponentTrashCount,
  playerDeckCount,
  playerTrashCount,
  opponentInk,
  playerInk,
  fullScreen = false,
  className = "",
}: DuelBoardProps) {
  const [inspectedCreature, setInspectedCreature] =
    useState<CreatureData | null>(null);
  const [inspectedHandCard, setInspectedHandCard] =
    useState<HandCardData | null>(null);

  return (
    <div
      className={`${
        fullScreen ? "fixed inset-0 h-[100dvh]" : "relative h-full min-h-[680px]"
      } w-full overflow-hidden overscroll-none bg-[#09080b] text-[#f7e7c4] select-none ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(200,164,93,0.14)_0%,_rgba(24,18,28,0.92)_58%,_#060508_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(247, 231, 196, 0.22) 1px, transparent 1px)",
            backgroundSize: "6px 6px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #c8a45d 1px, transparent 1px), linear-gradient(to bottom, #c8a45d 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="absolute inset-2 border border-[#c8a45d]/30 sm:inset-3">
          <div className="absolute inset-[4px] border border-[#9f1239]/25" />
          <div className="absolute -top-[1px] -left-[1px] h-6 w-6 border-t border-l border-[#f7e7c4]/75">
            <div className="m-1 h-2 w-2 border-t border-l border-[#c8a45d]" />
          </div>
          <div className="absolute -top-[1px] -right-[1px] h-6 w-6 border-t border-r border-[#f7e7c4]/55">
            <div className="m-1 ml-auto h-2 w-2 border-t border-r border-[#c8a45d]" />
          </div>
          <div className="absolute -bottom-[1px] -left-[1px] h-6 w-6 border-b border-l border-[#f7e7c4]/55">
            <div className="absolute bottom-1 left-1 h-2 w-2 border-b border-l border-[#c8a45d]" />
          </div>
          <div className="absolute -bottom-[1px] -right-[1px] h-6 w-6 border-b border-r border-[#f7e7c4]/75">
            <div className="absolute right-1 bottom-1 h-2 w-2 border-b border-r border-[#c8a45d]" />
          </div>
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
        {/* Mão do Adversário (Topo) */}
        <div className="z-10 flex h-[14dvh] min-h-16 max-h-28 shrink-0 items-center justify-center px-4">
          <div className="flex max-w-[80vw] items-center justify-center">
            {Array.from({ length: opponentHandCount }).map((_, idx) => {
              return (
                <div
                  key={idx}
                  style={{ aspectRatio: "63 / 88" }}
                  className={`relative flex h-[12dvh] max-h-26 min-h-14 w-auto aspect-[63/88] shrink-0 items-center justify-center overflow-hidden border border-[#c8a45d]/65 bg-gradient-to-b from-[#1a151e] to-[#0b090e] shadow-[0_4px_10px_rgba(0,0,0,0.95)] ${
                    idx > 0 ? "-ml-4 sm:-ml-5" : ""
                  }`}
                >
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-[#9f1239]" />
                  <div className="relative flex h-[84%] w-[80%] items-center justify-center border border-[#c8a45d]/40 bg-[#110e14]">
                    <div className="h-5 w-5 rotate-45 border border-[#f7e7c4]/55 bg-[#1e1824]/60" />
                    <div className="absolute h-5 w-5 border border-[#c8a45d]/40" />
                    <div className="absolute h-1.5 w-1.5 rotate-45 bg-[#be123c]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Área Central */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-between gap-1.5 py-[0.5dvh] sm:gap-4 sm:px-2 lg:px-8">
          {/* Esquerda: Oponente */}
          <div className="flex h-full shrink-0 flex-col">
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1.2dvh] pb-[1dvh]">
              <InkSlot energy={opponentInk} />
              <DeckPile count={opponentDeckCount} deckSide="left" />
              <TrashPile count={opponentTrashCount} />
            </div>
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1dvh] pt-[1dvh]" />
          </div>

          {/* Centro: Tabuleiro Compacto em 3x4 */}
          <div className="flex h-full min-h-0 flex-1 items-center justify-center [perspective:1000px]">
            <div className="relative grid h-full w-full max-w-md grid-cols-3 grid-rows-4 place-items-center gap-x-1 gap-y-[0.5dvh] [transform:rotateX(0deg)] sm:max-w-xl sm:gap-x-2">
              <div className="pointer-events-none absolute inset-x-4 top-1/2 z-0 flex -translate-y-1/2 items-center justify-center">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#c8a45d]/55 to-[#f7e7c4]/80" />
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#c8a45d]/55 to-[#f7e7c4]/80" />
              </div>

              {creatures.map((creature) => (
                <div
                  key={creature.id}
                  style={{
                    gridColumnStart: creature.col,
                    gridRowStart: creature.row,
                  }}
                  className="flex h-full w-full items-center justify-center"
                >
                  <CreatureSlot
                    id={creature.id}
                    spriteId={creature.spriteId}
                    collection={creature.collection}
                    alt={creature.alt}
                    hp={creature.hp}
                    maxHp={creature.maxHp}
                    energies={creature.energies}
                    onLongPress={() => setInspectedCreature(creature)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Direita: Seu Lado */}
          <div className="flex h-full shrink-0 flex-col">
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1dvh] pb-[1dvh]" />
            <div className="flex h-1/2 flex-col items-center justify-center gap-[1.2dvh] pt-[1dvh]">
              <TrashPile count={playerTrashCount} />
              <DeckPile count={playerDeckCount} deckSide="right" />
              <InkSlot energy={playerInk} />
            </div>
          </div>
        </div>

        {/* Sua Mão (Base) */}
        <div className="z-20 flex h-[15dvh] min-h-18 max-h-28 shrink-0 items-center justify-center px-4">
          <div className="flex max-w-[80vw] items-center justify-center">
            {playerHand.map((card, idx) => (
              <PlayerHandCard
                key={`${card.cardCollection ?? "western-continent"}-${card.cardId}-${idx}`}
                cardId={card.cardId}
                cardCollection={card.cardCollection}
                overlap={idx > 0}
                onLongPress={() => setInspectedHandCard(card)}
              />
            ))}
          </div>
        </div>
      </div>

      <CreatureInspectModal
        creature={inspectedCreature}
        onClose={() => setInspectedCreature(null)}
      />

      <CardInspectModal
        card={inspectedHandCard}
        onClose={() => setInspectedHandCard(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <DuelBoard
      fullScreen
      creatures={INITIAL_CREATURES}
      opponentHandCount={4}
      playerHand={INITIAL_PLAYER_HAND}
      opponentDeckCount={24}
      opponentTrashCount={0}
      playerDeckCount={26}
      playerTrashCount={2}
      opponentInk={null}
      playerInk="red"
    />
  );
}