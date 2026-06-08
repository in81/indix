import React from 'react';

const AdBanner = () => {
  return (
    <div className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-4 flex flex-col items-center justify-center my-4 overflow-hidden relative group">
      <div className="absolute top-0 right-0 bg-slate-700 text-[10px] text-slate-400 px-2 py-1 rounded-bl-lg">
        إعلان
      </div>
      
      {/* Placeholder for real AdSense Code */}
      <div className="text-center opacity-50 group-hover:opacity-100 transition-opacity">
        <span className="text-2xl mb-2 block">🎯</span>
        <h4 className="text-cyan-400 font-bold text-sm mb-1">مساحة إعلانية (Banner Ad)</h4>
        <p className="text-slate-400 text-xs">سيتم عرض الإعلان الحقيقي هنا بعد تفعيل AdSense</p>
      </div>
    </div>
  );
};

export default AdBanner;
