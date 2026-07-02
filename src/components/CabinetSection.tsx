import React, { useEffect, useState } from 'react';
import { Search, BookOpen, Download, Link, ThumbsUp, Star, Award, Laptop, Settings, ArrowUpRight, Heart, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Book, ToolkitItem, FavoriteArticle } from '../types';

export default function CabinetSection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [toolkit, setToolkit] = useState<ToolkitItem[]>([]);
  const [favorites, setFavorites] = useState<FavoriteArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/books').then(res => res.json()),
      fetch('/api/toolkit').then(res => res.json()),
      fetch('/api/favorites').then(res => res.json())
    ])
      .then(([booksData, toolkitData, favoritesData]) => {
        if (Array.isArray(booksData)) setBooks(booksData);
        if (Array.isArray(toolkitData)) setToolkit(toolkitData);
        if (Array.isArray(favoritesData)) setFavorites(favoritesData);
      })
      .catch(err => console.error('Error fetching cabinet resources:', err))
      .finally(() => setLoading(false));
  }, []);

  const tabs = ['All', 'Books', 'Toolkit Items', 'Favorite Articles', 'Software', 'Hardware', 'Downloads'];

  const handleDownload = (itemId: string, title: string) => {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'download', targetId: itemId })
    }).catch(e => console.error(e));
    
    alert(`Downloading "${title}" has started. Download metric logged!`);
  };

  // Filter & combine items
  const combinedItems: any[] = [];

  if (activeTab === 'All' || activeTab === 'Books') {
    books.forEach(b => {
      combinedItems.push({
        ...b,
        cabinetType: 'Book',
        displayCategory: b.category,
        image: b.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=150&auto=format&fit=crop'
      });
    });
  }

  if (activeTab === 'All' || activeTab === 'Toolkit Items' || activeTab === 'Software' || activeTab === 'Hardware') {
    toolkit.forEach(t => {
      // Handle sub-filtering
      if (activeTab === 'Software' && t.type !== 'Software') return;
      if (activeTab === 'Hardware' && t.type !== 'Hardware') return;
      combinedItems.push({
        ...t,
        cabinetType: 'Toolkit Item',
        displayCategory: t.category,
        image: t.icon || 'https://img.icons8.com/color/48/settings.png'
      });
    });
  }

  if (activeTab === 'All' || activeTab === 'Favorite Articles' || activeTab === 'Downloads') {
    favorites.forEach(f => {
      if (activeTab === 'Downloads' && !f.downloadUrl) return;
      combinedItems.push({
        ...f,
        cabinetType: 'Favorite Article',
        displayCategory: f.source || 'Medium',
        image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=150&auto=format&fit=crop'
      });
    });
  }

  // Filter by Search Query
  const filteredItems = combinedItems.filter(item => {
    const title = item.title || '';
    const desc = item.author || item.description || item.url || '';
    const cat = item.displayCategory || '';
    return title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
           cat.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="cabinet-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-8 space-y-4" id="cabinet-title-block">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              Cabinet
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              A Curated Library of <span className="text-blue-600">Knowledge & Tools.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              A carefully collected vault of books, digital templates, software setups, and bookmarks that have shaped my entrepreneurial and communications trajectory.
            </p>
          </div>

          {/* Stats Box */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-center" id="cabinet-mini-stats">
            <div className="grid grid-cols-2 gap-4 divide-x divide-slate-100 dark:divide-slate-800">
              <div>
                <span className="text-xl md:text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-display block">120+</span>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Resources</span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-extrabold text-emerald-500 font-display block">30+</span>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Toolkit Assets</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and search box */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4" id="cabinet-filters-bar">
          <div className="flex flex-wrap gap-1.5" id="cabinet-tabs">
            {tabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                  id={`tab-cabinet-${tab.toLowerCase().replace(' ', '-')}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64" id="cabinet-search">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resource titles..."
              className="w-full pl-9 pr-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
        </div>

        {/* Resources Grid */}
        {loading ? (
          <div className="py-24 text-center text-slate-400 font-semibold">Opening resource cabinet...</div>
        ) : filteredItems.length === 0 ? (
          <div className="py-24 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400 text-sm">No items matching the criteria found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="cabinet-items-grid">
            {filteredItems.map((item, idx) => {
              const isBook = item.cabinetType === 'Book';
              const isToolkit = item.cabinetType === 'Toolkit Item';
              const isFavArticle = item.cabinetType === 'Favorite Article';

              return (
                <motion.div
                  key={`${item.cabinetType}-${item.id || idx}`}
                  layout
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  id={`cabinet-card-${item.cabinetType.toLowerCase().replace(' ', '-')}-${item.id || idx}`}
                >
                  <div className="space-y-4">
                    {/* Upper Metadata badges */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">
                        {item.cabinetType}
                      </span>
                      {isBook && item.rating && (
                        <div className="flex items-center space-x-1 text-amber-500 text-xs font-semibold">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{item.rating}/5</span>
                        </div>
                      )}
                    </div>

                    {/* Image and core details */}
                    <div className="flex items-start space-x-3.5">
                      <img
                        src={item.image}
                        alt=""
                        className={`object-cover shadow-sm ${
                          isBook ? 'w-16 h-22 rounded' : 'w-10 h-10 rounded-lg bg-slate-50'
                        }`}
                      />
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight font-display line-clamp-2">
                          {item.title}
                        </h4>
                        
                        {isBook && (
                          <span className="text-[10px] text-slate-400 block mt-1">by {item.author}</span>
                        )}
                        {isToolkit && (
                          <span className="text-[10px] text-slate-400 block mt-1">{item.type}</span>
                        )}
                        {isFavArticle && (
                          <span className="text-[10px] text-slate-400 block mt-1">Source: {item.source}</span>
                        )}

                        <span className="text-[9px] bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 px-2 py-0.5 border border-slate-100 dark:border-slate-850 rounded-md inline-block mt-2">
                          {item.displayCategory}
                        </span>
                      </div>
                    </div>

                    {/* Book recommendations, Toolkit description, Favorite article url summary */}
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3 pt-2">
                      {item.recommendationReason || item.description || `Highly recommended read published at ${item.source || 'community forum'}.`}
                    </p>
                  </div>

                  {/* Actions footer */}
                  <div className="pt-4 border-t border-slate-50 dark:border-slate-850 mt-5 flex items-center justify-between">
                    {isBook && item.amazonUrl && (
                      <a
                        href={item.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline"
                      >
                        <span>View Book</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    
                    {isToolkit && item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline"
                      >
                        <span>Access Tool</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {isFavArticle && item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline"
                      >
                        <span>Read Bookmark</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* If item supports download, provide download button */}
                    {item.downloadUrl && (
                      <button
                        onClick={() => handleDownload(item.id || idx, item.title)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold flex items-center space-x-1 transition-colors cursor-pointer ml-auto"
                        id={`download-btn-${item.id || idx}`}
                      >
                        <Download className="w-3 h-3" />
                        <span>Download PDF</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
