import React from 'react';
import { Moon, Sun, Lock, LogOut, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  sessionToken: string | null;
  onLogout: () => void;
  logoText: string;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  sessionToken,
  onLogout,
  logoText,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const tabs = [
    { id: 'Home', label: 'Home' },
    { id: 'My Story', label: 'My Story' },
    { id: 'My Work', label: 'My Work' },
    { id: 'Writing', label: 'Writing' },
    { id: 'Speaking', label: 'Speaking' },
    { id: 'Testimonials', label: 'Testimonials' },
    { id: 'Now', label: 'Now' },
    { id: 'Impact', label: 'Impact' },
    { id: 'Cabinet', label: 'Cabinet' },
    { id: 'Contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800" id="site-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('Home')} id="logo-block">
            <span className="text-2xl font-bold bg-blue-600 dark:bg-blue-500 text-white w-10 h-10 rounded-xl flex items-center justify-center font-display shadow-lg shadow-blue-500/20">
              {logoText || 'MA'}
            </span>
            <div>
              <span className="font-bold text-slate-950 dark:text-white font-display text-lg tracking-tight">
                Maxwell Amponsah
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" id="desktop-nav-menu">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all relative cursor-pointer ${
                    active
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  id={`nav-tab-${tab.id.toLowerCase().replace(' ', '-')}`}
                >
                  {tab.label}
                  {active && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-600 dark:bg-blue-500 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3" id="header-actions">
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
              title="Toggle Dark Mode"
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Admin Dashboard */}
            {sessionToken ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab('Admin')}
                  className={`px-3 py-1.5 border border-blue-600/20 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 font-medium text-xs rounded-xl flex items-center space-x-1 transition-all cursor-pointer ${
                    activeTab === 'Admin' ? 'ring-2 ring-blue-500' : ''
                  }`}
                  id="admin-dashboard-nav-btn"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin Panel</span>
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all cursor-pointer"
                  title="Logout"
                  id="admin-logout-nav-btn"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('Admin')}
                className="p-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl cursor-pointer"
                title="Admin Sign In"
                id="admin-signin-nav-btn"
              >
                <Lock className="w-4 h-4" />
              </button>
            )}

            {/* CTA */}
            <button
              onClick={() => setActiveTab('Contact')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all flex items-center space-x-1 cursor-pointer"
              id="lets-connect-header-btn"
            >
              <span>Let's Connect</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex items-center space-x-3 lg:hidden" id="mobile-header-actions">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-600 dark:text-slate-400 rounded-xl cursor-pointer"
              id="mobile-theme-toggle"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl cursor-pointer"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 px-4 py-4 space-y-2 shadow-lg"
          id="mobile-drawer"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
              id={`mobile-tab-${tab.id.toLowerCase().replace(' ', '-')}`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
          {sessionToken ? (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  setActiveTab('Admin');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                id="mobile-admin-panel-btn"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-xl text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                id="mobile-logout-btn"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setActiveTab('Admin');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer"
              id="mobile-admin-signin"
            >
              Admin Sign In
            </button>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                setActiveTab('Contact');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-center text-sm font-semibold block cursor-pointer"
              id="mobile-lets-connect-btn"
            >
              Let's Connect
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
