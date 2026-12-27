import React, { useState } from 'react';
import { Check, ChevronRight, FileCode2, Mail, MapPin, Phone } from 'lucide-react';
import { StaticPageId } from '../types';

interface StaticPagesProps {
  pageId: StaticPageId;
  onSelectHome: () => void;
  onOpenXmlModal: () => void;
}

export function StaticPages({ pageId, onSelectHome, onOpenXmlModal }: StaticPagesProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Editorial Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !email.includes('@')) {
      setFormError('Please fill in your name, a valid email address, and your message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const titleMap: Record<StaticPageId, string> = {
    about: 'About AGISTA',
    contact: 'Contact Us',
    privacy: 'Privacy Policy',
    disclaimer: 'Disclaimer',
    terms: 'Terms & Conditions',
  };

  return (
    <div className="bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-10 animate-fade-up">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5A6475] mb-5">
        <button type="button" onClick={onSelectHome} className="hover:text-[#174EA6] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#252B36]">{titleMap[pageId]}</span>
      </nav>

      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] leading-tight mb-6 pb-5 border-b border-[#E2E7EF]">
        {titleMap[pageId]}
      </h1>

      {pageId === 'about' && (
        <div className="space-y-6 text-[15.5px] leading-[1.8] text-[#252B36] max-w-3xl">
          <p>
            <strong>AGISTA</strong> — <em>Ideas, Inspiration &amp; Business Insights</em> — is a
            modern digital magazine and Blogger publishing framework crafted for business leaders,
            independent analysts, corporate teams, and specialized trade publications.
          </p>
          <p>
            Our editorial mission is straightforward: replace cluttered news portals with calm
            typography, disciplined visual hierarchy, and well-researched reporting across Business
            Strategy, Technology, Finance, Digital Marketing, Executive Lifestyle, and Practical
            Tutorials.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 py-6 my-4 border-y border-[#E2E7EF]">
            <div>
              <div className="font-serif text-2xl font-bold text-[#174EA6] tabular-nums">6</div>
              <div className="text-xs text-[#5A6475] mt-1">Core editorial verticals</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-[#174EA6] tabular-nums">100%</div>
              <div className="text-xs text-[#5A6475] mt-1">Google Blogger XML compatible</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-[#174EA6] tabular-nums">&lt; 1.2s</div>
              <div className="text-xs text-[#5A6475] mt-1">Target reading layout paint</div>
            </div>
          </div>

          <h2 className="font-serif text-2xl font-semibold text-[#101D35] pt-2">
            Built for Google Blogger (Blogspot)
          </h2>
          <p>
            Every widget zone showcased in this publication maps cleanly to native Blogger XML
            components—including the Top News Ticker, Masthead Header, Sticky Dropdown Navigation,
            Featured Slider, Blog Posts feed, Popular Posts thumbnails, Blog Categories (Labels),
            Blog Archive, Newsletter Subscription, and Advertisement Banner spaces.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenXmlModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <FileCode2 className="w-4 h-4" />
              <span>Inspect &amp; Download Blogger XML</span>
            </button>
          </div>
        </div>
      )}

      {pageId === 'contact' && (
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
          <div>
            <p className="text-[15px] text-[#5A6475] leading-relaxed mb-6">
              Reach our editorial desk, sponsorship partnerships team, or theme support engineers
              using the form below. We respond to business inquiries within two working days.
            </p>

            {submitted ? (
              <div className="bg-[#F5F7FA] border border-[#174EA6]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 text-[#174EA6] font-semibold mb-2">
                  <Check className="w-5 h-5" />
                  <span>Message Received</span>
                </div>
                <p className="text-sm text-[#252B36] mb-4">
                  Thank you for contacting AGISTA. Our editorial team has recorded your inquiry and
                  will follow up shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-semibold text-[#174EA6] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-[#252B36] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-[#252B36] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-xs font-medium text-[#252B36] mb-1.5">
                    Department
                  </label>
                  <select
                    id="c-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none"
                  >
                    <option>Editorial Inquiry</option>
                    <option>Advertising &amp; Sponsorship</option>
                    <option>Blogger XML Theme Support</option>
                    <option>Press &amp; Syndication</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium text-[#252B36] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none resize-y"
                  />
                </div>
                {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="bg-[#F5F7FA] border border-[#E2E7EF] rounded-lg p-6 h-fit space-y-5">
            <h2 className="font-serif text-xl font-semibold text-[#101D35]">Editorial Office</h2>
            <div className="space-y-4 text-sm text-[#252B36]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#174EA6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">London Headquarters</div>
                  <div className="text-[#5A6475]">24 Bishopsgate, London EC2N 4BQ, UK</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#174EA6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-[#5A6475]">editorial@agista-magazine.com</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#174EA6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Telephone</div>
                  <div className="text-[#5A6475] tabular-nums">+44 20 7946 0821</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {pageId === 'privacy' && (
        <div className="space-y-5 text-[15px] leading-[1.8] text-[#252B36] max-w-3xl">
          <p className="text-sm text-[#5A6475]">Last updated: December 2026</p>
          <p>
            AGISTA respects your privacy. This policy outlines what information is stored locally
            when you interact with this publication preview and how standard Google Blogger sites
            using the AGISTA XML template manage visitor information.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#101D35]">Information Stored</h2>
          <p>
            In this web preview, newsletter sign-ups and reader comments are stored exclusively in
            your browser’s local storage and are never transmitted to external brokers.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#101D35]">Cookies &amp; Analytics</h2>
          <p>
            When deployed on Google Blogger, third-party services such as Blogger analytics or
            optional advertising tags operate according to your own Blogger dashboard settings and
            applicable regional consent notices.
          </p>
        </div>
      )}

      {pageId === 'disclaimer' && (
        <div className="space-y-5 text-[15px] leading-[1.8] text-[#252B36] max-w-3xl">
          <p className="text-sm text-[#5A6475]">Last updated: December 2026</p>
          <p>
            All articles published on AGISTA concerning corporate strategy, finance, markets,
            technology architecture, and digital marketing are provided for informational and
            editorial purposes only.
          </p>
          <p>
            Nothing on this publication constitutes personalized financial, legal, tax, or
            investment advice. Readers should consult qualified professionals before making
            commercial or capital-allocation decisions.
          </p>
        </div>
      )}

      {pageId === 'terms' && (
        <div className="space-y-5 text-[15px] leading-[1.8] text-[#252B36] max-w-3xl">
          <p className="text-sm text-[#5A6475]">Last updated: December 2026</p>
          <p>
            By accessing AGISTA or downloading the AGISTA Blogger XML template, you agree to use
            the layout code lawfully on Blogger / Blogspot properties you own or manage.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#101D35]">Template Usage</h2>
          <p>
            You are welcome to customize color variables, fonts, logos, navigation menus, and
            sidebar gadgets directly inside Blogger’s Theme Designer and Layout Editor.
          </p>
        </div>
      )}
    </div>
  );
}
