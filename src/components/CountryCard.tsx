import { CountryStat } from '@/types';
import clsx from 'clsx';
import { Trophy, Star, Target, Calendar } from 'lucide-react';

type CountryCardProps = {
  country: CountryStat;
  rank: number;
  maxWins: number;
};

function getMedalColor(rank: number): string {
  if (rank === 1) return 'border-amber-500 shadow-amber-500/20';
  if (rank === 2) return 'border-slate-400 shadow-slate-400/10';
  if (rank === 3) return 'border-orange-700 shadow-orange-700/10';
  return 'border-slate-700';
}

function getRankLabel(rank: number): string {
  if (rank === 1) return 'medal-gold';
  if (rank === 2) return 'medal-silver';
  if (rank === 3) return 'medal-bronze';
  return 'text-slate-400';
}

export default function CountryCard({ country, rank, maxWins }: CountryCardProps) {
  const pct = maxWins > 0 ? (country.worldCupWins / maxWins) * 100 : 0;

  return (
    <div
      className={clsx(
        'country-card bg-slate-800 border-2 rounded-2xl p-5 shadow-lg flex flex-col gap-4',
        getMedalColor(rank)
      )}
    >
      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl leading-none">{country.flag}</span>
          <div>
            <h3 className="font-bold text-white text-base leading-tight">{country.country}</h3>
            <p className="text-xs text-slate-400">{country.confederation}</p>
          </div>
        </div>
        <span className={clsx('text-2xl font-black', getRankLabel(rank))}>#{rank}</span>
      </div>

      {/* Wins highlight */}
      <div className="bg-slate-900/60 rounded-xl p-3 flex items-center gap-3">
        <Trophy className={clsx('w-6 h-6 flex-shrink-0', country.worldCupWins > 0 ? 'text-amber-400' : 'text-slate-600')} />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-400">World Cup Titles</span>
            <span className={clsx('font-bold text-lg', country.worldCupWins > 0 ? 'text-amber-400' : 'text-slate-500')}>
              {country.worldCupWins}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-slate-900/40 rounded-xl p-2.5 flex items-center gap-2">
          <Star className="w-4 h-4 text-slate-400" />
          <div>
            <div className="text-xs text-slate-500">Runner-Up</div>
            <div className="text-sm font-bold text-slate-200">{country.runnerUp}</div>
          </div>
        </div>
        <div className="bg-slate-900/40 rounded-xl p-2.5 flex items-center gap-2">
          <Star className="w-4 h-4 text-orange-500" />
          <div>
            <div className="text-xs text-slate-500">3rd Place</div>
            <div className="text-sm font-bold text-slate-200">{country.thirdPlace}</div>
          </div>
        </div>
        <div className="bg-slate-900/40 rounded-xl p-2.5 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-blue-400" />
          <div>
            <div className="text-xs text-slate-500">Appearances</div>
            <div className="text-sm font-bold text-slate-200">{country.appearances}</div>
          </div>
        </div>
        <div className="bg-slate-900/40 rounded-xl p-2.5 flex items-center gap-2">
          <Target className="w-4 h-4 text-green-400" />
          <div>
            <div className="text-xs text-slate-500">Goals</div>
            <div className="text-sm font-bold text-slate-200">{country.totalGoalsScored}</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between text-xs text-slate-500 pt-1 border-t border-slate-700">
        <span>First: {country.firstAppearance}</span>
        <span>Last Title: {country.lastWin ?? '—'}</span>
      </div>
    </div>
  );
}
