import React, { useState, useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';

const AdGate = ({ onAdComplete }) => {
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (timeLeft <= 0) {
      // Automatically unlock the lab when ad finishes
      onAdComplete();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onAdComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-2xl text-center relative overflow-hidden">
        
        {/* Animated background to simulate video ad */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900 opacity-50">
           <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 animate-pulse"></div>
        </div>

        <div className="relative z-10">
          <div className="mx-auto w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-lg border border-slate-700 text-cyan-400 animate-bounce">
            <ShieldAlert size={32} />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">إعلان بمكافأة (Rewarded Ad)</h2>
          <p className="text-slate-400 mb-8">
            شاهد هذا الإعلان القصير لدعم التطبيق وفتح المختبر العملي المتقدم.
            <br/>
            (سيتم عرض إعلان حقيقي هنا لاحقاً)
          </p>

          <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 mb-8">
            <div className="text-4xl font-mono text-cyan-400 font-bold mb-2">
              00:0{timeLeft}
            </div>
            <p className="text-sm text-slate-500">يجب الانتظار حتى انتهاء الوقت...</p>
          </div>

          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full transition-all duration-1000 ease-linear"
              style={{ width: \`\${((5 - timeLeft) / 5) * 100}%\` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdGate;
