import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Download, Star, Shield, ArrowRight, Play, Mic, Presentation, Users, Award, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpeakingEngagement } from '../types';

interface SpeakingSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function SpeakingSection({ setActiveTab }: SpeakingSectionProps) {
  const [talks, setTalks] = useState<SpeakingEngagement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  useEffect(() => {
    fetch('/api/speaking')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTalks(data);
        }
      })
      .catch(err => console.error('Error fetching speaking data:', err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'Conferences', 'Panel Discussions', 'Workshops', 'Training Sessions', 'Webinars', 'Podcast'];

  const filteredTalks = talks.filter(t => {
    if (selectedCategory === 'All') return true;
    return t.category === selectedCategory;
  });

  const stats = [
    { label: 'Speaking Engagements', value: '30+', icon: Mic, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40' },
    { label: 'Conferences', value: '12+', icon: Presentation, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' },
    { label: 'Workshops & Trainings', value: '15+', icon: Users, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40' },
    { label: 'Countries Reached', value: '5', icon: Globe, color: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-950/40' },
    { label: 'People Inspired', value: '1000+', icon: Award, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' }
  ];

  const speakerReviews = [
    {
      name: 'Albert Opoku',
      role: 'Co-founder, hapaSpace',
      text: 'Maxwell has a unique ability to connect, inspire, and make complex ideas simple. His passion and clarity leave a lasting impact.'
    },
    {
      name: 'Ethel Cofie',
      role: 'Program Director, GIZ Ghana',
      text: 'Working with Maxwell is fantastic. He speaks with deep authority on innovation hubs and connects effortlessly with millennial change-makers.'
    }
  ];

  const handleSpeakerKitDownload = () => {
    // Analytics track download
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'download', targetId: 'speaker_kit' })
    }).catch(e => console.error(e));
    
    // Trigger generic download
    alert('Thank you! Maxwell\'s Speaker Kit PDF download has been initiated.');
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="speaking-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7 space-y-5" id="speaking-header-left">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              Speaking
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              Sharing Ideas. <br />Inspiring <span className="text-blue-600">Action.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              I speak about innovation ecosystems, leadership, entrepreneurship, communication, and youth empowerment. My goal is simple: to inspire, equip, and empower people to build ideas that create meaningful impact.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab('Contact')}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all flex items-center space-x-1 cursor-pointer"
                id="book-me-btn"
              >
                <span>Book Me to Speak</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleSpeakerKitDownload}
                className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl flex items-center space-x-1.5 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                id="speaker-kit-btn"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Download Speaker Kit</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5" id="speaking-header-photo">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-850">
              <img
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=400&auto=format&fit=crop"
                alt="Maxwell presenting on stage"
                className="w-full h-60 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-bold uppercase tracking-wider bg-blue-600 px-2 py-0.5 rounded-md">Live Speaker Session</span>
                <span className="text-[10px] text-slate-300">Kumasi, Ghana</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12" id="speaking-stats-dashboard">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center" id={`spk-stat-${idx}`}>
                <span className={`p-2 rounded-xl mb-2 ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{item.value}</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-1 tracking-wide uppercase">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4" id="speaking-tabs-container">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                    : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                }`}
                id={`tab-speaking-${cat.toLowerCase().replace(' ', '-')}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Split Screen Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="speaking-bottom-split">
          
          {/* Left: Speaking Engagement Cards */}
          <div className="lg:col-span-8 space-y-6" id="speaking-talks-list">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              Speaking Engagements
            </h3>

            {loading ? (
              <div className="py-12 text-center text-slate-400">Loading engagements...</div>
            ) : filteredTalks.length === 0 ? (
              <div className="py-12 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <p className="text-slate-500 dark:text-slate-400 text-sm">No talks found matching this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="talks-items-grid">
                {filteredTalks.map((talk) => (
                  <motion.div
                    key={talk.id}
                    layout
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    id={`talk-card-${talk.id}`}
                  >
                    <div>
                      <span className="text-[9px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2.5 py-0.5 rounded-full inline-block mb-3 uppercase tracking-wider">
                        {talk.role}
                      </span>
                      <h4 className="text-base font-bold font-display text-slate-900 dark:text-white mb-2 leading-tight">
                        {talk.eventTitle}
                      </h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-6">
                        {talk.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-50 dark:border-slate-850 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{talk.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-500" />
                        <span>{talk.location}</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Speaker testimonials, Speaker check-list, Download Kit box */}
          <div className="lg:col-span-4 space-y-8" id="speaking-sidebar">
            
            {/* What People Say slider */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="speaking-slider-reviews">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">What People Say</h4>
              
              <div className="relative min-h-36 flex flex-col justify-between" id="speaker-testimonial-slider">
                <div>
                  <span className="text-3xl font-serif text-blue-600 leading-none">“</span>
                  <p className="text-slate-600 dark:text-slate-300 italic text-xs leading-relaxed -mt-1 mb-4">
                    {speakerReviews[activeReviewIdx].text}
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-850 pt-3">
                  <div>
                    <span className="font-bold text-xs text-slate-900 dark:text-white block">{speakerReviews[activeReviewIdx].name}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{speakerReviews[activeReviewIdx].role}</span>
                  </div>
                  
                  {/* Slider controls */}
                  <div className="flex space-x-1.5">
                    {speakerReviews.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveReviewIdx(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                          activeReviewIdx === i ? 'bg-blue-600 w-3' : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Invite Check-list */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm" id="speaker-invite-card">
              <h4 className="text-sm font-bold font-display text-white mb-4">Looking for a Speaker?</h4>
              <p className="text-xs text-slate-400 mb-5 leading-relaxed">I deliver tailored presentations, interactive workshops, panel engagements, and trainings in the following areas:</p>
              
              <ul className="space-y-3 mb-6">
                {['Engaging & Interactive Sessions', 'Tailored to Your Audience', 'In-Person & Virtual Formats', 'Action-Oriented Practical Takeaways'].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-xs text-slate-300" id={`invite-bullet-${idx}`}>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setActiveTab('Contact')}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl text-center shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                id="invite-me-button"
              >
                <span>Invite Me to Speak</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Download Kit block */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-center" id="speaker-downloads-card">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">My Speaker Assets</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4 leading-normal">Get full bio sheet, high resolution press headshots, and talk sheets.</p>
              <button
                onClick={handleSpeakerKitDownload}
                className="w-full py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/20 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Assets</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
