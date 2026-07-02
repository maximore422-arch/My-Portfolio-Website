import React, { useEffect, useState } from 'react';
import { Search, Calendar, Clock, ThumbsUp, Eye, Share2, Mail, ArrowRight, BookOpen, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Article, Category } from '../types';

export default function WritingSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);
  
  // Newsletter subscribe states
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subSuccess, setSubSuccess] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/articles').then(res => res.json()),
      fetch('/api/categories').then(res => res.json())
    ])
      .then(([articlesData, categoriesData]) => {
        if (Array.isArray(articlesData)) setArticles(articlesData);
        if (Array.isArray(categoriesData)) setCategories(categoriesData);
      })
      .catch(err => console.error('Error loading writing data:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    setSubError(null);
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to subscribe.');
      setSubSuccess(true);
      setEmail('');
    } catch (err: any) {
      setSubError(err.message);
    } finally {
      setSubSubscribingFalse();
    }
  };

  const setSubSubscribingFalse = () => {
    setSubscribing(false);
  };

  const handleLike = async (artId: string) => {
    if (likedArticles.includes(artId)) return;
    try {
      const res = await fetch(`/api/articles/${artId}/like`, { method: 'POST' });
      if (res.ok) {
        setLikedArticles([...likedArticles, artId]);
        setArticles(prev => prev.map(a => a.id === artId ? { ...a, likes: a.likes + 1 } : a));
        if (readingArticle && readingArticle.id === artId) {
          setReadingArticle(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenArticle = async (art: Article) => {
    setReadingArticle(art);
    try {
      await fetch(`/api/articles/${art.id}/view`, { method: 'POST' });
      setArticles(prev => prev.map(a => a.id === art.id ? { ...a, views: a.views + 1 } : a));
    } catch (e) {
      console.error(e);
    }
  };

  // Filter logic
  const filteredArticles = articles.filter(art => {
    const matchesCategory = selectedCategory === 'All' || (() => {
      const cat = categories.find(c => c.name === selectedCategory);
      return cat ? art.categoryId === cat.id : false;
    })();
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const popularTopics = [
    { name: 'Innovation', count: 12 },
    { name: 'Leadership', count: 10 },
    { name: 'Entrepreneurship', count: 9 },
    { name: 'Personal Growth', count: 8 },
    { name: 'Communication', count: 7 },
    { name: 'Life Lessons', count: 6 },
    { name: 'Faith', count: 5 }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="writing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-12" id="writing-header">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
            My Writing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white mt-2 mb-4 leading-tight">
            Ideas, Lessons & <br />Stories <span className="text-blue-600">from the Journey.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed text-sm md:text-base">
            This is where I share my thoughts on innovation, leadership, entrepreneurship, technology, communication, and faith. Lessons from the field. Stories from real experiences. Reflections on growth, purpose, and impact.
          </p>
        </div>

        {/* Top Mini Newsletter Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm mb-12" id="writing-top-news">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-1">
              <h4 className="text-base font-bold text-slate-900 dark:text-white font-display">Get my latest articles direct to your inbox</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Join a community of 1,200+ ecosystem builders, change-makers, and curious learners.</p>
            </div>
            <div className="md:col-span-5">
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-grow px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  required
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1 flex-shrink-0 cursor-pointer"
                >
                  {subscribing ? 'Loading...' : 'Subscribe'}
                </button>
              </form>
              {subSuccess && <p className="text-xs text-emerald-500 mt-2 font-medium">✓ Subscribed successfully!</p>}
              {subError && <p className="text-xs text-red-500 mt-2 font-medium">⚠ {subError}</p>}
            </div>
          </div>
        </div>

        {/* Categories Tabs & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4" id="writing-filter-bar">
          <div className="flex flex-wrap gap-1.5" id="writing-tabs-list">
            {['All', 'Innovation', 'Leadership', 'Entrepreneurship', 'Communication', 'Technology', 'Personal Growth', 'Faith', 'Life Lessons'].map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setSelectedCategory(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                  id={`tab-art-${tab.toLowerCase().replace(' ', '-')}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64" id="writing-search">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 pr-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
        </div>

        {/* Main Content Splitted Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="writing-grid-container">
          
          {/* Left: Articles List */}
          <div className="lg:col-span-8 space-y-6" id="writing-list-column">
            {loading ? (
              <div className="py-12 text-center text-slate-400 font-medium">Fetching publications...</div>
            ) : filteredArticles.length === 0 ? (
              <div className="py-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-slate-500 dark:text-slate-400 text-sm">No articles found matching the filters.</p>
              </div>
            ) : (
              <div className="space-y-6" id="articles-cards-container">
                {filteredArticles.map((art) => (
                  <motion.div
                    key={art.id}
                    layout
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-12 gap-5"
                    id={`art-card-${art.id}`}
                  >
                    <div className="md:col-span-4 h-40 rounded-xl overflow-hidden">
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="md:col-span-8 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-1">
                          {categories.find(c => c.id === art.categoryId)?.name || 'Reflections'}
                        </span>
                        <h3 className="text-base font-bold font-display text-slate-950 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          {art.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-850">
                        <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-semibold">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(art.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{art.readingTime} min read</span>
                          </span>
                        </div>
                        <button
                          onClick={() => handleOpenArticle(art)}
                          className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-0.5 hover:underline cursor-pointer"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Featured Article, Topics, Latest Thoughts */}
          <div className="lg:col-span-4 space-y-8" id="writing-sidebar">
            
            {/* Featured Post panel */}
            {featuredArticle && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="featured-article-card">
                <span className="text-[10px] bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 font-bold uppercase tracking-widest px-2 py-0.5 rounded-md inline-block mb-3">
                  Featured Article
                </span>
                <div className="h-40 rounded-xl overflow-hidden mb-4">
                  <img src={featuredArticle.featuredImage} alt={featuredArticle.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white mb-2 leading-tight hover:text-blue-600 transition-colors cursor-pointer" onClick={() => handleOpenArticle(featuredArticle)}>
                  {featuredArticle.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
                  {featuredArticle.summary}
                </p>
                <button
                  onClick={() => handleOpenArticle(featuredArticle)}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Popular Topics panel */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="popular-topics-card">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Popular Topics</h4>
              <div className="space-y-2">
                {popularTopics.map((topic, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setSelectedCategory(topic.name);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 py-1 border-b border-slate-50 dark:border-slate-850 cursor-pointer"
                    id={`topic-${topic.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <span>{topic.name}</span>
                    <span className="bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full font-bold">
                      {topic.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Latest thoughts preview */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="latest-thoughts-card">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Latest Thoughts</h4>
              <div className="space-y-3">
                {articles.slice(0, 3).map((art, i) => (
                  <div
                    key={i}
                    onClick={() => handleOpenArticle(art)}
                    className="flex items-center space-x-3 hover:bg-slate-50 dark:hover:bg-slate-850 p-1 rounded-xl transition-all cursor-pointer"
                    id={`latest-thought-item-${i}`}
                  >
                    <img src={art.featuredImage} alt="" className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                    <div>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 leading-snug">
                        {art.title}
                      </span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">
                        {new Date(art.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Immersive distraction-free Reading modal */}
      <AnimatePresence>
        {readingArticle && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4" id="reading-modal-container">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Reading dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto relative border border-slate-100 dark:border-slate-800 z-10"
              id="article-reading-dialog"
            >
              {/* Header Image banner */}
              <div className="relative h-56 md:h-72 w-full">
                <img
                  src={readingArticle.featuredImage}
                  alt={readingArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <button
                  onClick={() => setReadingArticle(null)}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/25 backdrop-blur-md text-white rounded-full p-2 border border-white/10 transition-colors cursor-pointer"
                  id="close-reading-btn"
                >
                  <span className="block w-5 h-5 font-bold text-center leading-5 select-none">✕</span>
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs bg-blue-600 text-white font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm mb-2 inline-block">
                    {categories.find(c => c.id === readingArticle.categoryId)?.name || 'Ecosystem reflections'}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold font-display leading-tight">{readingArticle.title}</h3>
                </div>
              </div>

              {/* Reading details & content */}
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Meta details bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-850 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      <span>{new Date(readingArticle.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{readingArticle.readingTime} min read</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Eye className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{readingArticle.views + 1} views</span>
                    </span>
                  </div>

                  {/* Like / Share Buttons */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(readingArticle.id)}
                      className={`px-3 py-1.5 rounded-xl border flex items-center space-x-1.5 transition-all cursor-pointer ${
                        likedArticles.includes(readingArticle.id)
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 border-blue-500/20 font-bold'
                          : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                      }`}
                      id={`like-btn-${readingArticle.id}`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{readingArticle.likes}</span>
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Copied link to clipboard!');
                      }}
                      className="p-1.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850"
                      title="Share Article"
                    >
                      <Share2 className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                  </div>
                </div>

                {/* Article Content Render */}
                <div className="markdown-body" id="article-markdown-body">
                  {/* Since content might be Markdown, we can render it cleanly with custom base headers */}
                  {readingArticle.content.split('\n').map((line, idx) => {
                    if (line.startsWith('## ')) {
                      return <h2 key={idx} className="text-xl font-bold font-display text-slate-900 dark:text-white mt-6 mb-3">{line.replace('## ', '')}</h2>;
                    }
                    if (line.startsWith('### ')) {
                      return <h3 key={idx} className="text-base font-bold font-display text-slate-800 dark:text-slate-100 mt-5 mb-2">{line.replace('### ', '')}</h3>;
                    }
                    if (line.startsWith('* "')) {
                      return (
                        <blockquote key={idx} className="pl-4 border-l-4 border-blue-600 italic my-4 text-slate-700 dark:text-slate-300">
                          {line.replace('* ', '')}
                        </blockquote>
                      );
                    }
                    if (line.trim()) {
                      return <p key={idx} className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">{line}</p>;
                    }
                    return null;
                  })}
                </div>

                {/* Writer Biography signature footer */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-850 flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-sm font-display shadow-md">
                    MA
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 dark:text-white block">Maxwell Amponsah</span>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">Project Officer at hapaSpace. Passionate about structuring youth capacity and technology ecosystems.</p>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
