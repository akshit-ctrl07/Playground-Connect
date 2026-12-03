export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl animate-spin inline-block mb-3">🛝</div>
        <p className="text-slate-400 font-semibold text-sm">Loading...</p>
      </div>
    </div>
  );
}
