interface HexButtonProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function HexButton({ label, active, onClick }: HexButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-orbitron font-bold text-xs tracking-wider transition-all duration-200 border ${
        active
          ? "bg-cyan/[0.12] border-cyan/30 text-cyan shadow-[0_0_16px_rgba(0,229,255,0.3)]"
          : "bg-transparent border-border text-text-muted hover:border-cyan/20 hover:text-cyan"
      }`}
    >
      {label}
    </button>
  );
}
