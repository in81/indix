import React from 'react';
import { LayoutDashboard, TerminalSquare } from 'lucide-react';
import AdBanner from './AdBanner';

const Sidebar = ({ currentView, setView }) => {
  return (
    <aside className="w-64 h-screen glass-panel border-l-0 border-y-0 border-r border-cyan-500/30 text-white flex flex-col fixed right-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 border-b border-cyan-500/30">
        <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
        <h1 className="text-xl font-bold tracking-wider text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">CyberEdu</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2 mt-4">
        <button 
          onClick={() => setView('dashboard')}
          className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
            currentView === 'dashboard' 
              ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/50 shadow-[inset_0_0_10px_rgba(34,211,238,0.2)]' 
              : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
          }`}
        >
          <LayoutDashboard size={20} /> لوحة التحكم
        </button>
        
        <button 
          onClick={() => setView('labs')}
          className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
            currentView === 'labs' 
              ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/50 shadow-[inset_0_0_10px_rgba(34,211,238,0.2)]' 
              : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
          }`}
        >
          <TerminalSquare size={20} /> المختبرات العملية
        </button>
        

      </nav>
      
      <div className="px-4">
        <AdBanner />
      </div>
      
      <div className="p-4 border-t border-cyan-500/30 text-sm text-slate-500 text-center">
        v1.0.0-MVP
      </div>
    </aside>
  );
};

export default Sidebar;
