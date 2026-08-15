export default function ScanLine() {
  return (
    <>
      <div
        className="fixed top-0 left-0 w-full h-[2px] z-50 animate-scan-line pointer-events-none"
        style={{ background: "rgba(0, 210, 255, 0.06)" }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-40 pointer-events-none noise-overlay"
        style={{ opacity: 0.025 }}
        aria-hidden="true"
      />
    </>
  );
}
