import React, { useState } from 'react';
import { Download, Globe, MapPin, Users, Heart, Award, ArrowRight, ShieldAlert, Sparkles, Star, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function ImpactSection() {
  const [activeTab, setActiveTab] = useState<string>('Kumasi');

  const stats = [
    { label: 'Entrepreneurs Reached', value: '2,000+', desc: 'Direct incubation & webinars' },
    { label: 'Events Supported', value: '70+', desc: 'Conferences & hackathons' },
    { label: 'Innovation Projects', value: '50+', desc: 'Ecosystem initiatives led' },
    { label: 'Partner Organizations', value: '30+', desc: 'Global and local institutions' },
    { label: 'Countries Collaborated', value: '5+', desc: 'Across Sub-Saharan Africa' }
  ];

  const servedLocations = [
    { name: 'Kumasi', region: 'Ashanti Region', desc: 'hapaSpace headquarters, leading the Thrive Accelerator, training 160+ women in DigiWorks.', coord: '6.6906° N, 1.6287° W' },
    { name: 'Accra', region: 'Greater Accra Region', desc: 'Coordinated panels, summits, and government relations at the National Entrepreneurship and Innovation Program.', coord: '5.6037° N, 0.1870° W' },
    { name: 'Tamale', region: 'Northern Region', desc: 'Facilitated youth capacity bootcamps and startup workshops.', coord: '9.4008° N, 0.8393° W' },
    { name: 'Takoradi', region: 'Western Region', desc: 'Mentored technology hubs and supported localized hackathons.', coord: '4.8845° N, 1.7554° W' },
    { name: 'Techiman', region: 'Bono East Region', desc: 'Facilitated training workshops on digital storytelling.', coord: '7.5818° N, 1.9338° W' }
  ];

  const orgs = [
    { name: 'hapaSpace', logo: 'https://img.icons8.com/color/48/h.png' },
    { name: 'British Council', logo: 'https://img.icons8.com/color/48/uk.png' },
    { name: 'GIZ Ghana', logo: 'https://img.icons8.com/color/48/germany.png' },
    { name: 'NEIP Ghana', logo: 'https://img.icons8.com/color/48/ghana.png' },
    { name: 'Google Startups', logo: 'https://img.icons8.com/color/48/google-logo.png' }
  ];

  const stories = [
    {
      title: 'From Idea to Impact',
      category: 'ENTREPRENEURSHIP',
      text: 'A startup founder came into our accelerator with just a raw prototype and a dream. 6 months later, after rigorous financial forecasting, storytelling masterclasses, and investor alignment, they secured $15K seed capital, launched commercially, and now employ 6 young people.',
      linkText: 'Read the full story'
    },
    {
      title: 'Building Confidence. Creating Opportunities.',
      category: 'YOUTH EMPOWERMENT',
      text: 'In our DigiWorks project, we trained 160 women in digital literacy and freelancing fundamentals. One participant, who was previously unemployed, mastered graphic design and virtual assistance. Within weeks of completing the program, she secured a virtual role with a European agency, earning double the average local entry-level salary.',
      linkText: 'Read the full story'
    }
  ];

  const timeline = [
    { year: 2021, title: 'Getting Started', desc: 'Joined hapaSpace. Began contributing to community projects and events.' },
    { year: 2022, title: 'Growing & Learning', desc: 'Led communications and media for major programs. Started writing and speaking.' },
    { year: 2023, title: 'Leading Projects', desc: 'Managed innovation and youth empowerment projects. Built strong partner relationships.' },
    { year: 2024, title: 'Scaling Impact', desc: 'Led the hapaSpace Thrive Accelerator, expanded reach across Ghana.' },
    { year: 2025, title: 'Beyond Borders', desc: 'International collaborations through UNVEIL and other global initiatives.' }
  ];

  const handleImpactDownload = () => {
    alert('Thank you! Maxwell\'s Annual Ecosystem Impact Report PDF has been queued for download.');
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="impact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12" id="impact-header-block">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              My Impact
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              Creating Opportunities. <br />Building Communities. <span className="text-blue-600">Leaving Things Better.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              Over the years, I've had the privilege of leading programs that empower change-makers, support early-stage entrepreneurs, and build durable capacity in tech hubs.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-end" id="impact-download-col">
            <button
              onClick={handleImpactDownload}
              className="px-6 py-3.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 font-semibold rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md cursor-pointer"
              id="download-impact-btn"
            >
              <Download className="w-4 h-4" />
              <span>Download Impact Report</span>
            </button>
          </div>
        </div>

        {/* Stats Strip row */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm mb-12" id="impact-stats-grid">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {stats.map((item, idx) => (
              <div key={idx} className="space-y-1" id={`impact-stat-item-${idx}`}>
                <span className="text-2xl md:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-display block">
                  {item.value}
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{item.label}</span>
                <span className="text-[10px] text-slate-400 block leading-tight">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Double Column content mapping Page 8 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="impact-double-columns">
          
          {/* Left: Served Communities & Timeline */}
          <div className="lg:col-span-7 space-y-8" id="served-communities-timeline">
            
            {/* Communities served map-placeholder vector */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="communities-card">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
                <Globe className="w-5 h-5 text-blue-500" />
                <span>Communities Served (Ghana)</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                {/* Cities tab panel */}
                <div className="md:col-span-4 flex flex-col space-y-1">
                  {servedLocations.map((loc) => (
                    <button
                      key={loc.name}
                      onClick={() => setActiveTab(loc.name)}
                      className={`px-3 py-2 text-left text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                        activeTab === loc.name
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold'
                          : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{loc.name}</span>
                      </span>
                    </button>
                  ))}
                </div>

                {/* Details box */}
                <div className="md:col-span-8 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 flex flex-col justify-between">
                  {(() => {
                    const activeLoc = servedLocations.find(l => l.name === activeTab) || servedLocations[0];
                    return (
                      <div className="space-y-3" id="active-location-panel">
                        <div>
                          <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-widest">{activeLoc.region}</span>
                          <span className="text-sm font-bold text-slate-950 dark:text-white block mt-0.5">{activeLoc.name}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                          {activeLoc.desc}
                        </p>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-[10px] text-slate-400 font-mono">
                          <span>COORDINATES:</span>
                          <span>{activeLoc.coord}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Timeline of growth */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="timeline-card">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-6">Timeline of Growth</h3>
              
              <div className="space-y-6 relative pl-6 border-l border-slate-100 dark:border-slate-800">
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative" id={`timeline-row-${idx}`}>
                    <span className="absolute -left-[30px] top-1 w-3 h-3 bg-blue-600 rounded-full" />
                    <div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">{item.year}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{item.title}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Stakeholders & Stories of Impact */}
          <div className="lg:col-span-5 space-y-8" id="orgs-impact-stories">
            
            {/* Organizations list */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="organizations-card">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Organizations I've Worked With</h3>
              <div className="flex flex-wrap gap-4 items-center">
                {orgs.map((org, idx) => (
                  <div key={idx} className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 border border-slate-100 dark:border-slate-850 rounded-xl" id={`org-logo-${idx}`}>
                    <img src={org.logo} alt="" className="w-5 h-5 flex-shrink-0" />
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{org.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stories of Impact */}
            <div className="space-y-4" id="impact-stories-block">
              <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider mb-2 border-b border-slate-100 dark:border-slate-850 pb-2">
                Stories of Impact
              </h3>

              {stories.map((story, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all space-y-3" id={`story-card-${idx}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded-md tracking-wider">
                      {story.category}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white font-display">
                    {story.title}
                  </h4>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    {story.text}
                  </p>

                  <button
                    onClick={() => alert(`Full story "${story.title}" details can be read in the case studies library.`)}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-0.5 hover:underline cursor-pointer"
                  >
                    <span>{story.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
