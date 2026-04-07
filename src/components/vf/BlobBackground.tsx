export function BlobBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="grid-bg absolute inset-0" />
      {/* Blob 1 — cyan */}
      <div
        className="absolute"
        style={{
          width: 700, height: 700,
          top: "-12%", right: "-8%",
          background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
          animation: "blobMorph1 35s ease-in-out infinite",
          filter: "blur(60px)",
        }}
      />
      {/* Blob 2 — indigo */}
      <div
        className="absolute"
        style={{
          width: 550, height: 550,
          bottom: "-8%", left: "-10%",
          background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
          animation: "blobMorph2 40s ease-in-out infinite",
          filter: "blur(60px)",
        }}
      />
      {/* Scanline — very subtle */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.08), transparent)",
          animation: "scanline 12s linear infinite",
        }}
      />
    </div>
  );
}
