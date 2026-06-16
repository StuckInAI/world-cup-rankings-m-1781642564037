import { CountryStat, SortKey, SortOrder } from '@/types';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import clsx from 'clsx';

type StatsTableProps = {
  data: CountryStat[];
  sortKey: SortKey;
  sortOrder: SortOrder;
  onSort: (key: SortKey) => void;
  maxWins: number;
};

const columns: { key: SortKey; label: string; short: string }[] = [
  { key: 'worldCupWins', label: 'World Cup Wins', short: 'Wins' },
  { key: 'runnerUp', label: 'Runner-Up', short: '2nd' },
  { key: 'thirdPlace', label: '3rd Place', short: '3rd' },
  { key: 'appearances', label: 'Appearances', short: 'Apps' },
  { key: 'totalGoalsScored', label: 'Goals Scored', short: 'Goals' },
];

function SortIcon({ isActive, order }: { isActive: boolean; order: SortOrder }) {
  if (!isActive) return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-500" />;
  return order === 'desc'
    ? <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
    : <ChevronUp className="w-3.5 h-3.5 text-amber-400" />;
}

function getRankStyle(rank: number): string {
  if (rank === 1) return 'medal-gold';
  if (rank === 2) return 'medal-silver';
  if (rank === 3) return 'medal-bronze';
  return 'text-slate-400';
}

function getRankBg(rank: number): string {
  if (rank === 1) return 'bg-amber-500/10 border-l-2 border-amber-500';
  if (rank === 2) return 'bg-slate-700/20 border-l-2 border-slate-400';
  if (rank === 3) return 'bg-orange-900/10 border-l-2 border-orange-700';
  return '';
}

export default function StatsTable({ data, sortKey, sortOrder, onSort, maxWins }: StatsTableProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-900/60">
              <th className="text-left px-4 py-3 text-slate-400 font-semibold w-10">#</th>
              <th className="text-left px-4 py-3 text-slate-400 font-semibold">Country</th>
              <th className="px-2 py-3 text-slate-400 font-semibold text-center hidden sm:table-cell">Confederation</th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-3 py-3 text-slate-400 font-semibold cursor-pointer select-none hover:text-white transition-colors"
                  onClick={() => onSort(col.key)}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="hidden md:inline">{col.label}</span>
                    <span className="md:hidden">{col.short}</span>
                    <SortIcon isActive={sortKey === col.key} order={sortOrder} />
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-slate-400 font-semibold text-center hidden lg:table-cell">Last Win</th>
            </tr>
          </thead>
          <tbody>
            {data.map((country, idx) => {
              const rank = idx + 1;
              return (
                <tr
                  key={country.country}
                  className={clsx(
                    'border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors',
                    getRankBg(rank)
                  )}
                >
                  <td className="px-4 py-3.5">
                    <span className={clsx('font-bold text-base', getRankStyle(rank))}>{rank}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl leading-none">{country.flag}</span>
                      <div>
                        <div className="font-semibold text-white">{country.country}</div>
                        <div className="text-xs text-slate-400">{country.continent}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-2 py-3.5 text-center hidden sm:table-cell">
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
                      {country.confederation}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className={clsx(
                        'font-bold text-base',
                        country.worldCupWins > 0 ? 'text-amber-400' : 'text-slate-400'
                      )}>
                        {country.worldCupWins > 0 ? '🏆 ' + country.worldCupWins : '—'}
                      </span>
                      {country.worldCupWins > 0 && (
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full bar-fill"
                            style={{ width: `${(country.worldCupWins / maxWins) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className={clsx('font-semibold', country.runnerUp > 0 ? 'text-slate-300' : 'text-slate-600')}>
                      {country.runnerUp > 0 ? country.runnerUp : '—'}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className={clsx('font-semibold', country.thirdPlace > 0 ? 'text-orange-400' : 'text-slate-600')}>
                      {country.thirdPlace > 0 ? country.thirdPlace : '—'}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className="text-slate-300 font-medium">{country.appearances}</span>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className="text-green-400 font-medium">{country.totalGoalsScored}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center hidden lg:table-cell">
                    <span className={clsx(
                      'text-sm font-medium',
                      country.lastWin ? 'text-amber-300' : 'text-slate-600'
                    )}>
                      {country.lastWin ?? '—'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-3 border-t border-slate-700 text-xs text-slate-500">
        Showing {data.length} of {footballStats.length} countries
      </div>
    </div>
  );
}

import { footballStats } from '@/lib/data';
