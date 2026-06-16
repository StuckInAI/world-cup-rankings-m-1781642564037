import { Trophy } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 bg-amber-500 rounded-xl">
          <Trophy className="w-5 h-5 text-slate-900" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white leading-tight">World Cup Football Stats</h1>
          <p className="text-xs text-slate-400">FIFA World Cup — All Time Records (1930–2022)</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-300">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            22 Editions
          </span>
          <span className="hidden sm:flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-300">
            🌍 25 Countries
          </span>
        </div>
      </div>
    </header>
  );
}
