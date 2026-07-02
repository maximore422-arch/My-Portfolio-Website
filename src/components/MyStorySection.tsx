import React, { useEffect, useState } from 'react';
import { MapPin, GraduationCap, Briefcase, Award, Heart, ShieldCheck, Star, Sparkles, Flame, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import maxwellWorking from '../assets/images/maxwell_working_1783010659204.jpg';
import { CustomStoryChapter } from '../types';

export default function MyStorySection() {
  const [chapters, setChapters] = useState<CustomStoryChapter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/now/story')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setChapters(data);
        }
      })
      .catch(err => console.error('Error fetching story chapters:', err))
      .finally(() => setLoading(false));
  }, []);

  const infoBar = [
    { label: 'Based in', value: 'Kumasi, Ghana', icon: MapPin },
    { label: 'Education', value: 'KNUST - BBA (Marketing) 2021-2026', icon: GraduationCap },
    { label: 'Current Role', value: 'Project & Communications Officer at hapaSpace', icon: Briefcase },
    { label: 'Experience', value: '4+ Years and counting', icon: Award },
    { label: 'Faith', value: 'I serve Jehovah with all my heart', icon: Heart }
  ];

  const glaces = [
    'I love building innovation ecosystems',
    'I enjoy storytelling and content creation',
    'I believe in the power of community',
    'I\'m passionate about youth empowerment',
    'I strive for excellence in everything',
    'My faith keeps me grounded'
  ];

  const values = [
    { title: 'Integrity', desc: 'I do what is right, even when no one is watching.', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/30' },
    { title: 'Excellence', desc: 'I give my best in everything I do.', icon: Star, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
    { title: 'Empathy', desc: 'I listen, I care, I serve.', icon: Heart, color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/30' },
    { title: 'Impact', desc: 'I build with purpose to create lasting change.', icon: Flame, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="mystory-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Heading & Quote Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7 space-y-4" id="mystory-heading-block">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              My Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white">
              The Journey That <span className="text-blue-600">Shaped Me.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              Every story has a beginning. Mine began with curiosity, a desire to make a difference, and a belief that one opportunity can change a life. This is my journey so far.
            </p>
          </div>
          
          <div className="lg:col-span-5" id="mystory-quote-card">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-lg relative">
              <span className="text-4xl text-blue-500 leading-none font-serif block mb-1">“</span>
              <p className="text-slate-700 dark:text-slate-300 italic text-sm leading-relaxed">
                I'm still becoming. Still learning. Still building. Still believing. <span className="text-blue-600 font-semibold">And I'm just getting started.</span>
              </p>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-2 block font-display text-right">
                — Maxwell
              </span>
            </div>
          </div>
        </div>

        {/* Working Portrait Overlay Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 shadow-xl border border-slate-100 dark:border-slate-800" id="mystory-banner">
          <img
            src={maxwellWorking}
            alt="Maxwell Amponsah at work"
            referrerPolicy="no-referrer"
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white md:max-w-2xl">
            <span className="text-xs bg-blue-600 px-3 py-1 rounded-full uppercase font-bold tracking-wider mb-2 inline-block">Current Focus</span>
            <p className="text-lg md:text-xl font-display font-medium">
              Bridging the gap between entrepreneurial ambition and structured support frameworks across digital tech hubs.
            </p>
          </div>
        </div>

        {/* Facts & Stats Info Bar */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg border border-slate-800 mb-12" id="mystory-info-bar">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {infoBar.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div key={index} className="flex items-start space-x-3" id={`story-fact-${index}`}>
                  <span className="p-2 bg-slate-800 text-blue-400 rounded-xl mt-0.5">
                    <IconComp className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">{item.label}</span>
                    <span className="text-xs font-semibold text-slate-100 block mt-0.5 leading-snug">{item.value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chapters, Glance & Values Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="mystory-bottom-split">
          
          {/* Timeline chapters list (dynamically seeded from DB!) */}
          <div className="lg:col-span-7 space-y-6" id="mystory-chapters">
            <h3 className="text-lg font-bold font-display text-slate-950 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              My Story in Chapters
            </h3>
            
            {loading ? (
              <div className="py-12 text-center text-slate-400">Loading chapters...</div>
            ) : (
              <div className="space-y-6 relative pl-6 border-l-2 border-slate-200 dark:border-slate-800">
                {chapters.map((ch, idx) => (
                  <motion.div
                    key={ch.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                    id={`chapter-card-${idx}`}
                  >
                    {/* Circle Node */}
                    <span className="absolute -left-[31px] top-1.5 w-4 h-4 bg-blue-600 border-4 border-white dark:border-slate-950 rounded-full shadow-md" />
                    
                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-1">
                        {ch.chapterNumber || `Chapter ${idx + 1}`}
                      </span>
                      <h4 className="text-lg font-bold font-display text-slate-950 dark:text-white mb-2">
                        {ch.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                        {ch.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* At a Glance & Values side columns */}
          <div className="lg:col-span-5 space-y-8" id="mystory-side-panel">
            
            {/* At a Glance Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="at-a-glance-card">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>At a Glance</span>
              </h3>
              <ul className="space-y-3">
                {glaces.map((g, i) => (
                  <li key={i} className="flex items-start space-x-2.5 text-sm text-slate-600 dark:text-slate-300" id={`glance-item-${i}`}>
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Values Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="values-card">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-4">My Values</h3>
              <div className="space-y-4">
                {values.map((v, i) => {
                  const Icon = v.icon;
                  return (
                    <div key={i} className="flex items-start space-x-3" id={`value-item-${v.title.toLowerCase()}`}>
                      <span className={`p-2 rounded-xl mt-0.5 ${v.color}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="font-bold text-sm text-slate-900 dark:text-white block">{v.title}</span>
                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 leading-relaxed">{v.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
