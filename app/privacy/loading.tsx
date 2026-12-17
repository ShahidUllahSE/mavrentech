export default function PrivacyLoading() {
  return (
    <div className="h-screen w-full bg-[#050814] text-white flex items-center justify-center antialiased">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        <p className="text-sm text-gray-300">Loading privacy…</p>
      </div>
    </div>
  );
}
