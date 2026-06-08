import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CourseCard from './components/CourseCard';
import SqlInjectionLab from './features/simulators/SqlInjectionLab';
import AdBanner from './components/AdBanner';
import AdGate from './components/AdGate';

function App() {
  const [view, setView] = useState('dashboard');
  const [activeLab, setActiveLab] = useState(null);
  const [pendingLab, setPendingLab] = useState(null);

  const handleLabClick = (labId) => {
    setPendingLab(labId); // Trigger the ad gate first
  };

  const handleAdComplete = () => {
    setActiveLab(pendingLab);
    setPendingLab(null);
  };

  const renderContent = () => {
    if (activeLab === 'sql') {
      return (
        <div className="animate-fade-in">
          <button 
            onClick={() => setActiveLab(null)}
            className="mb-4 text-cyan-400 hover:text-cyan-300 flex items-center gap-2"
          >
            &rarr; العودة للمختبرات
          </button>
          <SqlInjectionLab onComplete={() => alert('مبروك! حصلت على 100 نقطة خبرة.')} />
        </div>
      );
    }

    if (view === 'dashboard') {
      return (
        <div className="animate-fade-in">
          <header className="mb-10 text-center md:text-right">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-white mb-2">مرحباً بك في CyberEdu</h2>
            <p className="text-slate-400">تابع تقدمك في مسار احتراف الأمن السيبراني.</p>
          </header>
          
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-cyan-400">📚</span> الدروس النظرية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <CourseCard 
              title="مقدمة في التشفير" 
              description="تعلم كيف تحمي البيانات عبر خوارزميات التشفير المعاصرة مثل AES و RSA."
            />
            <CourseCard 
              title="أمن الشبكات الأساسي" 
              description="كيف تعمل بروتوكولات الإنترنت وكيف تحمي شبكتك من التنصت."
            />
            <CourseCard 
              title="الهندسة الاجتماعية" 
              description="فن اختراق العقول. كيف يتم خداع الموظفين لتسليم بيانات حساسة."
            />
          </div>
          <AdBanner />
        </div>
      );
    }

    if (view === 'labs') {
      return (
        <div className="animate-fade-in">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-red-400">&gt;_</span> المختبرات العملية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CourseCard 
              title="SQL Injection" 
              description="استغل ثغرة حقن قواعد البيانات لتخطي تسجيل الدخول في نظام بنكي وهمي."
              type="lab"
              onClick={() => handleLabClick('sql')}
            />
            <CourseCard 
              title="Cross-Site Scripting (XSS)" 
              description="قم بحقن كود جافاسكربت خبيث لسرقة جلسة مدير الموقع."
              type="lab"
            />
            <CourseCard 
              title="Brute Force Attack" 
              description="قم بكسر كلمة مرور ضعيفة باستخدام قاموس كلمات."
              type="lab"
            />
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen flex">
      {pendingLab && <AdGate onAdComplete={handleAdComplete} />}
      
      {/* Sidebar on the right */}
      <Sidebar currentView={view} setView={(v) => { setView(v); setActiveLab(null); }} />
      
      {/* Main Content Area (padding-right to account for fixed sidebar) */}
      <main className="flex-1 pr-64 p-8">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
