import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard, BookOpen, FileCode2, Mic, Heart, Settings,
  FolderArchive, Upload, Plus, Trash2, Edit3, Check, X,
  ShieldCheck, Eye, ThumbsUp, Download, RefreshCw, FileText,
  Lock, Globe, Users, Mail, ArrowUpRight, MessageSquare, PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Article, Project, SpeakingEngagement, Testimonial, SiteSettings, CustomStoryChapter } from '../types';

interface AdminDashboardProps {
  sessionToken: string | null;
  setSessionToken: (token: string | null) => void;
}

export default function AdminDashboard({ sessionToken, setSessionToken }: AdminDashboardProps) {
  // Navigation tabs
  const [adminTab, setAdminTab] = useState<'analytics' | 'articles' | 'projects' | 'speaking' | 'testimonials' | 'settings' | 'media' | 'backup'>('analytics');
  
  // Data lists
  const [articles, setArticles] = useState<Article[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [speaking, setSpeaking] = useState<SpeakingEngagement[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [mediaFiles, setMediaFiles] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  // Loading & operation states
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Edit / Form states
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [mediaUploadUrl, setMediaUploadUrl] = useState('');
  const [mediaCategory, setMediaCategory] = useState('images');

  // Custom Form data structures
  const [articleForm, setArticleForm] = useState({
    title: '',
    summary: '',
    content: '',
    categoryId: '1',
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    tags: 'Innovation, Ecosystem',
    readingTime: 5,
    seoTitle: '',
    seoDescription: '',
    robots: 'index, follow',
    canonicalUrl: '',
    featured: false,
    published: true
  });

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    caseStudy: '',
    category: 'Projects',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    timeline: '2025',
    status: 'Active',
    featured: false,
    githubUrl: '',
    externalUrl: '',
    techStack: 'React, Express',
    partners: 'hapaSpace'
  });

  const [speakingForm, setSpeakingForm] = useState({
    eventTitle: '',
    role: 'Panelist',
    description: '',
    date: '',
    location: '',
    category: 'Conferences'
  });

  const [settingsForm, setSettingsForm] = useState({
    siteName: 'Maxwell Amponsah',
    tagline: 'Ecosystem Builder & Communications Expert',
    brandColor: '#2563EB',
    contactEmail: 'hello@maxwellamponsah.com',
    contactPhone: '+233 24 123 4567',
    linkedinUrl: '',
    twitterUrl: '',
    githubUrl: '',
    footerText: '© 2026 Maxwell Amponsah. All rights reserved.'
  });

  // Fetch all administrative datasets
  const loadDashboardData = () => {
    setLoading(true);
    const headers = { 'Authorization': `Bearer ${sessionToken}` };
    Promise.all([
      fetch('/api/articles').then(res => res.json()),
      fetch('/api/projects').then(res => res.json()),
      fetch('/api/speaking').then(res => res.json()),
      fetch('/api/testimonials').then(res => res.json()),
      fetch('/api/settings').then(res => res.json()),
      fetch('/api/media', { headers }).then(res => res.json()),
      fetch('/api/analytics', { headers }).then(res => res.json())
    ])
      .then(([artData, projData, speakData, testData, settData, mediaData, analyticsData]) => {
        if (Array.isArray(artData)) setArticles(artData);
        if (Array.isArray(projData)) setProjects(projData);
        if (Array.isArray(speakData)) setSpeaking(speakData);
        if (Array.isArray(testData)) setTestimonials(testData);
        if (settData && !settData.error) {
          setSettings(settData);
          setSettingsForm({
            siteName: settData.siteName || '',
            tagline: settData.tagline || '',
            brandColor: settData.brandColor || '',
            contactEmail: settData.contactEmail || '',
            contactPhone: settData.contactPhone || '',
            linkedinUrl: settData.linkedinUrl || '',
            twitterUrl: settData.twitterUrl || '',
            githubUrl: settData.githubUrl || '',
            footerText: settData.footerText || ''
          });
        }
        if (Array.isArray(mediaData)) setMediaFiles(mediaData);
        if (analyticsData && !analyticsData.error) setAnalytics(analyticsData);
      })
      .catch(err => console.error('Error fetching CMS admin metrics:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (sessionToken) {
      loadDashboardData();
    }
  }, [sessionToken]);

  const handleLogout = () => {
    setSessionToken(null);
  };

  // --- ARTICLES CRUD OPERATION ---
  const handleArticleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    const url = editingItem ? `/api/articles/${editingItem.id}` : '/api/articles';
    const method = editingItem ? 'PUT' : 'POST';
    
    // Process tags
    const payload = {
      ...articleForm,
      tags: articleForm.tags.split(',').map(t => t.trim())
    };

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionToken}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setIsAdding(false);
        setEditingItem(null);
        loadDashboardData();
      } else {
        alert('Failed to save article.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleArticleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- PROJECTS CRUD OPERATION ---
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    const url = editingItem ? `/api/projects/${editingItem.id}` : '/api/projects';
    const method = editingItem ? 'PUT' : 'POST';

    const payload = {
      ...projectForm,
      techStack: projectForm.techStack.split(',').map(t => t.trim()),
      partners: projectForm.partners.split(',').map(p => p.trim())
    };

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionToken}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setIsAdding(false);
        setEditingItem(null);
        loadDashboardData();
      } else {
        alert('Failed to save project.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleProjectDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- SPEAKING CRUD OPERATION ---
  const handleSpeakingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    const url = editingItem ? `/api/speaking/${editingItem.id}` : '/api/speaking';
    const method = editingItem ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionToken}`
        },
        body: JSON.stringify(speakingForm)
      });
      if (res.ok) {
        setIsAdding(false);
        setEditingItem(null);
        loadDashboardData();
      } else {
        alert('Failed to save speaking engagement.');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSpeakingDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this speaking engagement?')) return;
    try {
      const res = await fetch(`/api/speaking/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- TESTIMONIAL MODERATION ---
  const handleApproveTestimonial = async (id: string) => {
    try {
      const res = await fetch(`/api/testimonials/${id}/approve`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleRejectTestimonial = async (id: string) => {
    if (!confirm('Are you sure you want to reject and delete this recommendation?')) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- MEDIA LIBRARY UPLOAD ---
  const handleMediaUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaUploadUrl) return;
    setActionLoading(true);

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionToken}`
        },
        body: JSON.stringify({ url: mediaUploadUrl, category: mediaCategory })
      });
      if (res.ok) {
        setMediaUploadUrl('');
        loadDashboardData();
      } else {
        alert('Upload failed. URL may be invalid.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleMediaDelete = async (filename: string) => {
    if (!confirm('Delete this file?')) return;
    try {
      const res = await fetch(`/api/media/${filename}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${sessionToken}` }
      });
      if (res.ok) loadDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // --- SETTINGS UPDATE ---
  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionToken}`
        },
        body: JSON.stringify(settingsForm)
      });
      if (res.ok) {
        alert('Settings persisted successfully!');
        loadDashboardData();
      } else {
        alert('Failed to update site configuration.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // --- DB BACKUP & RESTORE ---
  const handleBackupExport = () => {
    window.open(`/api/backup/export?token=${sessionToken}`, '_blank');
  };

  const handleRestoreImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!confirm('WARNING: Restoring will completely overwrite the existing database contents. Proceed?')) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const json = JSON.parse(evt.target?.result as string);
        const res = await fetch('/api/backup/restore', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${sessionToken}`
          },
          body: JSON.stringify({ backup: json })
        });
        const data = await res.json();
        if (res.ok) {
          alert('Database restored successfully! Refreshing...');
          loadDashboardData();
        } else {
          alert(`Restore failed: ${data.error}`);
        }
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="py-12 bg-slate-100 dark:bg-slate-950 min-h-screen" id="admin-dashboard-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper title bar with security credentials status */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-900 text-white rounded-2xl p-6 shadow-lg mb-8 border border-slate-800" id="admin-top-menu">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="p-1 bg-blue-600 rounded">
                <ShieldCheck className="w-4 h-4 text-white" />
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Authenticated Session</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-display">Maxwell's Administrative Console</h2>
          </div>

          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button
              onClick={loadDashboardData}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
              title="Refresh console datasets"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer"
            >
              Logout Admin
            </button>
          </div>
        </div>

        {/* Dynamic Nav Panels Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="admin-panel-grid">
          
          {/* Left Column: Administrative Categories selectors */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-5 rounded-2xl shadow-sm h-fit space-y-2" id="admin-nav-rail">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-3 block">Category Management</h3>
            
            {[
              { id: 'analytics', label: 'Console Analytics', icon: LayoutDashboard },
              { id: 'articles', label: 'Blogging Engine (CMS)', icon: BookOpen },
              { id: 'projects', label: 'Work Portfolio (CMS)', icon: FileCode2 },
              { id: 'speaking', label: 'Speaker Sheets (CMS)', icon: Mic },
              { id: 'testimonials', label: 'Testimonial Inbox', icon: Heart },
              { id: 'media', label: 'Media Library Manager', icon: FolderArchive },
              { id: 'settings', label: 'Site Configuration', icon: Settings },
              { id: 'backup', label: 'Backup & Restore', icon: Download }
            ].map((tab) => {
              const IconComp = tab.icon;
              const active = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setAdminTab(tab.id as any);
                    setIsAdding(false);
                    setEditingItem(null);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                  id={`admin-tab-btn-${tab.id}`}
                >
                  <span className="flex items-center space-x-2.5">
                    <IconComp className="w-4 h-4 flex-shrink-0" />
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active management Workspace */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-sm min-h-[500px]" id="admin-workspace-panel">
            
            {loading ? (
              <div className="py-24 text-center text-slate-400 font-semibold flex flex-col items-center justify-center space-y-3">
                <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
                <span>Synchronizing administrative datasets...</span>
              </div>
            ) : (
              <div className="animate-fade-in" id="admin-active-view">
                
                {/* 1. ANALYTICS PANEL */}
                {adminTab === 'analytics' && analytics && (
                  <div className="space-y-6" id="view-analytics">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white border-b pb-2">Administrative Analytics Overview</h3>
                    
                    {/* Basic counters strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl shadow-sm">
                        <span className="text-2xl font-bold font-display text-blue-600 dark:text-blue-400 block">{analytics.visitors || 450}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Console Visitors</span>
                      </div>
                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl shadow-sm">
                        <span className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400 block">{analytics.pageviews || 1200}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Page Views</span>
                      </div>
                      <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl shadow-sm">
                        <span className="text-2xl font-bold font-display text-indigo-600 dark:text-indigo-400 block">{analytics.downloads || 48}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Resource Downloads</span>
                      </div>
                      <div className="p-4 bg-purple-500/5 border border-purple-500/10 rounded-2xl shadow-sm">
                        <span className="text-2xl font-bold font-display text-purple-600 dark:text-purple-400 block">{analytics.subscribers || 1200}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Subscribers</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      {/* Popular Articles */}
                      <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
                          <BookOpen className="w-4 h-4 text-blue-500" />
                          <span>Highly Viewed Articles</span>
                        </h4>
                        <div className="space-y-2">
                          {articles.slice(0, 4).map((art, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800" id={`popular-art-item-${idx}`}>
                              <span className="font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{art.title}</span>
                              <div className="flex items-center space-x-2 text-[10px] text-slate-400 flex-shrink-0 ml-2">
                                <span className="flex items-center space-x-0.5"><Eye className="w-3 h-3" /> <span>{art.views}</span></span>
                                <span className="flex items-center space-x-0.5"><ThumbsUp className="w-3 h-3" /> <span>{art.likes}</span></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Geo country lists mapping dashboard requirements */}
                      <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
                          <Globe className="w-4 h-4 text-emerald-500" />
                          <span>Geographic Inbound Traffic</span>
                        </h4>
                        <div className="space-y-2">
                          {[
                            { country: 'Ghana (Kumasi, Accra)', percentage: '68%', visitors: 306 },
                            { country: 'United States', percentage: '15%', visitors: 67 },
                            { country: 'United Kingdom', percentage: '8%', visitors: 36 },
                            { country: 'Germany', percentage: '5%', visitors: 22 },
                            { country: 'Kenya', percentage: '4%', visitors: 19 }
                          ].map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800" id={`geo-item-${idx}`}>
                              <span className="font-semibold text-slate-700 dark:text-slate-300">{item.country}</span>
                              <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold">
                                <span>{item.visitors} users</span>
                                <span className="text-blue-600 dark:text-blue-400">{item.percentage}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Popular projects and newsletter signups summary */}
                    <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 pt-4">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Audience Submission Logging</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Newsletter subscribers count</span>
                          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">1,248</span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Contact form messages</span>
                          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">12 Pending</span>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. ARTICLES PANEL (CMS) */}
                {adminTab === 'articles' && (
                  <div className="space-y-6" id="view-articles-cms">
                    <div className="flex justify-between items-center border-b pb-2">
                      <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">Blogging Engine Article CMS</h3>
                      {!isAdding && !editingItem && (
                        <button
                          onClick={() => {
                            setIsAdding(true);
                            setArticleForm({
                              title: '',
                              summary: '',
                              content: '',
                              categoryId: '1',
                              featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
                              tags: 'Innovation, Ecosystem',
                              readingTime: 5,
                              seoTitle: '',
                              seoDescription: '',
                              robots: 'index, follow',
                              canonicalUrl: '',
                              featured: false,
                              published: true
                            });
                          }}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center space-x-1 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Create Article</span>
                        </button>
                      )}
                    </div>

                    {isAdding || editingItem ? (
                      <form onSubmit={handleArticleSubmit} className="space-y-4" id="article-cms-form">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                            {editingItem ? 'Edit Article Document' : 'Create Article Document'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAdding(false);
                              setEditingItem(null);
                            }}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Title *</label>
                            <input
                              type="text"
                              required
                              value={articleForm.title}
                              onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Featured Image URL</label>
                            <input
                              type="text"
                              value={articleForm.featuredImage}
                              onChange={(e) => setArticleForm({ ...articleForm, featuredImage: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
                            <select
                              value={articleForm.categoryId}
                              onChange={(e) => setArticleForm({ ...articleForm, categoryId: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            >
                              <option value="1">Innovation</option>
                              <option value="2">Leadership</option>
                              <option value="3">Entrepreneurship</option>
                              <option value="4">Communication</option>
                              <option value="5">Technology</option>
                              <option value="6">Personal Growth</option>
                              <option value="7">Faith</option>
                              <option value="8">Life Lessons</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Reading Time (Minutes)</label>
                            <input
                              type="number"
                              value={articleForm.readingTime}
                              onChange={(e) => setArticleForm({ ...articleForm, readingTime: parseInt(e.target.value) || 5 })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tags (Comma separated)</label>
                            <input
                              type="text"
                              value={articleForm.tags}
                              onChange={(e) => setArticleForm({ ...articleForm, tags: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">SEO Description Summary *</label>
                          <input
                            type="text"
                            required
                            value={articleForm.summary}
                            onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Article Body Content *</label>
                          <textarea
                            required
                            rows={8}
                            value={articleForm.content}
                            onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                            placeholder="Supports standard titles using ## headers"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-850">
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Publish Settings</span>
                            <div className="flex flex-wrap gap-4 text-xs font-semibold">
                              <label className="flex items-center space-x-1.5">
                                <input
                                  type="checkbox"
                                  checked={articleForm.featured}
                                  onChange={(e) => setArticleForm({ ...articleForm, featured: e.target.checked })}
                                />
                                <span>Featured Post Badge</span>
                              </label>
                              <label className="flex items-center space-x-1.5">
                                <input
                                  type="checkbox"
                                  checked={articleForm.published}
                                  onChange={(e) => setArticleForm({ ...articleForm, published: e.target.checked })}
                                />
                                <span>Publish instantly</span>
                              </label>
                            </div>
                          </div>
                          
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Robots Meta tag value</span>
                            <input
                              type="text"
                              value={articleForm.robots}
                              onChange={(e) => setArticleForm({ ...articleForm, robots: e.target.value })}
                              className="w-full px-3.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer"
                        >
                          {actionLoading ? 'Saving...' : 'Commit Article Document'}
                        </button>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        {articles.map((art) => (
                          <div key={art.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl" id={`admin-art-row-${art.id}`}>
                            <div>
                              <h4 className="font-bold text-sm text-slate-900 dark:text-white font-display">{art.title}</h4>
                              <p className="text-slate-400 text-xs mt-0.5 line-clamp-1">{art.summary}</p>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                              <button
                                onClick={() => {
                                  setEditingItem(art);
                                  setArticleForm({
                                    title: art.title,
                                    summary: art.summary,
                                    content: art.content,
                                    categoryId: art.categoryId,
                                    featuredImage: art.featuredImage,
                                    tags: art.tags.join(', '),
                                    readingTime: art.readingTime,
                                    seoTitle: art.seoTitle || '',
                                    seoDescription: art.seoDescription || '',
                                    robots: art.robots || 'index, follow',
                                    canonicalUrl: art.canonicalUrl || '',
                                    featured: art.featured,
                                    published: art.published
                                  });
                                }}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg hover:text-blue-600 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleArticleDelete(art.id)}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. PROJECTS PANEL (CMS) */}
                {adminTab === 'projects' && (
                  <div className="space-y-6" id="view-projects-cms">
                    <div className="flex justify-between items-center border-b pb-2">
                      <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">Work Portfolio Projects CMS</h3>
                      {!isAdding && !editingItem && (
                        <button
                          onClick={() => {
                            setIsAdding(true);
                            setProjectForm({
                              title: '',
                              description: '',
                              caseStudy: '',
                              category: 'Projects',
                              image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
                              timeline: '2025',
                              status: 'Active',
                              featured: false,
                              githubUrl: '',
                              externalUrl: '',
                              techStack: 'React, Express',
                              partners: 'hapaSpace'
                            });
                          }}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center space-x-1 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Create Project</span>
                        </button>
                      )}
                    </div>

                    {isAdding || editingItem ? (
                      <form onSubmit={handleProjectSubmit} className="space-y-4" id="project-cms-form">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                            {editingItem ? 'Edit Project Document' : 'Create Project Document'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAdding(false);
                              setEditingItem(null);
                            }}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Title *</label>
                            <input
                              type="text"
                              required
                              value={projectForm.title}
                              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Primary Banner Image URL</label>
                            <input
                              type="text"
                              value={projectForm.image}
                              onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
                            <select
                              value={projectForm.category}
                              onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            >
                              <option value="Projects">Projects</option>
                              <option value="Programs">Programs</option>
                              <option value="Events">Events</option>
                              <option value="Design & Media">Design & Media</option>
                              <option value="Partnerships">Partnerships</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Timeline</label>
                            <input
                              type="text"
                              value={projectForm.timeline}
                              onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                              placeholder="e.g. 2024 - Present"
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Status</label>
                            <select
                              value={projectForm.status}
                              onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            >
                              <option value="Active">Active</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Skills & Tools (Comma separated)</label>
                            <input
                              type="text"
                              value={projectForm.techStack}
                              onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Partners & Stakeholders (Comma separated)</label>
                            <input
                              type="text"
                              value={projectForm.partners}
                              onChange={(e) => setProjectForm({ ...projectForm, partners: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">GitHub Link</label>
                            <input
                              type="url"
                              value={projectForm.githubUrl}
                              onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Live URL Link</label>
                            <input
                              type="url"
                              value={projectForm.externalUrl}
                              onChange={(e) => setProjectForm({ ...projectForm, externalUrl: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Short Summary description *</label>
                          <input
                            type="text"
                            required
                            value={projectForm.description}
                            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Immersive Case Study Text *</label>
                          <textarea
                            required
                            rows={6}
                            value={projectForm.caseStudy}
                            onChange={(e) => setProjectForm({ ...projectForm, caseStudy: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                          />
                        </div>

                        <div>
                          <label className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 uppercase">
                            <input
                              type="checkbox"
                              checked={projectForm.featured}
                              onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                            />
                            <span>Featured Project Badge</span>
                          </label>
                        </div>

                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer"
                        >
                          {actionLoading ? 'Saving...' : 'Commit Project Document'}
                        </button>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        {projects.map((proj) => (
                          <div key={proj.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl" id={`admin-proj-row-${proj.id}`}>
                            <div>
                              <h4 className="font-bold text-sm text-slate-900 dark:text-white font-display">{proj.title}</h4>
                              <p className="text-slate-400 text-xs mt-0.5">{proj.category} • {proj.timeline}</p>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                              <button
                                onClick={() => {
                                  setEditingItem(proj);
                                  setProjectForm({
                                    title: proj.title,
                                    description: proj.description,
                                    caseStudy: proj.caseStudy || '',
                                    category: proj.category,
                                    image: proj.image,
                                    timeline: proj.timeline,
                                    status: proj.status,
                                    featured: proj.featured,
                                    githubUrl: proj.githubUrl || '',
                                    externalUrl: proj.externalUrl || '',
                                    techStack: proj.techStack.join(', '),
                                    partners: proj.partners.join(', ')
                                  });
                                }}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg hover:text-blue-600 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleProjectDelete(proj.id)}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 4. SPEAKING PANEL (CMS) */}
                {adminTab === 'speaking' && (
                  <div className="space-y-6" id="view-speaking-cms">
                    <div className="flex justify-between items-center border-b pb-2">
                      <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">Speaking Engagement CMS</h3>
                      {!isAdding && !editingItem && (
                        <button
                          onClick={() => {
                            setIsAdding(true);
                            setSpeakingForm({
                              eventTitle: '',
                              role: 'Panelist',
                              description: '',
                              date: '',
                              location: '',
                              category: 'Conferences'
                            });
                          }}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center space-x-1 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Create Speaking Item</span>
                        </button>
                      )}
                    </div>

                    {isAdding || editingItem ? (
                      <form onSubmit={handleSpeakingSubmit} className="space-y-4" id="speaking-cms-form">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                            {editingItem ? 'Edit Speaking Session' : 'Create Speaking Session'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAdding(false);
                              setEditingItem(null);
                            }}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Event / Talk Title *</label>
                          <input
                            type="text"
                            required
                            value={speakingForm.eventTitle}
                            onChange={(e) => setSpeakingForm({ ...speakingForm, eventTitle: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Role *</label>
                            <input
                              type="text"
                              required
                              value={speakingForm.role}
                              onChange={(e) => setSpeakingForm({ ...speakingForm, role: e.target.value })}
                              placeholder="e.g. Lead Panelist, Facilitator"
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
                            <select
                              value={speakingForm.category}
                              onChange={(e) => setSpeakingForm({ ...speakingForm, category: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            >
                              <option value="Conferences">Conferences</option>
                              <option value="Panel Discussions">Panel Discussions</option>
                              <option value="Workshops">Workshops</option>
                              <option value="Training Sessions">Training Sessions</option>
                              <option value="Webinars">Webinars</option>
                              <option value="Podcast">Podcast</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Date *</label>
                            <input
                              type="text"
                              required
                              value={speakingForm.date}
                              onChange={(e) => setSpeakingForm({ ...speakingForm, date: e.target.value })}
                              placeholder="e.g. October 2024"
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Location *</label>
                            <input
                              type="text"
                              required
                              value={speakingForm.location}
                              onChange={(e) => setSpeakingForm({ ...speakingForm, location: e.target.value })}
                              placeholder="e.g. Kumasi, Ghana"
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Talk / Workshop Summary description *</label>
                          <textarea
                            required
                            rows={4}
                            value={speakingForm.description}
                            onChange={(e) => setSpeakingForm({ ...speakingForm, description: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer"
                        >
                          {actionLoading ? 'Saving...' : 'Commit Speaking Session'}
                        </button>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        {speaking.map((talk) => (
                          <div key={talk.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl" id={`admin-spk-row-${talk.id}`}>
                            <div>
                              <h4 className="font-bold text-sm text-slate-900 dark:text-white font-display">{talk.eventTitle}</h4>
                              <p className="text-slate-400 text-xs mt-0.5">{talk.role} • {talk.location} ({talk.date})</p>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                              <button
                                onClick={() => {
                                  setEditingItem(talk);
                                  setSpeakingForm({
                                    eventTitle: talk.eventTitle,
                                    role: talk.role,
                                    description: talk.description,
                                    date: talk.date,
                                    location: talk.location,
                                    category: talk.category
                                  });
                                }}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg hover:text-blue-600 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleSpeakingDelete(talk.id)}
                                className="p-1.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. TESTIMONIAL MODERATION */}
                {adminTab === 'testimonials' && (
                  <div className="space-y-6" id="view-testimonials-cms">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white border-b pb-2">Recommendation Inbox & Moderation</h3>
                    
                    <div className="space-y-4" id="testimonials-moderation-list">
                      {testimonials.map((item) => {
                        const approved = item.status === 'Approved';
                        return (
                          <div key={item.id} className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col md:flex-row justify-between items-start md:items-center gap-4" id={`moderation-row-${item.id}`}>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <img src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'} alt="" className="w-8 h-8 rounded-full object-cover" />
                                <div>
                                  <span className="font-bold text-xs text-slate-900 dark:text-white block">{item.name}</span>
                                  <span className="text-[10px] text-slate-400 block">{item.role}, {item.organization}</span>
                                </div>
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed max-w-2xl">
                                "{item.text}"
                              </p>
                              
                              <div className="flex items-center space-x-1.5 pt-1">
                                <span className="text-[9px] font-bold text-slate-400 uppercase">Category:</span>
                                <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded font-semibold">{item.category}</span>
                                
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded ml-2 ${
                                  approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {item.status}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2 flex-shrink-0">
                              {!approved && (
                                <button
                                  onClick={() => handleApproveTestimonial(item.id)}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg flex items-center space-x-1 cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Approve</span>
                                </button>
                              )}
                              <button
                                onClick={() => handleRejectTestimonial(item.id)}
                                className="px-3 py-1.5 bg-white dark:bg-slate-900 text-red-600 border border-slate-100 dark:border-slate-800 hover:bg-red-50 text-[10px] font-bold rounded-lg flex items-center space-x-1 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 6. MEDIA LIBRARY MANAGER */}
                {adminTab === 'media' && (
                  <div className="space-y-6" id="view-media-cms">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white border-b pb-2">Centralized Media Library Manager</h3>
                    
                    {/* Upload URL form */}
                    <form onSubmit={handleMediaUpload} className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-150 dark:border-slate-850 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 items-end" id="media-upload-form">
                      <div className="md:col-span-6">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Image/Asset Remote URL Link</label>
                        <input
                          type="url"
                          required
                          value={mediaUploadUrl}
                          onChange={(e) => setMediaUploadUrl(e.target.value)}
                          placeholder="Paste image Unsplash, Imgur or Cloud URL link"
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Media Category</label>
                        <select
                          value={mediaCategory}
                          onChange={(e) => setMediaCategory(e.target.value)}
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                        >
                          <option value="images">images</option>
                          <option value="documents">documents</option>
                          <option value="presentations">presentations</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="md:col-span-3 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{actionLoading ? 'Uploading...' : 'Save File'}</span>
                      </button>
                    </form>

                    {/* Media files grid mapping layout */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="media-library-grid">
                      {mediaFiles.map((file, idx) => (
                        <div key={idx} className="border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl text-center relative group" id={`media-card-${idx}`}>
                          <img src={file.url} alt="" className="w-full h-24 object-cover rounded-lg mb-2 bg-white" />
                          <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block truncate">{file.name}</span>
                          <span className="text-[8px] text-slate-400 uppercase font-bold tracking-wider mt-0.5 block">{file.category}</span>
                          
                          <button
                            onClick={() => handleMediaDelete(file.name)}
                            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. SITE SETTINGS PANEL */}
                {adminTab === 'settings' && (
                  <div className="space-y-6" id="view-settings-cms">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white border-b pb-2">Global Site Settings & Branding</h3>
                    
                    <form onSubmit={handleSettingsSubmit} className="space-y-4" id="global-settings-form">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Brand Name / Logo Text *</label>
                          <input
                            type="text"
                            required
                            value={settingsForm.siteName}
                            onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tagline Phrase *</label>
                          <input
                            type="text"
                            required
                            value={settingsForm.tagline}
                            onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Brand Hex Accent Color</label>
                          <input
                            type="color"
                            value={settingsForm.brandColor}
                            onChange={(e) => setSettingsForm({ ...settingsForm, brandColor: e.target.value })}
                            className="w-full h-8 px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Contact Email *</label>
                          <input
                            type="email"
                            required
                            value={settingsForm.contactEmail}
                            onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Contact Telephone *</label>
                          <input
                            type="text"
                            required
                            value={settingsForm.contactPhone}
                            onChange={(e) => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-xl">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">LinkedIn Profile</label>
                          <input
                            type="text"
                            value={settingsForm.linkedinUrl}
                            onChange={(e) => setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Twitter URL</label>
                          <input
                            type="text"
                            value={settingsForm.twitterUrl}
                            onChange={(e) => setSettingsForm({ ...settingsForm, twitterUrl: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">GitHub Account URL</label>
                          <input
                            type="text"
                            value={settingsForm.githubUrl}
                            onChange={(e) => setSettingsForm({ ...settingsForm, githubUrl: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Footer copyright text</label>
                        <input
                          type="text"
                          value={settingsForm.footerText}
                          onChange={(e) => setSettingsForm({ ...settingsForm, footerText: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer animate-pulse-slow"
                      >
                        {actionLoading ? 'Updating config...' : 'Commit Settings Update'}
                      </button>
                    </form>
                  </div>
                )}

                {/* 8. BACKUP & RESTORE PANEL */}
                {adminTab === 'backup' && (
                  <div className="space-y-6" id="view-backup-cms">
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white border-b pb-2">Database Backup & Recovery Services</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      {/* Export */}
                      <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col justify-between" id="backup-export-box">
                        <div className="space-y-2">
                          <span className="p-2 bg-blue-500/10 text-blue-600 rounded-xl inline-block">
                            <Download className="w-5 h-5" />
                          </span>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">Export Database Backups</h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Downloads a full JSON snapshot containing all of Maxwell's articles, projects, speaking engagements, testimonials, logs, tasks, and settings locally. Safe, immediate, and fully structured.
                          </p>
                        </div>
                        <button
                          onClick={handleBackupExport}
                          className="mt-6 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow-md cursor-pointer"
                        >
                          Export Database JSON
                        </button>
                      </div>

                      {/* Import */}
                      <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col justify-between" id="backup-restore-box">
                        <div className="space-y-2">
                          <span className="p-2 bg-red-500/10 text-red-600 rounded-xl inline-block">
                            <RefreshCw className="w-5 h-5" />
                          </span>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">Restore Database snapshot</h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Uploads a previously exported administrative JSON backup file to overwrite current database datasets instantly. Action is immediate and irreversibly replaces file contents.
                          </p>
                        </div>
                        
                        <div className="mt-6 relative">
                          <input
                            type="file"
                            accept=".json"
                            onChange={handleRestoreImport}
                            className="hidden"
                            id="db-restore-file-input"
                          />
                          <label
                            htmlFor="db-restore-file-input"
                            className="w-full py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 text-xs font-semibold rounded-xl text-center shadow-md cursor-pointer block border border-slate-150 dark:border-slate-800"
                          >
                            Upload and Restore Snapshot
                          </label>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
