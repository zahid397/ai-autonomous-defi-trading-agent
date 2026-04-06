export function BlobBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="grid-bg absolute inset-0" />
      {/* Blob 1 — cyan (large) */}
      <div
        className="absolute"
        style={{
          width: 700, height: 700,
          top: "-12%", right: "-8%",
          background: "radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 70%)",
          animation: "blobMorph1 18s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />
      {/* Blob 2 — indigo */}
      <div
        className="absolute"
        style={{
          width: 550, height: 550,
          bottom: "-8%", left: "-10%",
          background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
          animation: "blobMorph2 22s ease-in-out infinite",
          filter: "blur(50px)",
        }}
      />
      {/* Blob 3 — green micro */}
      <div
        className="absolute"
        style={{
          width: 350, height: 350,
          top: "40%", left: "45%",
          background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)",
          animation: "blobMorph3 14s ease-in-out infinite",
          filter: "blur(30px)",
        }}
      />
      {/* Blob 4 — purple accent */}
      <div
        className="absolute"
        style={{
          width: 400, height: 400,
          top: "20%", left: "10%",
          background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
          animation: "blobMorph4 25s ease-in-out infinite",
          filter: "blur(45px)",
        }}
      />
      {/* Scanline */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: 2,
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.15), transparent)",
          animation: "scanline 8s linear infinite",
        }}
      />
      {/* Floating particles */}
      <div className="particle particle-1" style={{ top: "30%", left: "20%" }} />
      <div className="particle particle-2" style={{ top: "60%", left: "70%" }} />
      <div className="particle particle-3" style={{ top: "50%", left: "40%" }} />
      <div className="particle particle-1" style={{ top: "15%", left: "80%", animationDelay: "3s" }} />
      <div className="particle particle-2" style={{ top: "75%", left: "25%", animationDelay: "5s" }} />
    </div>
  );
}
