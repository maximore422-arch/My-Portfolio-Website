import React, { useEffect, useState } from 'react';
import { ArrowRight, Search, SlidersHorizontal, Calendar, Users, Briefcase, FileText, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface MyWorkSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function MyWorkSection({ setActiveTab }: MyWorkSectionProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Work');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch(err => console.error('Error fetching projects:', err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All Work', 'Projects', 'Programs', 'Events', 'Design & Media', 'Partnerships'];

  const filteredProjects = projects.filter(p => {
    if (selectedCategory === 'All Work') return true;
    return p.category === selectedCategory;
  });

  const stats = [
    { label: 'Projects Executed', value: '50+' },
    { label: 'Partners & Clients', value: '20+' },
    { label: 'Events Organized', value: '70+' },
    { label: 'Entrepreneurs Impacted', value: '2000+' },
    { label: 'Countries Reached', value: '5+' }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="mywork-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block & Mosaic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-6 space-y-5" id="mywork-header">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
              My Work
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white leading-tight">
              Turning Ideas <br />Into <span className="text-blue-600">Impact.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              Over the years, I've had the privilege of leading programs and projects that empower people, support startups, and strengthen innovation ecosystems across Africa.
            </p>
            <button
              onClick={() => setActiveTab('Contact')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center space-x-2 shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-all cursor-pointer"
              id="work-cta-btn"
            >
              <span>Let's Work Together</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mosaic Graphic on the right */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4" id="mywork-mosaic-grid">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=300&auto=format&fit=crop"
                alt="Workspace session"
                className="w-full h-40 object-cover rounded-2xl shadow-sm"
              />
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=300&auto=format&fit=crop"
                alt="Hackathon team work"
                className="w-full h-56 object-cover rounded-2xl shadow-sm"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=300&auto=format&fit=crop"
                alt="Startup presentation"
                className="w-full h-56 object-cover rounded-2xl shadow-sm"
              />
              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=300&auto=format&fit=crop"
                alt="Ghana Digital Innovation Week audience"
                className="w-full h-40 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 mb-12" id="mywork-stats-strip">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-2" id={`work-metric-${idx}`}>
                <span className="text-2xl md:text-3xl font-extrabold font-display text-blue-500 block">{stat.value}</span>
                <span className="text-[10px] md:text-xs font-medium text-slate-400 uppercase tracking-wider block mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4" id="mywork-categories-container">
          <div className="flex flex-wrap gap-2" id="work-category-tabs">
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
                  id={`tab-work-${cat.toLowerCase().replace(' ', '-')}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 bg-white dark:bg-slate-900 px-3 py-2 rounded-xl border border-slate-100 dark:border-slate-800" id="work-filter-label">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span>Filter</span>
          </div>
        </div>

        {/* Work Grid */}
        {loading ? (
          <div className="py-24 text-center text-slate-400 font-medium">Retrieving portfolio catalog...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-24 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400 text-sm">No items found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8" id="work-items-grid">
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
                id={`work-card-${proj.id}`}
              >
                <div className="relative overflow-hidden h-52 md:h-60">
                  <img
                    src={proj.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop"}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {proj.category}
                  </div>
                  {proj.status === 'Active' && (
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                      <span>Active</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    {proj.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-850">
                    <span className="text-xs font-semibold text-slate-400 flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{proj.timeline}</span>
                    </span>
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline cursor-pointer"
                      id={`view-project-link-${proj.id}`}
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4" id="project-modal-container">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto relative border border-slate-100 dark:border-slate-800 z-10"
              id="project-case-study-modal"
            >
              {/* Header Image banner */}
              <div className="relative h-60 md:h-80 w-full">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/25 backdrop-blur-md text-white rounded-full p-2 border border-white/10 transition-colors cursor-pointer"
                  id="close-modal-btn"
                >
                  <span className="block w-5 h-5 font-bold text-center leading-5 select-none">✕</span>
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs bg-blue-600 text-white font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm mb-2 inline-block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold font-display leading-tight">{selectedProject.title}</h3>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Main details */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-500" />
                      <span>Project Case Study</span>
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                      {selectedProject.caseStudy || selectedProject.description}
                    </p>
                  </div>

                  {/* Gallery (if any) */}
                  {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Project Showcase</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedProject.gallery.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt={`Showcase ${idx}`}
                            className="w-full h-40 object-cover rounded-xl shadow-sm border border-slate-50 dark:border-slate-850"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar details */}
                <div className="lg:col-span-4 space-y-6 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850">
                  
                  {/* Timeline & Status */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Timeline</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">{selectedProject.timeline}</span>
                  </div>

                  {/* Status */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Status</span>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full inline-block mt-1 ${
                      selectedProject.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400'
                    }`}>{selectedProject.status}</span>
                  </div>

                  {/* Project Metrics */}
                  {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Impact Metrics</h5>
                      <div className="space-y-3">
                        {selectedProject.metrics.map((m, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800" id={`modal-metric-${idx}`}>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{m.label}</span>
                            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Partners */}
                  {selectedProject.partners && selectedProject.partners.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Stakeholders & Partners</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.partners.map((partner, idx) => (
                          <span key={idx} className="bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 px-2.5 py-1 border border-slate-100 dark:border-slate-800 rounded-lg text-[10px] font-semibold">
                            {partner}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech stack */}
                  {selectedProject.techStack && selectedProject.techStack.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Skills & Technologies</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techStack.map((tech, idx) => (
                          <span key={idx} className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-lg text-[10px] font-semibold">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* External links */}
                  {(selectedProject.externalUrl || selectedProject.githubUrl) && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Project Assets</h5>
                      {selectedProject.externalUrl && (
                        <a
                          href={selectedProject.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl text-center shadow-md transition-colors"
                        >
                          <span>Live Platform</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl text-center transition-colors"
                        >
                          <span>GitHub Repository</span>
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
