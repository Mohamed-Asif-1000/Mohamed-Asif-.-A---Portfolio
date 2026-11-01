export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading portfolio…</span>
      <div
        aria-hidden="true"
        className="h-10 w-10 rounded-full border-2 border-violet-600/30 border-t-violet-500 animate-spin"
      />
    </div>
  );
}
