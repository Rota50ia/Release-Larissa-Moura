
import React from 'react';
import { Release } from '../types';

interface ReleaseCardProps {
  release: Release;
  onClick: (release: Release) => void;
}

const ReleaseCard: React.FC<ReleaseCardProps> = ({ release, onClick }) => {
  const statusColors = {
    stable: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    beta: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    draft: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    archived: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div 
      onClick={() => onClick(release)}
      className="group bg-slate-900 border border-slate-800 rounded-xl p-6 cursor-pointer hover:border-slate-600 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
            {release.name}
          </h3>
          <p className="text-sm text-slate-400 font-mono">{release.version}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[release.status]}`}>
          {release.status.toUpperCase()}
        </span>
      </div>
      
      <p className="text-slate-300 text-sm line-clamp-2 mb-4">
        {release.description}
      </p>
      
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800/50">
        <div className="flex -space-x-2">
          <div className="w-7 h-7 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">
            {release.author.charAt(0)}
          </div>
        </div>
        <span className="text-xs text-slate-500">{new Date(release.date).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default ReleaseCard;
