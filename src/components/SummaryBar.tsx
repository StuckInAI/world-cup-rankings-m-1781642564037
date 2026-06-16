import { CountryStat } from '@/types';
import { Trophy, Globe, Star, Target } from 'lucide-react';

type SummaryBarProps = {
  stats: CountryStat[];
};

export default function SummaryBar({ stats }: SummaryBarProps) {
  const totalAppearances = stats.reduce((s, c) => s + c.appearances, 0);
  const totalGoals = stats.reduce((s, c) => s + c.totalGoalsScored, 0);
  const topCountry = stats.reduce((a, b) => (a.worldCupWins >= b.worldCupWins ? a : b));
  const confCount = new Set(stats.map((c) => c.confederation)).size;

  const items = [
    {
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      label: 'Most Titles',
      value: `${topCountry.flag} ${topCountry.country}`,
      sub: `${topCountry.worldCupWins} titles`,
    },
    {
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      label: 'Confederations',
      value: confCount.toString(),
      sub: 'represented',
    },
    {
      icon: <Star className="w-5 h-5 text-purple-400" />,
      label: 'Total Appearances',
      value: totalAppearances.toString(),
      sub: 'across 22 editions',
    },
    {
      icon: <Target className="w-5 h-5 text-green-400" />,
      label: 'Goals Tracked',
      value: totalGoals.toLocaleString(),
      sub: 'total goals scored',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex flex-col gap-2"
        >
          <div className="flex items-center gap-2">
            {item.icon}
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">{item.label}</span>
          </div>
          <div className="text-xl font-bold text-white">{item.value}</div>
          <div className="text-xs text-slate-400">{item.sub}</div>
        </div>
      ))}
    </div>
  );
}
