import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "execute" | "small";
  className?: string;
  disabled?: boolean;
}

export function GlowButton({ children, onClick, variant = "primary", className = "", disabled }: GlowButtonProps) {
  const base = "font-orbitron font-bold tracking-[0.1em] rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50";

  const variants = {
    primary: `${base} px-6 py-3 text-sm bg-gradient-to-r from-electric-blue to-cyan text-page shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_50px_rgba(0,229,255,0.6)] hover:scale-[1.01] active:scale-[0.99]`,
    execute: `${base} w-full h-[52px] text-sm bg-gradient-to-r from-electric-blue via-cyan to-neon-green text-page shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_50px_rgba(0,229,255,0.6)] hover:scale-[1.01] active:scale-[0.99]`,
    small: `${base} px-4 py-2 text-xs bg-gradient-to-r from-electric-blue to-cyan text-page shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_40px_rgba(0,229,255,0.5)]`,
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${variants[variant]} ${className}`}
      style={{ backgroundSize: "300% 100%", animation: variant === "execute" ? "gradientShift 3s linear infinite" : undefined }}>
      {children}
    </button>
  );
}
