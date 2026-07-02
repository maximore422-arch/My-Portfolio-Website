import React from 'react';
import { ArrowRight, Linkedin, Twitter, Instagram, Mail, Briefcase, Award, Users, Globe, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import maxwellPortrait from '../assets/images/maxwell_portrait_1783010608847.jpg';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
  siteSettings: any;
}

export default function HeroSection({ setActiveTab, siteSettings }: HeroSectionProps) {
  const social = siteSettings.socialLinks || {};

  const stats = [
    { label: 'Projects Supported', value: '50+', icon: Briefcase, color: 'text-blue-500' },
    { label: 'Events Organized', value: '70+', icon: Users, color: 'text-emerald-500' },
    { label: 'Startups Engaged', value: '2000+', icon: Award, color: 'text-indigo-500' },
    { label: 'Countries Collaborated', value: '10+', icon: Globe, color: 'text-amber-500' },
    { label: 'Years of Experience', value: '4+', icon: Calendar, color: 'text-cyan-500' }
  ];

  return (
    <div className="relative overflow-hidden pt-8 pb-16 md:py-20 bg-slate-50 dark:bg-slate-950" id="hero-section">
      {/* Background ambient splashes */}
      <div className="absolute top-1/4 -left-36 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6" id="hero-text-content">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-widest uppercase">
                Hi, I'm
              </span>
              <h1 className="text-5xl md:text-6xl font-bold font-display text-slate-950 dark:text-white mt-1 leading-tight tracking-tight">
                {siteSettings.bioHeading || 'Maxwell Amponsah'}<span className="text-blue-600">.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed"
            >
              {siteSettings.bioSubheading || 'Project & Communications Officer at hapaSpace. Innovation Ecosystem Builder. Storyteller. Entrepreneur.'}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              {siteSettings.bioDescription || 'I help build innovation ecosystems, empower entrepreneurs, and use technology and communication to create meaningful impact across Africa.'}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
              id="hero-cta-buttons"
            >
              <button
                onClick={() => setActiveTab('My Story')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center space-x-2 shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all cursor-pointer"
                id="hero-explore-journey-btn"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('My Work')}
                className="px-6 py-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 font-semibold rounded-xl flex items-center space-x-2 transition-all shadow-sm cursor-pointer"
                id="hero-view-work-btn"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </motion.div>

            {/* Social Connect links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-slate-900"
              id="hero-social-connect"
            >
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Let's connect:</span>
              <div className="flex space-x-3">
                {social.linkedin && (
                  <a
                    href={social.linkedin}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
                    id="hero-social-li"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {social.twitter && (
                  <a
                    href={social.twitter}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 text-slate-500 hover:text-blue-400 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
                    id="hero-social-tw"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 text-slate-500 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 rounded-lg transition-colors"
                    id="hero-social-ig"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                <button
                  onClick={() => setActiveTab('Contact')}
                  className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors cursor-pointer"
                  title="Email"
                  id="hero-social-em"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Image & Quote Card Column */}
          <div className="lg:col-span-5 relative" id="hero-image-column">
            {/* Visual Splash Stroke behind the photo */}
            <div className="absolute inset-0 bg-blue-600/10 dark:bg-blue-600/5 rounded-3xl transform rotate-2 scale-105 pointer-events-none" />
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-indigo-600 opacity-20 blur-2xl rounded-3xl transform -rotate-1 pointer-events-none" />

            {/* Custom abstract blue "brush stroke" shape in background */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800" id="hero-image-portrait-card">
              <img
                src={maxwellPortrait}
                alt="Maxwell Amponsah"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover max-h-[460px] hover:scale-[1.02] transition-transform duration-500"
                id="hero-portrait-img"
              />
              
              {/* Overlaid Personal Quote Bubble */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xl" id="hero-quote-bubble">
                <span className="text-3xl text-blue-600 leading-none font-serif block select-none">“</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium italic -mt-1 leading-relaxed">
                  My mission is to empower entrepreneurs, strengthen innovation ecosystems, and use technology & communication to create meaningful impact across Africa.
                </p>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-2 block font-display text-right">
                  — Maxwell
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Dashboard Aggregate Stats Panel */}
        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-800" id="hero-stats-panel">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {stats.map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <div key={i} className={`pt-4 md:pt-0 ${i === 0 ? '' : 'md:pl-4'}`} id={`hero-stat-${i}`}>
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <span className={`p-1.5 rounded-lg bg-slate-800 ${stat.color}`}>
                      <IconComp className="w-4 h-4" />
                    </span>
                    <span className="text-3xl font-extrabold font-display tracking-tight text-white">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-slate-400 block tracking-wide">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
