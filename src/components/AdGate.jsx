const AdGate = ({ onAdComplete, timeLeft = 5 }) => {
  return (
    <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 mb-8">
      <h2 className="text-2xl font-bold text-white mb-2">شاهد هذا الإعلان بمكافأة</h2>
      <p className="text-slate-400 mb-8">
        شاهد هذا الإعلان القصير لدعم التطبيق وفتح المختبر العملي المتقدم
        <br />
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
          className="bg-cyan-500 h-full transition-all duration-300 ease-linear"
          style={{ width: (((5 - timeLeft) / 5) * 100) + '%' }}
        ></div>
      </div>
    </div>
  );
};

export default AdGate;