import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Link2,
  List,
  MessageSquare,
  ThumbsUp,
} from 'lucide-react';
import { Article, CommentItem } from '../types';
import { SafeImage } from './SafeImage';
import { ArticleCard } from './ArticleCard';
import { SocialIcon } from './SocialIcons';

interface ArticleDetailProps {
  article: Article;
  allArticles: Article[];
  comments: CommentItem[];
  onAddComment: (articleId: string, authorName: string, email: string, content: string, replyTo?: string) => void;
  onLikeComment: (commentId: string) => void;
  onSelectHome: () => void;
  onSelectCategory: (cat: Article['category']) => void;
  onSelectArticle: (articleId: string) => void;
  onSelectTag: (tag: string) => void;
}

export function ArticleDetail({
  article,
  allArticles,
  comments,
  onAddComment,
  onLikeComment,
  onSelectHome,
  onSelectCategory,
  onSelectArticle,
  onSelectTag,
}: ArticleDetailProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [postedNotice, setPostedNotice] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.id]);

  const currentIdx = allArticles.findIndex((a) => a.id === article.id);
  const prevArticle = currentIdx > 0 ? allArticles[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < allArticles.length - 1 ? allArticles[currentIdx + 1] : null;

  const relatedPosts = allArticles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.tags.some((t) => article.tags.includes(t))))
    .slice(0, 3);
  const fallbackRelated =
    relatedPosts.length < 3
      ? [
          ...relatedPosts,
          ...allArticles
            .filter((a) => a.id !== article.id && !relatedPosts.some((r) => r.id === a.id))
            .slice(0, 3 - relatedPosts.length),
        ]
      : relatedPosts;

  const articleComments = comments.filter((c) => c.articleId === article.id);

  const handleCopyLink = () => {
    const url = `${window.location.origin}/#${article.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !email.trim() || !content.trim()) {
      setFormError('Please complete your name, email address, and comment.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please provide a valid email address.');
      return;
    }
    setFormError('');
    onAddComment(article.id, authorName.trim(), email.trim(), content.trim(), replyTo || undefined);
    setAuthorName('');
    setEmail('');
    setContent('');
    setReplyTo(null);
    setPostedNotice(true);
    window.setTimeout(() => setPostedNotice(false), 3000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="animate-fade-up">
      {/* Subtle Top Reading Progress Bar */}
      <div className="fixed top-12 left-0 right-0 h-[2px] z-30 pointer-events-none bg-transparent">
        <div
          className="h-full bg-[#F5B942] transition-all duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="bg-white border border-[#E2E7EF] rounded-lg overflow-hidden">
        {/* Header & Breadcrumbs */}
        <div className="p-6 sm:p-10 pb-0">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A6475] mb-5">
            <button
              type="button"
              onClick={onSelectHome}
              className="hover:text-[#174EA6] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => onSelectCategory(article.category)}
              className="hover:text-[#174EA6] transition-colors cursor-pointer"
            >
              {article.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#252B36] truncate max-w-[260px] sm:max-w-md">{article.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#5A6475] mb-3">
            <button
              type="button"
              onClick={() => onSelectCategory(article.category)}
              className="text-[#174EA6] font-semibold hover:underline cursor-pointer"
            >
              {article.category}
            </button>
            <span aria-hidden="true">·</span>
            <span>{article.subCategory}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
          </div>

          <h1 className="font-serif text-[28px] sm:text-[38px] lg:text-[42px] font-semibold text-[#101D35] leading-[1.16] tracking-[-0.015em] mb-4 max-w-3xl">
            {article.title}
          </h1>

          <p className="text-[16px] sm:text-[18px] text-[#5A6475] leading-relaxed max-w-2xl mb-6">
            {article.subtitle}
          </p>

          {/* Author & Social Sharing Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#E2E7EF]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#101D35] text-[#F5B942] flex items-center justify-center text-sm font-semibold shrink-0">
                {article.author.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#101D35]">{article.author.name}</div>
                <div className="flex items-center gap-2 text-xs text-[#5A6475]">
                  <span>{article.author.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3" />
                    {article.readingTime} min read
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#5A6475] mr-1 hidden sm:inline">Share:</span>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-8 h-8 rounded-md bg-[#F5F7FA] hover:bg-[#101D35] text-[#252B36] hover:text-white border border-[#E2E7EF] flex items-center justify-center transition-colors"
              >
                <SocialIcon id="x" className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="w-8 h-8 rounded-md bg-[#F5F7FA] hover:bg-[#174EA6] text-[#252B36] hover:text-white border border-[#E2E7EF] flex items-center justify-center transition-colors"
              >
                <SocialIcon id="linkedin" className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-8 h-8 rounded-md bg-[#F5F7FA] hover:bg-[#174EA6] text-[#252B36] hover:text-white border border-[#E2E7EF] flex items-center justify-center transition-colors"
              >
                <SocialIcon id="facebook" className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="h-8 px-3 rounded-md bg-[#F5F7FA] hover:bg-[#174EA6] text-[#252B36] hover:text-white border border-[#E2E7EF] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#F5B942]" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Featured Photography */}
        <figure className="px-6 sm:px-10 pt-7">
          <div className="aspect-[16/9] w-full rounded-md overflow-hidden bg-[#E9EEF5]">
            <SafeImage
              src={article.image}
              alt={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs font-serif italic text-[#5A6475] mt-2.5">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Article Body Content */}
        <div className="p-6 sm:p-10">
          {/* Table of Contents */}
          {article.sections.length > 0 && (
            <div className="bg-[#F5F7FA] border border-[#E2E7EF] rounded-md p-5 mb-8 max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#101D35] mb-3">
                <List className="w-4 h-4 text-[#174EA6]" />
                <span>Table of Contents</span>
              </div>
              <ol className="space-y-1.5 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className="text-left text-[#174EA6] hover:text-[#101D35] hover:underline cursor-pointer"
                    >
                      <span className="font-mono text-xs text-[#5A6475] mr-2 tabular-nums">
                        0{idx + 1}.
                      </span>
                      {section.heading}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Prose */}
          <div className="max-w-[70ch] space-y-8 text-[16px] sm:text-[16.5px] leading-[1.8] text-[#252B36]">
            {article.sections.map((section, sIdx) => (
              <section key={section.id} id={section.id} className="scroll-mt-20">
                <h2 className="font-serif text-2xl sm:text-[27px] font-semibold text-[#101D35] leading-snug mb-3.5">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className={sIdx === 0 && pIdx === 0 ? 'article-dropcap' : ''}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 pl-5 list-disc marker:text-[#174EA6] text-[15.5px] text-[#252B36]">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.pullQuote && (
                  <blockquote className="my-8 py-6 border-y border-[#E2E7EF] text-center">
                    <p className="font-serif italic text-[21px] sm:text-[24px] text-[#101D35] leading-relaxed mb-3">
                      “{section.pullQuote.text}”
                    </p>
                    <footer className="text-xs sm:text-[13px] text-[#5A6475] font-medium">
                      — {section.pullQuote.attribution}
                    </footer>
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {/* Labels / Tags */}
          <div className="mt-10 pt-6 border-t border-[#E2E7EF] flex flex-wrap items-center gap-2 text-xs sm:text-[13px]">
            <span className="font-semibold text-[#101D35] mr-1">Labels:</span>
            {article.tags.map((tag, idx) => (
              <React.Fragment key={tag}>
                <button
                  type="button"
                  onClick={() => onSelectTag(tag)}
                  className="text-[#174EA6] hover:text-[#101D35] hover:underline cursor-pointer"
                >
                  {tag}
                </button>
                {idx < article.tags.length - 1 && (
                  <span aria-hidden="true" className="text-[#5A6475]">·</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Author Box */}
          <div className="mt-8 bg-[#F5F7FA] border border-[#E2E7EF] rounded-lg p-6 flex flex-col sm:flex-row items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-[#101D35] text-[#F5B942] flex items-center justify-center font-serif text-xl font-bold shrink-0">
              {article.author.initials}
            </div>
            <div>
              <div className="text-xs font-medium text-[#174EA6] mb-0.5">About the Author</div>
              <h3 className="font-serif text-xl font-semibold text-[#101D35] mb-1">
                {article.author.name}
              </h3>
              <p className="text-xs text-[#5A6475] mb-2">
                {article.author.role} · {article.author.location}
              </p>
              <p className="text-sm text-[#252B36] leading-relaxed">{article.author.bio}</p>
            </div>
          </div>

          {/* Previous / Next Post Navigation */}
          <div className="mt-8 pt-6 border-t border-[#E2E7EF] grid sm:grid-cols-2 gap-4">
            {prevArticle ? (
              <button
                type="button"
                onClick={() => onSelectArticle(prevArticle.id)}
                className="group text-left p-4 rounded-md border border-[#E2E7EF] hover:border-[#174EA6] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6475] mb-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Article</span>
                </span>
                <div className="font-serif text-[16px] font-semibold text-[#101D35] group-hover:text-[#174EA6] line-clamp-2">
                  {prevArticle.title}
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(nextArticle.id)}
                className="group text-left sm:text-right p-4 rounded-md border border-[#E2E7EF] hover:border-[#174EA6] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6475] mb-1">
                  <span>Next Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <div className="font-serif text-[16px] font-semibold text-[#101D35] group-hover:text-[#174EA6] line-clamp-2">
                  {nextArticle.title}
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Related Posts */}
      <section className="mt-10">
        <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#E2E7EF]">
          <h2 className="font-serif text-2xl font-semibold text-[#101D35]">Related Articles</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {fallbackRelated.map((rel) => (
            <ArticleCard
              key={rel.id}
              article={rel}
              variant="grid"
              onRead={onSelectArticle}
              onCategoryClick={onSelectCategory}
            />
          ))}
        </div>
      </section>

      {/* Reader Comments Section */}
      <section id="comments" className="mt-10 bg-white border border-[#E2E7EF] rounded-lg p-6 sm:p-8">
        <div className="flex items-center gap-2 pb-4 mb-6 border-b border-[#E2E7EF]">
          <MessageSquare className="w-5 h-5 text-[#174EA6]" />
          <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
            Reader Discussion
          </h2>
          <span className="text-sm text-[#5A6475] tabular-nums ml-1">
            ({articleComments.length})
          </span>
        </div>

        {/* Existing Comments */}
        {articleComments.length > 0 ? (
          <div className="space-y-5 mb-8">
            {articleComments.map((c) => (
              <div
                key={c.id}
                className={`p-4 rounded-md border border-[#E2E7EF] ${
                  c.isReply ? 'ml-6 sm:ml-10 bg-[#F5F7FA]' : 'bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="text-sm">
                    <span className="font-semibold text-[#101D35]">{c.authorName}</span>
                    {c.replyTo && (
                      <span className="text-xs text-[#5A6475] ml-2">
                        replied to {c.replyTo}
                      </span>
                    )}
                    <span className="text-xs text-[#5A6475] ml-2 tabular-nums">
                      · {c.createdAt}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[#252B36] leading-relaxed mb-3">{c.content}</p>
                <div className="flex items-center gap-4 text-xs text-[#5A6475]">
                  <button
                    type="button"
                    onClick={() => onLikeComment(c.id)}
                    className="inline-flex items-center gap-1 hover:text-[#174EA6] transition-colors cursor-pointer tabular-nums"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Helpful ({c.likes})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReplyTo(c.authorName);
                      document.getElementById('comment-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#174EA6] transition-colors cursor-pointer font-medium"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#5A6475] mb-8">
            No comments yet. Share the first perspective on this article below.
          </p>
        )}

        {/* Add Comment Form */}
        <form id="comment-form" onSubmit={handleCommentSubmit} className="space-y-4 pt-6 border-t border-[#E2E7EF]" noValidate>
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#101D35]">
              {replyTo ? `Reply to ${replyTo}` : 'Leave a Comment'}
            </h3>
            {replyTo && (
              <button
                type="button"
                onClick={() => setReplyTo(null)}
                className="text-xs text-[#174EA6] hover:underline cursor-pointer"
              >
                Cancel reply
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comment-name" className="block text-xs font-medium text-[#252B36] mb-1.5">
                Full Name
              </label>
              <input
                id="comment-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none"
              />
            </div>
            <div>
              <label htmlFor="comment-email" className="block text-xs font-medium text-[#252B36] mb-1.5">
                Email Address (kept private)
              </label>
              <input
                id="comment-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comment-body" className="block text-xs font-medium text-[#252B36] mb-1.5">
              Comment
            </label>
            <textarea
              id="comment-body"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your thoughts..."
              className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E7EF] bg-[#F5F7FA] focus:bg-white focus:border-[#174EA6] text-sm outline-none resize-y"
            />
          </div>

          {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
          {postedNotice && (
            <p className="text-xs font-medium text-[#174EA6] flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>Your comment has been published.</span>
            </p>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Post Comment
          </button>
        </form>
      </section>
    </article>
  );
}
