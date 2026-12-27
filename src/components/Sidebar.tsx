import React, { useState } from 'react';
import { Check, ChevronRight, Mail, ThumbsUp } from 'lucide-react';
import { Article, CategorySlug } from '../types';
import { ARCHIVE_MONTHS, CATEGORIES, SOCIAL_CHANNELS } from '../data/articles';
import { SafeImage } from './SafeImage';
import { SocialIcon } from './SocialIcons';

interface SidebarProps {
  allArticles: Article[];
  activeCategory: CategorySlug;
  activeArchive: string | null;
  onSelectArticle: (articleId: string) => void;
  onSelectCategory: (cat: CategorySlug) => void;
  onSelectArchive: (month: string | null) => void;
  onSubscribe: (email: string) => boolean;
  subscribedEmail: string | null;
  onOpenXmlModal: () => void;
}

export function Sidebar({
  allArticles,
  activeCategory,
  activeArchive,
  onSelectArticle,
  onSelectCategory,
  onSelectArchive,
  onSubscribe,
  subscribedEmail,
  onOpenXmlModal,
}: SidebarProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [fbLiked, setFbLiked] = useState(false);

  const popularPosts = [...allArticles]
    .sort((a, b) => b.views - a.views)
    .slice(0, 4);

  const recentPosts = allArticles.slice(0, 4);
  const trendingPosts = allArticles.filter((a) => a.trending).slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    setError('');
    if (onSubscribe(trimmed)) {
      setEmail('');
    }
  };

  return (
    <aside className="space-y-6 w-full" aria-label="Sidebar">
      {/* 1. Follow Us Social Media Widget */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <h2 className="font-serif text-[19px] font-semibold text-[#101D35] pb-3 mb-4 border-b border-[#E2E7EF]">
          Follow Us
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-md bg-[#F5F7FA] hover:bg-[#174EA6] text-[#252B36] hover:text-white border border-[#E2E7EF] hover:border-[#174EA6] transition-colors ${
                channel.id === 'linkedin' ? 'col-span-2' : ''
              }`}
            >
              <span className="flex items-center gap-2 text-[13px] font-medium">
                <SocialIcon id={channel.id} className="w-3.5 h-3.5 shrink-0" />
                <span>{channel.name}</span>
              </span>
              <span className="text-[11.5px] text-[#5A6475] group-hover:text-[#F5B942] tabular-nums">
                {channel.followers}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 2. Popular Posts with Thumbnails */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <h2 className="font-serif text-[19px] font-semibold text-[#101D35] pb-3 mb-2 border-b border-[#E2E7EF]">
          Popular Posts
        </h2>
        <div className="divide-y divide-[#E2E7EF]">
          {popularPosts.map((post, idx) => (
            <article key={post.id} className="group flex items-start gap-3 py-3.5 first:pt-2 last:pb-0">
              <button
                type="button"
                onClick={() => onSelectArticle(post.id)}
                className="relative w-20 h-16 rounded-md overflow-hidden shrink-0 bg-[#E9EEF5] cursor-pointer"
              >
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover editorial-img-zoom"
                />
                <span className="absolute top-1 left-1 bg-[#101D35]/85 text-[#F5B942] font-mono text-[10px] font-medium px-1.5 py-0.5 rounded-[3px] tabular-nums leading-none">
                  0{idx + 1}
                </span>
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-[#5A6475] mb-1">
                  <span className="text-[#174EA6] font-medium">{post.category}</span>
                  <span aria-hidden="true" className="mx-1">·</span>
                  <span className="tabular-nums">{post.views.toLocaleString()} views</span>
                </div>
                <h3 className="font-serif text-[14.5px] font-semibold text-[#101D35] leading-snug line-clamp-2">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(post.id)}
                    className="text-left hover:text-[#174EA6] transition-colors cursor-pointer"
                  >
                    {post.title}
                  </button>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Newsletter Subscription */}
      <section className="bg-[#101D35] text-white rounded-lg p-6">
        <div className="flex items-center gap-2 text-[#F5B942] text-xs font-semibold mb-2">
          <Mail className="w-4 h-4" />
          <span>Weekly Briefing</span>
        </div>
        <h2 className="font-serif text-[21px] font-semibold leading-snug mb-2">
          Executive Insights in Your Inbox
        </h2>
        <p className="text-[13.5px] text-slate-300 leading-relaxed mb-4">
          Every Tuesday, receive curated essays on business strategy, finance, and digital growth.
        </p>

        {subscribedEmail ? (
          <div className="bg-white/10 border border-white/15 rounded-md p-3.5 text-sm text-slate-100 flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
            <span>
              Subscribed with <strong>{subscribedEmail}</strong>. Thank you for reading AGISTA.
            </span>
          </div>
        ) : (
          <form onSubmit={handleNewsletter} className="space-y-2.5" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@company.com"
              aria-label="Email address for newsletter"
              className="w-full px-3.5 py-2.5 rounded-md bg-white/10 border border-white/20 text-sm text-white placeholder:text-slate-400 focus:border-[#F5B942] outline-none"
            />
            {error && <p className="text-xs text-[#F5B942]">{error}</p>}
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-md bg-[#F5B942] hover:bg-white text-[#101D35] font-semibold text-sm transition-colors cursor-pointer"
            >
              Subscribe Free
            </button>
          </form>
        )}
      </section>

      {/* 4. Trending Articles */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <h2 className="font-serif text-[19px] font-semibold text-[#101D35] pb-3 mb-2 border-b border-[#E2E7EF]">
          Trending Articles
        </h2>
        <ol className="divide-y divide-[#E2E7EF]">
          {trendingPosts.map((post, idx) => (
            <li key={post.id} className="py-3 first:pt-2 last:pb-0 flex items-start gap-3">
              <span className="font-serif text-xl font-bold text-[#E2E7EF] leading-none pt-0.5 tabular-nums w-6 shrink-0">
                {idx + 1}
              </span>
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onSelectArticle(post.id)}
                  className="text-left text-[14px] font-semibold text-[#101D35] hover:text-[#174EA6] leading-snug transition-colors cursor-pointer block"
                >
                  {post.title}
                </button>
                <div className="text-[11.5px] text-[#5A6475] mt-1 tabular-nums">
                  {post.category} · {post.readingTime} min read
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Recent Posts */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <h2 className="font-serif text-[19px] font-semibold text-[#101D35] pb-3 mb-2 border-b border-[#E2E7EF]">
          Recent Posts
        </h2>
        <ul className="divide-y divide-[#E2E7EF]">
          {recentPosts.map((post) => (
            <li key={post.id} className="py-2.5 first:pt-2 last:pb-0">
              <button
                type="button"
                onClick={() => onSelectArticle(post.id)}
                className="text-left text-[13.5px] font-medium text-[#252B36] hover:text-[#174EA6] leading-snug transition-colors cursor-pointer block"
              >
                {post.title}
              </button>
              <span className="text-[11.5px] text-[#5A6475] tabular-nums">{post.publishedAt}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Blog Categories (Blogger Labels Widget) */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <h2 className="font-serif text-[19px] font-semibold text-[#101D35] pb-3 mb-2 border-b border-[#E2E7EF]">
          Blog Categories
        </h2>
        <ul className="divide-y divide-[#E2E7EF]">
          {CATEGORIES.map((category) => {
            const count = allArticles.filter((a) => a.category === category).length;
            const active = activeCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`w-full py-2.5 flex items-center justify-between text-sm transition-colors cursor-pointer ${
                    active ? 'text-[#174EA6] font-semibold' : 'text-[#252B36] hover:text-[#174EA6]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-[#5A6475]" />
                    <span>{category}</span>
                  </span>
                  <span className="text-xs text-[#5A6475] tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 7. Blog Archive (Blogger BlogArchive1 Widget) */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E2E7EF]">
          <h2 className="font-serif text-[19px] font-semibold text-[#101D35]">Blog Archive</h2>
          {activeArchive && (
            <button
              type="button"
              onClick={() => onSelectArchive(null)}
              className="text-xs font-medium text-[#174EA6] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <ul className="divide-y divide-[#E2E7EF]">
          {ARCHIVE_MONTHS.map(({ month, count }) => {
            const active = activeArchive === month;
            return (
              <li key={month}>
                <button
                  type="button"
                  onClick={() => onSelectArchive(active ? null : month)}
                  className={`w-full py-2.5 flex items-center justify-between text-sm transition-colors cursor-pointer ${
                    active ? 'text-[#174EA6] font-semibold' : 'text-[#252B36] hover:text-[#174EA6]'
                  }`}
                >
                  <span>{month}</span>
                  <span className="text-xs text-[#5A6475] tabular-nums">{count} posts</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 8. Facebook Page Widget */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-[#101D35] to-[#174EA6] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-md bg-white/10 border border-white/20 flex items-center justify-center font-serif text-xl font-bold text-[#F5B942] shrink-0">
              A
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-[15px] truncate">AGISTA Magazine</div>
              <div className="text-xs text-slate-200 tabular-nums">
                {fbLiked ? '84,215 followers' : '84,214 followers'}
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 flex items-center justify-between gap-3">
          <p className="text-xs text-[#5A6475]">Follow daily headlines &amp; reports on Facebook.</p>
          <button
            type="button"
            onClick={() => setFbLiked((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              fbLiked
                ? 'bg-[#F5F7FA] text-[#174EA6] border border-[#174EA6]'
                : 'bg-[#174EA6] hover:bg-[#101D35] text-white'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{fbLiked ? 'Following' : 'Follow Page'}</span>
          </button>
        </div>
      </section>

      {/* 9. Advertisement Banner Space */}
      <section className="bg-white border border-[#E2E7EF] rounded-lg p-5">
        <div className="text-[11px] text-[#5A6475] text-center mb-2.5 tracking-wide">
          Sponsored Placement
        </div>
        <div className="bg-[#F5F7FA] border border-dashed border-[#CBD5E1] rounded-md px-5 py-10 text-center">
          <div className="font-serif text-lg font-semibold text-[#101D35] mb-1.5">
            AGISTA Blogger Theme
          </div>
          <p className="text-xs text-[#5A6475] leading-relaxed mb-4">
            300 × 250 responsive advertisement slot ready for Google AdSense or direct sponsors.
          </p>
          <button
            type="button"
            onClick={onOpenXmlModal}
            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Get Theme XML
          </button>
        </div>
      </section>
    </aside>
  );
}
