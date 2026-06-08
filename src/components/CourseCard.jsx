import React from 'react';

const CourseCard = ({ title, description, onClick, type = 'course' }) => {
  return (
    <div 
      onClick={onClick}
      className="relative p-6 rounded-2xl glass-panel hover:border-cyan-400/50 transition-all group overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      

      
      <div className="flex items-center gap-3 mb-3 relative z-10">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-slate-800/80 border ${type === 'lab' ? 'border-red-500/30 text-red-400' : 'border-cyan-500/30 text-cyan-400'}`}>
          {type === 'lab' ? <span className="font-mono text-xl">{'>_'}</span> : <span className="text-xl">📚</span>}
        </div>
        <h3 className="text-xl font-bold text-slate-100">{title}</h3>
      </div>
      
      <p className="text-slate-400 text-sm mb-6 relative z-10 line-clamp-2">{description}</p>
      
      <button className={`w-full py-2 rounded-lg font-semibold transition-all relative z-10 border ${
        type === 'lab' 
          ? 'bg-slate-800/50 text-red-400 border-red-500/20 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]'
          : 'bg-slate-800/50 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]'
      }`}>
        {type === 'lab' ? 'ابدأ الاختراق' : 'اقرأ الدرس'}
      </button>
    </div>
  );
};

export default CourseCard;
