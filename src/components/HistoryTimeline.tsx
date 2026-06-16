import clsx from 'clsx';

type Edition = {
  year: number;
  host: string;
  winner: string;
};

type HistoryTimelineProps = {
  editions: Edition[];
};

const winnerColors: Record<string, string> = {
  Brazil: 'bg-green-600',
  Germany: 'bg-gray-500',
  'West Germany': 'bg-gray-500',
  Italy: 'bg-blue-600',
  Argentina: 'bg-sky-500',
  France: 'bg-blue-800',
  Uruguay: 'bg-sky-700',
  England: 'bg-red-700',
  Spain: 'bg-red-600',
};

function getColor(winner: string): string {
  return winnerColors[winner] ?? 'bg-slate-600';
}

export default function HistoryTimeline({ editions }: HistoryTimelineProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
        🏆 World Cup History (1930–2022)
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {editions.map((ed) => (
          <div
            key={ed.year}
            className="flex flex-col gap-1 bg-slate-900/50 rounded-xl p-3 hover:bg-slate-700/40 transition-colors"
          >
            <span className="text-xs font-bold text-amber-400">{ed.year}</span>
            <div className={clsx('text-white text-xs font-semibold px-1.5 py-0.5 rounded-md inline-block', getColor(ed.winner))}>
              {ed.winner}
            </div>
            <span className="text-xs text-slate-500">Host: {ed.host}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
