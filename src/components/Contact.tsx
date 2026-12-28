'use client';

import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import BlueprintReveal from './BlueprintReveal';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';
import {
  Mail,
  Send,
  Globe,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  Loader2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

export default function Contact() {
  const { isRecruiterMode } = useTheme();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    category: 'Recruitment / Graduate Programme',
    message: '',
    companyWebsite: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        throw new Error(data.error || 'Dispatch failed');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setErrorMessage(
        'Automated dispatch could not be completed right now. You can send your inquiry directly via your email client using the one-click fallback button below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      label: 'Direct Email',
      value: 'tsakane.1578@gmail.com',
      href: 'mailto:tsakane.1578@gmail.com',
      icon: Mail,
    },
    {
      label: 'Direct Cell / WhatsApp',
      value: '+263 77 798 5546',
      href: 'tel:+263777985546',
      icon: Phone,
    },
    {
      label: 'Professional Network',
      value: 'linkedin.com/in/tsakane-sithole-b39276197',
      href: 'https://www.linkedin.com/in/tsakane-sithole-b39276197',
      icon: LinkedinIcon,
    },
    {
      label: 'GitHub Profile',
      value: 'github.com/Signas-58',
      href: 'https://github.com/Signas-58',
      icon: GithubIcon,
    },
    {
      label: 'Telegram Channel',
      value: 't.me/Mxtaker (@Mxtaker)',
      href: 'https://t.me/Mxtaker',
      icon: TelegramIcon,
    },
    {
      label: 'Location & Timezone',
      value: 'Harare & Gweru, Zimbabwe (CAT / UTC+2)',
      href: '#',
      icon: MapPin,
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <BlueprintReveal dimensionLabel="680 × 84" className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className={`w-2 h-2 rounded-full ${isRecruiterMode ? 'bg-blue-600' : 'bg-red-500'}`} />
          <span className={`text-xs font-mono uppercase tracking-widest ${
            isRecruiterMode ? 'text-blue-700 font-bold' : 'text-red-400'
          }`}>
            08 // SECURE COMMUNICATION
          </span>
        </div>
        <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
          isRecruiterMode ? 'text-slate-900' : 'text-[#F8FAFC]'
        }`}>
          Let&apos;s Architect Something Extraordinary.
        </h2>
        <p
          className={`mt-2 text-sm sm:text-base max-w-2xl ${
            isRecruiterMode ? 'text-slate-700' : 'text-zinc-400'
          }`}
        >
          Open to ICT Graduate Trainee positions, Systems Support, Data &amp; BI Analysis, and AI integration engineering roles.
        </p>
      </BlueprintReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information & Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div
            data-agent-target="contact-channels"
            className={`editorial-hover-card p-6 sm:p-8 rounded-2xl border space-y-6 ${
              isRecruiterMode
                ? 'bg-white/90 border-blue-200/70 text-slate-800 shadow-sm'
                : 'bg-[#0A0A0A] border-white/10 text-zinc-300'
            }`}
          >
            <h3 className={`text-lg font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
              Direct Contact Channels
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
              Whether you are evaluating candidates for IT graduate programmes, banking operations, systems engineering, or technical collaboration, feel free to reach out directly.
            </p>

            <div className="space-y-4 pt-2">
              {contactMethods.map((m) => {
                const Icon = m.icon;
                return (
                  <a
                    key={m.label}
                    href={m.href}
                    target={m.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`editorial-hover-card p-3 rounded-xl border flex items-center gap-3 transition-colors ${
                      isRecruiterMode
                        ? 'bg-blue-50/50 border-blue-200/80 hover:bg-blue-50 hover:border-blue-400'
                        : 'bg-[#050505] border-white/10 hover:border-red-500/50'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        isRecruiterMode
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-500/10 border border-red-500/25 text-red-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className={`text-[10px] font-mono uppercase tracking-wider ${
                        isRecruiterMode ? 'text-blue-700 font-bold' : 'text-zinc-500'
                      }`}>
                        {m.label}
                      </p>
                      <p className={`text-xs font-mono font-medium ${
                        isRecruiterMode ? 'text-slate-900 font-bold' : 'text-zinc-100'
                      }`}>
                        {m.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono ${
              isRecruiterMode ? 'border-blue-100 text-slate-600' : 'border-white/10 text-zinc-400'
            }`}>
              <span className="flex items-center gap-1.5">
                <Globe className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span className={isRecruiterMode ? 'text-slate-800 font-medium' : ''}>tsakane.co.zw</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className={`w-3.5 h-3.5 ${isRecruiterMode ? 'text-blue-600' : 'text-red-400'}`} />
                <span className={isRecruiterMode ? 'text-slate-800 font-medium' : ''}>Fast Response Time</span>
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form (Protected from SwarmCursors disturbance) */}
        <div
          data-swarm-exclude="true"
          className={`editorial-hover-card lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${
            isRecruiterMode
              ? 'bg-white/90 border-blue-200/70 text-slate-800 shadow-sm'
              : 'bg-[#0A0A0A] border-white/10 text-zinc-200'
          }`}
        >
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className={`text-xl font-bold ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                Transmission Received &amp; Delivered
              </h3>
              <p className={`text-xs sm:text-sm max-w-md mx-auto ${isRecruiterMode ? 'text-slate-700' : 'text-zinc-300'}`}>
                Thank you, <strong>{formState.name || 'there'}</strong>. Your inquiry has been dispatched directly to Tsakane&apos;s personal inbox (<code>tsakane.1578@gmail.com</code>). Expect a response shortly at <strong>{formState.email}</strong>.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setErrorMessage(null);
                  setFormState({
                    name: '',
                    email: '',
                    category: 'Recruitment / Graduate Programme',
                    message: '',
                    companyWebsite: '',
                  });
                }}
                className={`mt-4 px-6 py-2.5 rounded-lg text-xs font-mono transition-colors border ${
                  isRecruiterMode
                    ? 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 font-semibold'
                    : 'border-red-500/40 text-red-400 hover:bg-red-500/10'
                }`}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden honeypot input to trap automated spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.companyWebsite}
                  onChange={(e) =>
                    setFormState({ ...formState, companyWebsite: e.target.value })
                  }
                />
              </div>
              <h3 className={`text-lg font-bold mb-1 ${isRecruiterMode ? 'text-slate-900' : 'text-white'}`}>
                Dispatch an Inquiry
              </h3>
              <p className={`text-xs mb-4 ${isRecruiterMode ? 'text-slate-600' : 'text-zinc-400'}`}>
                Recruiters and hiring managers can reach out directly using the form below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                    isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-400'
                  }`}>
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="e.g. Tatenda Moyo (Tech Talent Lead)"
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border focus:outline-none transition-colors ${
                      isRecruiterMode
                        ? 'bg-slate-50 border-slate-300 focus:border-blue-600 text-slate-900 placeholder:text-slate-500'
                        : 'bg-[#050505] border-white/15 focus:border-red-500 text-zinc-100 placeholder:text-zinc-500'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                    isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-400'
                  }`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="e.g. contact@organization.com"
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border focus:outline-none transition-colors ${
                      isRecruiterMode
                        ? 'bg-slate-50 border-slate-300 focus:border-blue-600 text-slate-900 placeholder:text-slate-500'
                        : 'bg-[#050505] border-white/15 focus:border-red-500 text-zinc-100 placeholder:text-zinc-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                  isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-400'
                }`}>
                  Inquiry Category
                </label>
                <select
                  value={formState.category}
                  onChange={(e) =>
                    setFormState({ ...formState, category: e.target.value })
                  }
                  className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border focus:outline-none transition-colors ${
                    isRecruiterMode
                      ? 'bg-slate-50 border-slate-300 focus:border-blue-600 text-slate-900'
                      : 'bg-[#050505] border-white/15 focus:border-red-500 text-zinc-100'
                  }`}
                >
                  <option value="Recruitment / Graduate Programme">
                    Recruitment / Graduate Trainee Opportunity
                  </option>
                  <option value="Systems Support / IT Role">
                    Systems Support / IT Infrastructure Role
                  </option>
                  <option value="Data Analytics Role">
                    Data Analytics / BI Role
                  </option>
                  <option value="AI Integration & Project Collaboration">
                    AI Integration &amp; Project Collaboration
                  </option>
                  <option value="General Professional Inquiry">
                    General Professional Inquiry
                  </option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                  isRecruiterMode ? 'text-slate-800 font-bold' : 'text-zinc-400'
                }`}>
                  Message Details
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Share details regarding the role, requirements, or collaboration..."
                  className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border focus:outline-none transition-colors ${
                    isRecruiterMode
                      ? 'bg-slate-50 border-slate-300 focus:border-blue-600 text-slate-900 placeholder:text-slate-500'
                      : 'bg-[#050505] border-white/15 focus:border-red-500 text-zinc-100 placeholder:text-zinc-500'
                  }`}
                />
              </div>

              {errorMessage && (
                <div
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
                    isRecruiterMode
                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-500" />
                    <span>{errorMessage}</span>
                  </div>
                  <a
                    href={`mailto:tsakane.1578@gmail.com?subject=${encodeURIComponent(
                      `[${formState.category}] Inquiry from ${formState.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formState.name}\nEmail: ${formState.email}\nCategory: ${formState.category}\n\nMessage:\n${formState.message}`
                    )}`}
                    className={`px-3 py-1.5 rounded-lg font-mono font-medium whitespace-nowrap border flex items-center gap-1.5 transition-colors ${
                      isRecruiterMode
                        ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600 shadow-xs'
                        : 'bg-amber-500/20 border-amber-500/50 hover:bg-amber-500/30 text-amber-200'
                    }`}
                  >
                    <span>Send via Mail Client</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-xl text-xs font-mono font-semibold tracking-wide flex items-center justify-center gap-2 transition-all ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                } ${
                  isRecruiterMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    : 'btn-cyber-primary'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Transmitting Message to Tsakane...</span>
                  </>
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
