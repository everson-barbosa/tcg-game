import type { EnergyToken } from '../duel-board/duel-board.types.ts';

function getEnergyOrbClass(color?: EnergyToken): string {
  switch (color) {
    case 'red':
      return 'border-[#fde68a] bg-gradient-to-br from-[#fb7185] via-[#be123c] to-[#4c0519] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(244,63,94,0.65)]';
    case 'purple':
      return 'border-[#fde68a] bg-gradient-to-br from-[#d8b4fe] via-[#7e22ce] to-[#3b0764] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(168,85,247,0.65)]';
    case 'green':
      return 'border-[#fde68a] bg-gradient-to-br from-[#4ade80] via-[#15803d] to-[#052e16] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(34,197,94,0.65)]';
    case 'blue':
      return 'border-[#fde68a] bg-gradient-to-br from-[#60a5fa] via-[#1d4ed8] to-[#172554] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(59,130,246,0.65)]';
    case 'yellow':
      return 'border-[#fde68a] bg-gradient-to-br from-[#fde047] via-[#ca8a04] to-[#713f12] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(250,204,21,0.7)]';
    default:
      return 'border-[#fde68a] bg-gradient-to-br from-[#ffffff] via-[#e2e8f0] to-[#64748b] shadow-[0_0_0_1.5px_rgba(5,4,7,0.95),0_0_6px_rgba(226,232,240,0.6)]';
  }
}

interface EnergyOrbsProps {
  energies?: readonly EnergyToken[];
  maxOrbs?: number;
}

export function EnergyOrbs({ energies, maxOrbs = 5 }: EnergyOrbsProps) {
  const visibleEnergies = energies ? energies.slice(0, maxOrbs) : [];

  if (visibleEnergies.length === 0) return null;

  return (
    <div className="relative z-30 flex w-fit items-center justify-center gap-1.5 rounded-full bg-[#070609]/80 px-2 py-[2px] shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
      {visibleEnergies.map((color, index) => (
        <span
          key={index}
          style={{ animationDelay: `${index * 90}ms` }}
          className={`animate-energy-orb relative flex h-2 w-2 shrink-0 items-center justify-center border ${getEnergyOrbClass(color)}`}
        />
      ))}
    </div>
  );
}
