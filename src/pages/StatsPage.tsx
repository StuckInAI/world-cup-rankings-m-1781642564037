import { useState, useMemo } from 'react';
import { footballStats, worldCupEditions } from '@/lib/data';
import { CountryStat, SortKey, SortOrder } from '@/types';
import Header from '@/components/Header';
import StatsTable from '@/components/StatsTable';
import CountryCard from '@/components/CountryCard';
import SummaryBar from '@/components/SummaryBar';
import HistoryTimeline from '@/components/HistoryTimeline';

export default function StatsPage() {
  const [sortKey, setSortKey] = useState<SortKey>('worldCupWins');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [view, setView] = useState<'table' | 'cards'>('table');
  const [search, setSearch] = useState('');
  const [confFilter, setConfFilter] = useState('All');
  const [showTimeline, setShowTimeline] = useState(false);

  const confederations = useMemo(() => {
    const all = footballStats.map((c) => c.confederation);
    return ['All', ...Array.from(new Set(all))];
  }, []);

  const sorted = useMemo(() => {
    let filtered = footballStats.filter((c) => {
      const matchSearch = c.country.toLowerCase().includes(search.toLowerCase());
      const matchConf = confFilter === 'All' || c.confederation === confFilter;
      return matchSearch && matchConf;
    });
    return filtered.sort((a: CountryStat, b: CountryStat) => {
      const aVal = a[sortKey] as number;
      const bVal = b[sortKey] as number;
      return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
    });
  }, [sortKey, sortOrder, search, confFilter]);

  const maxWins = Math.max(...footballStats.map((c) => c.worldCupWins));

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SummaryBar stats={footballStats} />

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 mt-8">
          <input
            type="text"
            placeholder="Search country..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
          />
          <select
            value={confFilter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setConfFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            {confederations.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setView('table')}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                view === 'table'
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setView('cards')}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                view === 'cards'
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setShowTimeline(!showTimeline)}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                showTimeline
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              History
            </button>
          </div>
        </div>

        {showTimeline && (
          <div className="mb-8">
            <HistoryTimeline editions={worldCupEditions} />
          </div>
        )}

        {view === 'table' ? (
          <StatsTable
            data={sorted}
            sortKey={sortKey}
            sortOrder={sortOrder}
            onSort={handleSort}
            maxWins={maxWins}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((country, idx) => (
              <CountryCard key={country.country} country={country} rank={idx + 1} maxWins={maxWins} />
            ))}
          </div>
        )}

        <p className="text-center text-slate-500 text-sm mt-10 mb-4">
          Data includes FIFA World Cup editions 1930–2022 · Germany stats combined from West Germany era
        </p>
      </main>
    </div>
  );
}
