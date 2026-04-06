export function BlobBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="grid-bg absolute inset-0" />
      <div
        className="absolute"
        style={{
          width: 600, height: 600,
          top: "-10%", right: "-5%",
          background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
          animation: "blobMorph1 18s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute"
        style={{
          width: 500, height: 500,
          bottom: "-5%", left: "-8%",
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
          animation: "blobMorph2 22s ease-in-out infinite",
          filter: "blur(50px)",
        }}
      />
      <div
        className="absolute"
        style={{
          width: 300, height: 300,
          top: "40%", left: "45%",
          background: "radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 70%)",
          animation: "blobMorph3 14s ease-in-out infinite",
          filter: "blur(30px)",
        }}
      />
      <div
        className="absolute left-0 right-0"
        style={{
          height: 2,
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.15), transparent)",
          animation: "scanline 8s linear infinite",
        }}
      />
    </div>
  );
}
