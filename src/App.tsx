import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Lock, ArrowRight, ShieldAlert, Sparkles, Check } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MyStorySection from './components/MyStorySection';
import MyWorkSection from './components/MyWorkSection';
import WritingSection from './components/WritingSection';
import SpeakingSection from './components/SpeakingSection';
import TestimonialsSection from './components/TestimonialsSection';
import NowSection from './components/NowSection';
import ImpactSection from './components/ImpactSection';
import CabinetSection from './components/CabinetSection';
import ContactSection from './components/ContactSection';
import AdminDashboard from './components/AdminDashboard';
import { SiteSettings } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  
  // Admin session authentication
  const [sessionToken, setSessionToken] = useState<string | null>(() => {
    return localStorage.getItem('sessionToken');
  });

  // Admin login credentials
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Global site configuration
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Bottom subscribe form state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subSuccess, setSubSuccess] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  // Apply dark mode theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  // Synchronize authentication token
  useEffect(() => {
    if (sessionToken) {
      localStorage.setItem('sessionToken', sessionToken);
    } else {
      localStorage.removeItem('sessionToken');
    }
  }, [sessionToken]);

  // Retrieve global configurations
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setSettings(data);
        }
      })
      .catch(err => console.error('Error retrieving global configurations:', err));
  }, []);

  // Admin Login Submission
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail || !adminPassword) {
      setLoginError('Credentials cannot be empty.');
      return;
    }
    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: adminPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials.');
      }
      setSessionToken(data.token);
      setAdminEmail('');
      setAdminPassword('');
    } catch (err: any) {
      setLoginError(err.message || 'Error occurred during authentication.');
    } finally {
      setLoginLoading(false);
    }
  };

  // Bottom subscribe form submit
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribing(true);
    setSubError(null);
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to subscribe.');
      setSubSuccess(true);
      setNewsletterEmail('');
    } catch (err: any) {
      setSubError(err.message);
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col justify-between" id="app-root">
      
      {/* Global Navigation Hub */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sessionToken={sessionToken}
        onLogout={() => setSessionToken(null)}
        logoText="MA"
      />

      {/* Main Page Area */}
      <main className="flex-grow pt-20" id="main-content-area">
        {activeTab === 'Home' && <HeroSection setActiveTab={setActiveTab} siteSettings={settings || {}} />}
        {activeTab === 'My Story' && <MyStorySection />}
        {activeTab === 'My Work' && <MyWorkSection setActiveTab={setActiveTab} />}
        {activeTab === 'Writing' && <WritingSection />}
        {activeTab === 'Speaking' && <SpeakingSection setActiveTab={setActiveTab} />}
        {activeTab === 'Testimonials' && <TestimonialsSection />}
        {activeTab === 'Now' && <NowSection />}
        {activeTab === 'Impact' && <ImpactSection />}
        {activeTab === 'Cabinet' && <CabinetSection />}
        {activeTab === 'Contact' && <ContactSection />}

        {/* Admin Dashboard view conditional */}
        {activeTab === 'Admin' && (
          sessionToken ? (
            <AdminDashboard sessionToken={sessionToken} setSessionToken={setSessionToken} />
          ) : (
            <div className="py-24 max-w-md mx-auto px-4" id="admin-login-screen">
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
                <div className="text-center space-y-1.5">
                  <span className="p-2.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl inline-block mb-2">
                    <Lock className="w-5 h-5" />
                  </span>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Admin Authentication</h3>
                  <p className="text-xs text-slate-400">Please provide your credentials to moderate reviews and updates</p>
                </div>

                {loginError && (
                  <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold flex items-center space-x-1">
                    <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleAdminLogin} className="space-y-4" id="admin-login-form">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="e.g. hello@maxwellamponsah.com"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Password</label>
                    <input
                      type="password"
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Enter administrator password"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl text-xs shadow-md transition-all cursor-pointer"
                  >
                    {loginLoading ? 'Authenticating...' : 'Sign In as Admin'}
                  </button>
                </form>

                <div className="text-center pt-2">
                  <span className="text-[10px] text-slate-400">Standard password seeded: <span className="font-mono text-blue-600">maxwell2026</span></span>
                </div>
              </div>
            </div>
          )
        )}
      </main>

      {/* Global Brand Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 mt-12" id="global-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8" id="footer-top-grid">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-lg font-bold font-display text-slate-950 dark:text-white tracking-tight flex items-center space-x-1.5 cursor-pointer" onClick={() => setActiveTab('Home')}>
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>{settings?.siteName || 'Maxwell Amponsah'}</span>
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                {settings?.tagline || 'Structuring digital support frameworks, managing tech hubs, and building youth capacity across Kumasi and beyond.'}
              </p>
              
              <div className="text-xs text-slate-400 space-y-2">
                <span className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-blue-500" />
                  <span>{settings?.contactEmail || 'hello@maxwellamponsah.com'}</span>
                </span>
                <span className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-blue-500" />
                  <span>{settings?.contactPhone || '+233 24 123 4567'}</span>
                </span>
              </div>
            </div>

            {/* Newsletter Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ecosystem Newsletter</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">Subscribe to get my latest articles, lessons & reflections straight to your inbox.</p>
              
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2" id="footer-subscribe-form">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-grow px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex-shrink-0"
                >
                  {subscribing ? 'Loading...' : 'Subscribe'}
                </button>
              </form>
              {subSuccess && <p className="text-xs text-emerald-500 mt-1">✓ Joined successfully!</p>}
              {subError && <p className="text-xs text-red-500 mt-1">⚠ {subError}</p>}
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ecosystem Pages</h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                {['Home', 'My Story', 'My Work', 'Writing', 'Speaking', 'Testimonials', 'Now', 'Impact', 'Cabinet', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setActiveTab(item);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`text-left transition-colors cursor-pointer hover:text-blue-500 ${
                      activeTab === item ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400" id="footer-bottom">
            <span>{settings?.footerText || '© 2026 Maxwell Amponsah. All rights reserved.'}</span>
            <div className="flex items-center space-x-4">
              <span>Built with precision on React & Express</span>
              
              {/* Discrete Lock icon to Admin Dashboard mapping CMS dashboard */}
              <button
                onClick={() => {
                  setActiveTab('Admin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-800 transition-colors cursor-pointer ${
                  activeTab === 'Admin' ? 'text-blue-500 border-blue-500/25' : 'hover:text-slate-800 dark:hover:text-white'
                }`}
                title="Admin Console"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Admin</span>
              </button>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
