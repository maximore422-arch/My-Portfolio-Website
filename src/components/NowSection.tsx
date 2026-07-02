import React, { useEffect, useState } from 'react';
import { Compass, BookOpen, CheckSquare, Target, Flame, Lightbulb, Calendar, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { NowStatus } from '../types';

export default function NowSection() {
  const [nowData, setNowData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState('');

  // Clock updating
  useEffect(() => {
    const updateTime = () => {
      const gmtTime = new Date();
      // Ghana is on GMT (UTC+0)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setTime(gmtTime.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch data
  const fetchData = () => {
    fetch('/api/now')
      .then(res => res.json())
      .then(data => {
        setNowData(data);
        setLoading(false);
      })
      .catch(err => console.error('Error fetching Now page data:', err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleTask = async (taskId: string, checked: boolean) => {
    try {
      const res = await fetch(`/api/now/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ checked: !checked })
      });
      if (res.ok) {
        // Optimistic UI or simple refresh
        fetchData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading || !nowData) {
    return (
      <div className="py-24 text-center text-slate-400 font-semibold" id="now-loading">
        Loading real-time status updates...
      </div>
    );
  }

  const status: NowStatus = nowData.status;
  const tasks = nowData.todayFocus || [];
  const learnings = nowData.learningItems || [];
  const goals = nowData.quarterGoals || [];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="now-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-8 space-y-4" id="now-header-title">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              Now
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              What I'm Working on <br />Right <span className="text-blue-600">Now.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              A peek into my current life, projects, goals, and focus. Things change. Growth continues. The journey goes on.
            </p>
            
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm relative inline-block max-w-xl">
              <span className="text-3xl text-blue-500 font-serif leading-none block">“</span>
              <p className="text-slate-600 dark:text-slate-300 italic text-xs leading-relaxed -mt-1">
                "Do not wait to strike till the iron is hot; but make it hot by striking."
              </p>
              <span className="text-[10px] font-bold text-slate-400 block mt-1.5 text-right">— William Butler Yeats</span>
            </div>
          </div>

          {/* At a glance sidebar */}
          <div className="lg:col-span-4" id="now-stats-column">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-5">
              <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2">
                At a Glance
              </h3>
              
              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Location</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">{status.location || 'Kumasi, Ghana'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Current GMT Time</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400 font-mono text-sm block mt-0.5">{time || '7:45 AM'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Focus Mode</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">{status.focusMode || 'Building • Learning • Creating'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Energy Level</span>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{status.energyLevel || 'High'}</span>
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Current Season</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mt-0.5">{status.currentSeason || 'Building Foundations'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6" id="now-bento-grid">
          
          {/* Bento Item 1: Today's Focus checklist (fully functional!) */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col justify-between" id="bento-todays-focus">
            <div>
              <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
                <CheckSquare className="w-5 h-5 text-blue-500" />
                <span>Today's Focus</span>
              </h3>
              <div className="space-y-3">
                {tasks.map((t: any) => (
                  <div
                    key={t.id}
                    onClick={() => handleToggleTask(t.id, t.checked)}
                    className="flex items-start space-x-2.5 p-2 bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100/60 dark:hover:bg-slate-950 border border-slate-100/50 dark:border-slate-800/50 rounded-xl transition-all cursor-pointer"
                    id={`task-item-${t.id}`}
                  >
                    <input
                      type="checkbox"
                      checked={t.checked}
                      readOnly
                      className="w-4 h-4 text-blue-600 border-slate-300 dark:border-slate-700 rounded focus:ring-blue-500 cursor-pointer mt-0.5"
                    />
                    <span className={`text-xs font-medium text-slate-700 dark:text-slate-300 ${t.checked ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                      {t.task}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
              <span className="text-[10px] text-slate-400 font-bold italic block text-center">Toggling items updates state live</span>
            </div>
          </div>

          {/* Bento Item 2: What I'm Learning */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="bento-learning">
            <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <span>What I'm Learning</span>
            </h3>
            <div className="space-y-3">
              {learnings.map((item: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-3 text-xs text-slate-600 dark:text-slate-300" id={`learning-item-${idx}`}>
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento Item 3: Goals this Quarter */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="bento-goals">
            <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Target className="w-5 h-5 text-emerald-500" />
              <span>Goals This Quarter</span>
            </h3>
            <div className="space-y-3">
              {goals.map((goal: string, idx: number) => (
                <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600 dark:text-slate-300 animate-fade-in" id={`goal-item-${idx}`}>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="font-medium leading-tight">{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento Item 4: Currently Reading book progress */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between" id="bento-reading">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              <span>Currently Reading</span>
            </h3>
            <div className="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=150&auto=format&fit=crop"
                alt="Atomic Habits"
                className="w-14 h-20 object-cover rounded shadow-sm flex-shrink-0"
              />
              <div className="flex-grow">
                <span className="font-bold text-sm text-slate-900 dark:text-white block font-display leading-tight">Atomic Habits</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">by James Clear</span>
                
                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                    <span>Reading Progress</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">68%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: '68%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Item 5: Latest Reflection */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between" id="bento-reflection">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Latest Reflection</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed">
              "{status.latestReflection || 'Discipline is choosing between what you want now and what you want most.'}"
            </p>
            <span className="text-[10px] text-blue-600 font-bold block mt-3">— Maxwell Amponsah</span>
          </div>

          {/* Bento Item 6: What Excites Me */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="bento-excitements">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center space-x-1">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>What Excites Me Right Now</span>
            </h3>
            <ul className="space-y-2.5 text-[11px] text-slate-600 dark:text-slate-300">
              <li className="flex items-start space-x-1.5">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
                <span>The potential of young innovators and startups in Sub-Saharan Africa.</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
                <span>Structuring high-efficiency funding programs that prevent startup cold-starts.</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
                <span>The future of Web 4.0 decentralization and AI automation in daily work.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
