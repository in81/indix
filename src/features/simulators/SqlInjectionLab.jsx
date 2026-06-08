import React, { useState } from 'react';

const SqlInjectionLab = ({ onComplete }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    
    // SQL Injection detection logic
    const sqliPattern = /['"]\s+OR\s+['"]1['"]\s*=\s*['"]1['"]/i;
    
    if (sqliPattern.test(username) || sqliPattern.test(password)) {
      setResult({
        type: 'success',
        message: 'تم تخطي شاشة الدخول بنجاح! تم استغلال ثغرة SQL Injection.',
        query: `SELECT * FROM users WHERE username='${username}' AND password='${password}'`
      });
      if(onComplete) onComplete();
    } else if (username === 'admin' && password === 'admin') {
      setResult({
        type: 'success',
        message: 'تم تسجيل الدخول كمسؤول بشكل طبيعي (بدون اختراق).',
        query: `SELECT * FROM users WHERE username='admin' AND password='...'`
      });
    } else {
      setResult({
        type: 'error',
        message: 'اسم المستخدم أو كلمة المرور غير صحيحة.',
        query: `SELECT * FROM users WHERE username='${username}' AND password='...'`
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-slate-800 px-4 py-3 flex items-center border-b border-slate-700">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-auto text-slate-400 font-mono text-sm" dir="ltr">root@kali:~# simulator_sqli</span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="mb-8 border-r-4 border-cyan-500 pr-4">
            <h2 className="text-xl font-bold text-cyan-400 mb-2">مختبر: اختراق لوحة تسجيل الدخول (SQLi)</h2>
            <p className="text-slate-300">الهدف: تخطي شاشة تسجيل الدخول للحصول على صلاحيات المسؤول دون معرفة كلمة المرور.</p>
            <p className="text-slate-500 text-sm mt-2">تلميح: جرب إدخال الكود الخبيث في حقل اسم المستخدم.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 max-w-sm">
            <div>
              <label className="block text-slate-400 text-sm mb-1">اسم المستخدم</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white font-mono focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="Username..."
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">كلمة المرور</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white font-mono focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="Password..."
                dir="ltr"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-red-600/20 text-red-400 border border-red-600/50 hover:bg-red-600/40 font-bold py-2 px-4 rounded-lg transition-all"
            >
              تنفيذ الهجوم (تسجيل الدخول)
            </button>
          </form>

          {result && (
            <div className={`mt-8 p-4 rounded-lg font-mono text-sm ${result.type === 'success' ? 'bg-green-500/10 border border-green-500/50 text-green-400' : 'bg-red-500/10 border border-red-500/50 text-red-400'}`}>
              <div className="font-bold mb-2">[{result.type === 'success' ? 'SUCCESS' : 'FAILED'}] {result.message}</div>
              <div className="opacity-70 mt-2" dir="ltr">
                <span className="text-slate-500">Executing Query: </span>
                <br />
                {result.query}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SqlInjectionLab;
