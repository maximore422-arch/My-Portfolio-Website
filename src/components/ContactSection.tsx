import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Globe, Sparkles } from 'lucide-react';
import ContactForm from './ContactForm';

export default function ContactSection() {
  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/maxwell-amponsah', color: 'hover:text-blue-600 border-blue-500/10' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/maxwell_amp', color: 'hover:text-cyan-500 border-cyan-500/10' },
    { name: 'GitHub', icon: Github, url: 'https://github.com/maxwellamponsah', color: 'hover:text-slate-900 dark:hover:text-white border-slate-500/10' }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto" id="contact-header">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider block">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-950 dark:text-white mt-2 mb-4 leading-tight">
            Let's Build Something <br /><span className="text-blue-600">Meaningful Together.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
            I'm always open to discussing new opportunities, ecosystem initiatives, speaking engagements, and capacity building collaborations.
          </p>
        </div>

        {/* Double Column content layout mapping Page 10 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="contact-grid">
          
          {/* Left: Contact Info & Stylized Map Pin */}
          <div className="lg:col-span-5 space-y-6" id="contact-info-col">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-5">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white mb-2 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>Contact Details</span>
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs md:text-sm text-slate-600 dark:text-slate-300">
                  <span className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-xl">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Email Address</span>
                    <a href="mailto:hello@maxwellamponsah.com" className="font-semibold hover:underline">hello@maxwellamponsah.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs md:text-sm text-slate-600 dark:text-slate-300">
                  <span className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Direct Phone Link</span>
                    <a href="tel:+233241234567" className="font-semibold hover:underline">+233 24 123 4567</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs md:text-sm text-slate-600 dark:text-slate-300">
                  <span className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Office Location</span>
                    <span className="font-semibold">hapaSpace, Kumasi, Ghana</span>
                  </div>
                </div>
              </div>

              {/* Social Channels row */}
              <div className="pt-4 border-t border-slate-50 dark:border-slate-850">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-3">Connect Socially</span>
                <div className="flex space-x-2">
                  {socialLinks.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl text-slate-500 transition-all ${item.color}`}
                        title={item.name}
                        id={`social-link-${item.name.toLowerCase()}`}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Stylized custom coordinate Kumasi Map Container */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-3" id="kumasi-interactive-map">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <span>Ashanti Region Map Pin</span>
                <span className="text-blue-500">KUMASI, GHANA</span>
              </div>
              
              <div className="h-44 bg-blue-50 dark:bg-slate-950 rounded-xl relative overflow-hidden border border-blue-500/10 dark:border-slate-850 flex flex-col items-center justify-center text-center p-4">
                {/* Background ambient pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <span className="w-4 h-4 bg-blue-600 border-4 border-white rounded-full shadow-lg relative animate-bounce z-10" />
                <span className="w-12 h-12 bg-blue-500/20 rounded-full absolute animate-ping" />

                <div className="mt-4 relative z-10 text-slate-800 dark:text-slate-200">
                  <span className="font-bold text-xs block font-display">hapaSpace Tech Hub</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Asokwa, Kumasi. Ecosystem headquarters</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Actual Message Form */}
          <div className="lg:col-span-7" id="contact-form-col">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-sm" id="message-form-container">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2">Send a Message</h3>
              <p className="text-xs text-slate-400 mb-6">Fill out the secure form below to send an direct message to Maxwell's administrator inbox.</p>
              
              <ContactForm />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
