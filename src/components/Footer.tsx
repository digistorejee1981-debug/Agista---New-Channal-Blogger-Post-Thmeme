import React, { useState } from 'react';
import { Check, FileCode2, Mail, MapPin, Phone } from 'lucide-react';
import { CategorySlug, StaticPageId } from '../types';
import { CATEGORIES, SOCIAL_CHANNELS } from '../data/articles';
import { SocialIcon } from './SocialIcons';

interface FooterProps {
  onSelectHome: () => void;
  onSelectCategory: (cat: CategorySlug) => void;
  onSelectPage: (pageId: StaticPageId) => void;
  onOpenXmlModal: () => void;
  onSubscribe: (email: string) => boolean;
  subscribedEmail: string | null;
}

export function Footer({
  onSelectHome,
  onSelectCategory,
  onSelectPage,
  onOpenXmlModal,
  onSubscribe,
  subscribedEmail,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    if (onSubscribe(trimmed)) {
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#101D35] text-slate-300 mt-14 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.2fr] gap-10 pb-12 border-b border-white/10">
          {/* Column 1: About AGISTA */}
          <div>
            <button
              type="button"
              onClick={onSelectHome}
              className="flex items-center gap-3 mb-4 cursor-pointer"
            >
              <span className="w-9 h-9 rounded-md bg-[#174EA6] flex items-center justify-center font-serif text-xl font-bold text-[#F5B942]">
                A
              </span>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                AGISTA
              </span>
            </button>
            <p className="text-sm text-slate-300 leading-relaxed mb-5 max-w-sm">
              Ideas, Inspiration &amp; Business Insights. A modern corporate business, finance,
              technology, and digital marketing publication designed for clarity and lasting
              editorial authority.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_CHANNELS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 rounded-md bg-white/8 hover:bg-[#F5B942] text-slate-200 hover:text-[#101D35] flex items-center justify-center transition-colors"
                >
                  <SocialIcon id={s.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onSelectHome}
                  className="hover:text-[#F5B942] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPage('about')}
                  className="hover:text-[#F5B942] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPage('contact')}
                  className="hover:text-[#F5B942] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenXmlModal}
                  className="inline-flex items-center gap-1.5 text-[#F5B942] hover:underline cursor-pointer"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Download Blogger XML</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Categories */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Popular Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="hover:text-[#F5B942] transition-colors cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Contact &amp; Briefing
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 mb-5">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                <span>24 Bishopsgate, London EC2N 4BQ</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5B942] shrink-0" />
                <span>editorial@agista-magazine.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5B942] shrink-0" />
                <span className="tabular-nums">+44 20 7946 0821</span>
              </li>
            </ul>

            {subscribedEmail ? (
              <div className="flex items-center gap-2 text-xs text-[#F5B942]">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed: {subscribedEmail}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2" noValidate>
                <div className="flex rounded-md overflow-hidden border border-white/20 bg-white/8">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your email address"
                    aria-label="Footer newsletter email"
                    className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-400 outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#F5B942] hover:bg-white text-[#101D35] font-semibold text-xs px-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Join
                  </button>
                </div>
                {error && <p className="text-xs text-[#F5B942]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 AGISTA. All rights reserved. Designed for Google Blogger.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => onSelectPage('privacy')}
              className="hover:text-[#F5B942] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onSelectPage('disclaimer')}
              className="hover:text-[#F5B942] transition-colors cursor-pointer"
            >
              Disclaimer
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onSelectPage('terms')}
              className="hover:text-[#F5B942] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
