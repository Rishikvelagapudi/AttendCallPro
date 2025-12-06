import React, { useState, useEffect } from 'react';
import { StudentManager } from './components/StudentManager';
import { AttendanceMarker } from './components/AttendanceMarker';
import { AbsenteeReport } from './components/AbsenteeReport';
import { AppTab, Student } from './types';
import { Users, CheckSquare, ClipboardList, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  // Persistence via localStorage
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('ac_students');
    return saved ? JSON.parse(saved) : [];
  });

  const [presentRolls, setPresentRolls] = useState<Set<string>>(() => {
    // Note: Set is not directly JSON stringifiable, usually attendance is session based, 
    // but let's persist it for safety reload
    const saved = localStorage.getItem('ac_present_rolls');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.MANAGE_STUDENTS);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('ac_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ac_present_rolls', JSON.stringify([...presentRolls]));
  }, [presentRolls]);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.MANAGE_STUDENTS:
        return <StudentManager students={students} setStudents={setStudents} />;
      case AppTab.MARK_ATTENDANCE:
        return <AttendanceMarker students={students} presentRolls={presentRolls} setPresentRolls={setPresentRolls} />;
      case AppTab.ABSENTEE_REPORT:
        return <AbsenteeReport students={students} presentRolls={presentRolls} />;
      default:
        return <StudentManager students={students} setStudents={setStudents} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0">
      
      {/* Navbar */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
               <GraduationCap className="w-6 h-6 text-white" />
             </div>
             <h1 className="text-xl font-bold tracking-tight">AttendCall Pro</h1>
          </div>
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-1 bg-indigo-700/50 p-1 rounded-xl">
             <button
                onClick={() => setActiveTab(AppTab.MANAGE_STUDENTS)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === AppTab.MANAGE_STUDENTS ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-100 hover:bg-indigo-600'}`}
             >
                Data
             </button>
             <button
                onClick={() => setActiveTab(AppTab.MARK_ATTENDANCE)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === AppTab.MARK_ATTENDANCE ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-100 hover:bg-indigo-600'}`}
             >
                Attendance
             </button>
             <button
                onClick={() => setActiveTab(AppTab.ABSENTEE_REPORT)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === AppTab.ABSENTEE_REPORT ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-100 hover:bg-indigo-600'}`}
             >
                Report
             </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-2 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        <button 
           onClick={() => setActiveTab(AppTab.MANAGE_STUDENTS)}
           className={`flex flex-col items-center p-2 rounded-lg flex-1 ${activeTab === AppTab.MANAGE_STUDENTS ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <Users className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium uppercase">Students</span>
        </button>
        <button 
           onClick={() => setActiveTab(AppTab.MARK_ATTENDANCE)}
           className={`flex flex-col items-center p-2 rounded-lg flex-1 ${activeTab === AppTab.MARK_ATTENDANCE ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <CheckSquare className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium uppercase">Attend</span>
        </button>
        <button 
           onClick={() => setActiveTab(AppTab.ABSENTEE_REPORT)}
           className={`flex flex-col items-center p-2 rounded-lg flex-1 ${activeTab === AppTab.ABSENTEE_REPORT ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <ClipboardList className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium uppercase">Absentees</span>
        </button>
      </div>

    </div>
  );
};

export default App;