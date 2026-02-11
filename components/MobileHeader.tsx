export default function MobileHeader() {
  return (
    <header className="md:hidden bg-gradient-to-r from-islamic-600 to-islamic-500 text-white p-4 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🕌</span>
          <h1 className="text-lg font-bold">KUA Pecalungan</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 hover:bg-islamic-700 rounded-full transition-colors">
            <span className="text-xl">🔔</span>
          </button>
          <button className="p-2 hover:bg-islamic-700 rounded-full transition-colors">
            <span className="text-xl">👤</span>
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-1">Assalamu&apos;alaikum 👋</h2>
        <p className="text-islamic-100 text-sm">Ada yang bisa kami bantu hari ini?</p>
      </div>
    </header>
  );
}
