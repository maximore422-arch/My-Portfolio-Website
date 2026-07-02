import React, { useEffect, useState } from 'react';
import { Quote, Linkedin, Play, CheckCircle, Award, Heart, Shield, PlusCircle, ArrowRight, Star, HeartHandshake, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Testimonials');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    organization: '',
    text: '',
    category: 'Colleagues',
    linkedinUrl: '',
    avatar: ''
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTestimonials(data);
        }
      })
      .catch(err => console.error('Error fetching testimonials:', err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    'All Testimonials', 'Colleagues', 'Partners', 'Mentors', 'Clients', 'Participants', 'Friends', 'Founders', 'Community Members'
  ];

  const filtered = testimonials.filter(t => {
    if (selectedCategory === 'All Testimonials') return true;
    return t.category === selectedCategory;
  });

  const values = [
    { title: 'Building meaningful relationships', icon: HeartHandshake },
    { title: 'Empowering others to grow', icon: Award },
    { title: 'Creating solutions that solve real problems', icon: Shield },
    { title: 'Working with integrity and excellence', icon: Star },
    { title: 'Making a positive impact in communities', icon: Heart }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.organization || !formData.text) {
      setFormError('Please fill out all required fields.');
      return;
    }
    setFormLoading(true);
    setFormError(null);

    try {
      const response = await fetch('/api/testimonials/public', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit recommendation.');
      }
      setFormSuccess(true);
      // reset
      setFormData({
        name: '',
        role: '',
        organization: '',
        text: '',
        category: 'Colleagues',
        linkedinUrl: '',
        avatar: ''
      });
    } catch (err: any) {
      setFormError(err.message || 'Error occurred during submission.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-8 space-y-4" id="testimonials-header">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              Voices that Reflect <br />Character. <span className="text-blue-600">Impact. Purpose.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              I'm grateful to work with amazing people and communities. Here is what colleagues, partners, mentors, participants, and founders have to say about working with me.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800 text-center flex flex-col justify-center divide-y divide-slate-800" id="testimonials-stats-card">
            <div className="pb-3 grid grid-cols-3 gap-2">
              <div>
                <span className="text-xl md:text-2xl font-extrabold font-display text-blue-500">50+</span>
                <span className="text-[9px] text-slate-400 block tracking-wider uppercase mt-1">Testimonials</span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-extrabold font-display text-emerald-500">20+</span>
                <span className="text-[9px] text-slate-400 block tracking-wider uppercase mt-1">Organizations</span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-extrabold font-display text-indigo-500">8+</span>
                <span className="text-[9px] text-slate-400 block tracking-wider uppercase mt-1">Countries</span>
              </div>
            </div>
            <div className="pt-3">
              <span className="text-[10px] text-slate-400 font-semibold italic">Based on real collaborative reviews</span>
            </div>
          </div>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4" id="testimonials-tabs-list">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                    : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                }`}
                id={`tab-testimonial-${cat.toLowerCase().replace(' ', '-')}`}
              >
                {cat.replace('All Testimonials', 'All')}
              </button>
            );
          })}
        </div>

        {/* Bottom Area Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="testimonials-split-grid">
          
          {/* Left: Testimonial items list */}
          <div className="lg:col-span-8 space-y-6" id="testimonials-list-column">
            {loading ? (
              <div className="py-12 text-center text-slate-400">Loading reviews...</div>
            ) : filtered.length === 0 ? (
              <div className="py-12 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <p className="text-slate-500 dark:text-slate-400 text-sm">No recommendations found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-cards-grid">
                {filtered.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
                    id={`testimonial-card-${item.id}`}
                  >
                    <div>
                      <Quote className="w-8 h-8 text-blue-100 dark:text-slate-850 mb-3 flex-shrink-0" />
                      <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm italic leading-relaxed mb-6">
                        {item.text}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-850">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'}
                          alt={item.name}
                          className="w-9 h-9 object-cover rounded-full shadow-sm bg-slate-100"
                        />
                        <div>
                          <span className="font-bold text-xs text-slate-900 dark:text-white block">{item.name}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5 leading-snug">{item.role}, {item.organization}</span>
                        </div>
                      </div>

                      {item.linkedinUrl && (
                        <a
                          href={item.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Featured Video reference and Values */}
          <div className="lg:col-span-4 space-y-8" id="testimonials-sidebar">
            
            {/* Video testimonial card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm" id="featured-video-card">
              <span className="text-[10px] bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md inline-block mb-3">
                Featured Video Testimonial
              </span>
              <div className="relative h-44 rounded-xl overflow-hidden mb-4 group" id="video-box-thumbnail">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                  alt="Ethel Cofie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all"
                />
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center" />
                <button
                  onClick={() => setShowVideoModal(true)}
                  className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all absolute cursor-pointer"
                  id="play-video-btn"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Ethel Cofie</h4>
              <p className="text-slate-400 text-xs mb-3">Program Director, GIZ Ghana</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed italic">
                "Maxwell is not just a doer; he is a builder of people, ideas, and ecosystems. He leads with heart..."
              </p>
            </div>

            {/* Values bullet panel */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm" id="values-testimonial-card">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">What I Value Most</h4>
              <div className="space-y-3.5">
                {values.map((v, i) => {
                  const Icon = v.icon;
                  return (
                    <div key={i} className="flex items-start space-x-3 text-xs text-slate-600 dark:text-slate-300" id={`val-bullet-${i}`}>
                      <span className="p-1.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-lg mt-0.5 flex-shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-medium leading-relaxed">{v.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* Leave recommendation block */}
        <div className="mt-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-6" id="leave-recommendation-panel">
          <div className="space-y-1">
            <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Want to leave a recommendation?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">If we've worked together and you'd like to share your experience, I'd truly appreciate your feedback.</p>
          </div>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md cursor-pointer flex-shrink-0"
            id="open-recommendation-form-btn"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Leave a Testimonial</span>
          </button>
        </div>

      </div>

      {/* Video Modal popup */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="video-popup">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVideoModal(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-black rounded-2xl overflow-hidden aspect-video max-w-3xl w-full relative z-10 border border-white/10"
            >
              {/* Mock video frame with high quality backdrop since we don't host actual video, providing elegant illustration */}
              <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center relative p-8 text-center text-white">
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="absolute top-4 right-4 bg-white/10 text-white p-2 rounded-full hover:bg-white/20"
                >
                  ✕
                </button>
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white mb-4 animate-pulse">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <h4 className="text-lg font-bold">Ethel Cofie Testimonial</h4>
                <p className="text-xs text-slate-400 mt-2 max-w-md">"Maxwell's capability to inspire and build structured programs is stellar. He holds deep integrity and has a natural leadership style that brings people together."</p>
                <span className="text-[10px] text-blue-500 font-bold uppercase mt-6 block">GIZ Ghana Ecosystem Program</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Leave Recommendation Form Modal popup */}
      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4" id="submit-recommendation-modal">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowSubmitModal(false);
                setFormSuccess(false);
                setFormError(null);
              }}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 md:p-8 max-w-lg w-full relative border border-slate-100 dark:border-slate-800 z-10"
              id="recommendation-form-card"
            >
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  setFormSuccess(false);
                  setFormError(null);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                ✕
              </button>

              {formSuccess ? (
                <div className="text-center py-6 space-y-4" id="form-success-alert">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Submitted!</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
                    Thank you! Your testimonial has been submitted. To protect platform integrity, new recommendations are reviewed by the moderator before going live.
                  </p>
                  <button
                    onClick={() => {
                      setShowSubmitModal(false);
                      setFormSuccess(false);
                    }}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="recommendation-form">
                  <div>
                    <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Write a Recommendation</h3>
                    <p className="text-xs text-slate-400 mt-1">Thank you for sharing your feedback about our professional collaborations.</p>
                  </div>

                  {formError && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jane Doe"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Relationship *</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      >
                        <option value="Colleagues">Colleague</option>
                        <option value="Partners">Partner / Client</option>
                        <option value="Mentors">Mentor / Advisor</option>
                        <option value="Founders">Founder / Entrepreneur</option>
                        <option value="Participants">Program Participant</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Role *</label>
                      <input
                        type="text"
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        placeholder="e.g. Director, Project Lead"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Organization *</label>
                      <input
                        type="text"
                        required
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. hapaSpace, World Bank"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">LinkedIn Profile Link</label>
                    <input
                      type="url"
                      value={formData.linkedinUrl}
                      onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                      placeholder="e.g. https://linkedin.com/in/username"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Testimonial Text *</label>
                    <textarea
                      required
                      value={formData.text}
                      onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                      rows={4}
                      placeholder="Share your experience working with Maxwell..."
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-500/10 cursor-pointer"
                  >
                    {formLoading ? 'Submitting...' : 'Submit Recommendation'}
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
