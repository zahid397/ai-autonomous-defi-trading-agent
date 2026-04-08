export function BlobBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Static grid */}
      <div className="grid-bg absolute inset-0" />

      {/* Blob 1 — cyan, top-right */}
      <div
        className="absolute rounded-full"
        style={{
          width: 600, height: 600,
          top: "-10%", right: "-5%",
          background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.04) 40%, transparent 70%)",
          animation: "blobDrift1 25s ease-in-out infinite",
          filter: "blur(80px)",
        }}
      />
      {/* Blob 2 — indigo, bottom-left */}
      <div
        className="absolute rounded-full"
        style={{
          width: 500, height: 500,
          bottom: "-5%", left: "-8%",
          background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, rgba(99,102,241,0.03) 40%, transparent 70%)",
          animation: "blobDrift2 30s ease-in-out infinite",
          filter: "blur(80px)",
        }}
      />
      {/* Blob 3 — purple, center */}
      <div
        className="absolute rounded-full"
        style={{
          width: 400, height: 400,
          top: "40%", left: "30%",
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 60%)",
          animation: "blobDrift3 35s ease-in-out infinite",
          filter: "blur(100px)",
        }}
      />
      {/* Scanline */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.06), transparent)",
          animation: "scanline 15s linear infinite",
        }}
      />
    </div>
  );
}
