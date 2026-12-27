import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  ActiveView,
  CategorySlug,
  CommentItem,
  StaticPageId,
} from './types';
import {
  ARTICLES,
  CATEGORIES,
  INITIAL_COMMENTS,
} from './data/articles';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ArticleCard } from './components/ArticleCard';
import { Sidebar } from './components/Sidebar';
import { ArticleDetail } from './components/ArticleDetail';
import { StaticPages } from './components/StaticPages';
import { Footer } from './components/Footer';
import { BloggerXmlModal } from './components/BloggerXmlModal';

const STORAGE_COMMENTS_KEY = 'agista_comments_v1';
const STORAGE_SUBSCRIBER_KEY = 'agista_subscriber_v1';

const TRENDING_TOPICS = [
  'Corporate Strategy',
  'Capital Allocation',
  'Cloud',
  'SEO',
  'Blogger XML',
  'Leadership',
];

export default function App() {
  const [view, setView] = useState<ActiveView>({ type: 'home' });
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('All');
  const [activeSubCategory, setActiveSubCategory] = useState<string | null>(null);
  const [activeArchive, setActiveArchive] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [xmlModalOpen, setXmlModalOpen] = useState(false);

  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_COMMENTS_KEY);
      return saved ? (JSON.parse(saved) as CommentItem[]) : INITIAL_COMMENTS;
    } catch {
      return INITIAL_COMMENTS;
    }
  });

  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(STORAGE_SUBSCRIBER_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMMENTS_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [comments]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHome = () => {
    setView({ type: 'home' });
    setActiveCategory('All');
    setActiveSubCategory(null);
    setActiveArchive(null);
    setActiveTag(null);
    setSearchQuery('');
    setVisibleCount(6);
    scrollToTop();
  };

  const handleSelectCategory = (cat: CategorySlug, sub?: string) => {
    setView({ type: 'home' });
    setActiveCategory(cat);
    setActiveSubCategory(sub || null);
    setActiveArchive(null);
    setActiveTag(null);
    setVisibleCount(6);
    scrollToTop();
  };

  const handleSelectArchive = (month: string | null) => {
    setView({ type: 'home' });
    setActiveArchive(month);
    setActiveCategory('All');
    setActiveSubCategory(null);
    setActiveTag(null);
    setVisibleCount(6);
    scrollToTop();
  };

  const handleSelectTag = (tag: string) => {
    setView({ type: 'home' });
    setActiveTag(tag);
    setActiveCategory('All');
    setActiveSubCategory(null);
    setActiveArchive(null);
    setVisibleCount(6);
    scrollToTop();
  };

  const handleSelectArticle = (articleId: string) => {
    setView({ type: 'article', articleId });
    scrollToTop();
  };

  const handleSelectPage = (pageId: StaticPageId) => {
    setView({ type: 'page', pageId });
    scrollToTop();
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    if (view.type !== 'home') {
      setView({ type: 'home' });
    }
    setActiveTag(null);
    setActiveArchive(null);
    setVisibleCount(10);
    const el = document.getElementById('articles-feed');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscribe = (email: string): boolean => {
    setSubscribedEmail(email);
    try {
      window.localStorage.setItem(STORAGE_SUBSCRIBER_KEY, email);
    } catch {
      // Ignore storage errors
    }
    return true;
  };

  const handleAddComment = (
    articleId: string,
    authorName: string,
    email: string,
    content: string,
    replyTo?: string
  ) => {
    const newComment: CommentItem = {
      id: `c-${Date.now()}`,
      articleId,
      authorName,
      email,
      content,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      likes: 0,
      isReply: !!replyTo,
      replyTo,
    };
    setComments((prev) => [...prev, newComment]);
  };

  const handleLikeComment = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  const sliderArticles = useMemo(
    () =>
      ARTICLES.filter((a) => a.sliderOrder).sort(
        (a, b) => (a.sliderOrder || 0) - (b.sliderOrder || 0)
      ),
    []
  );

  const featuredLead = ARTICLES[0];
  const featuredSide = useMemo(() => ARTICLES.slice(1, 3), []);
  const recommendedPosts = useMemo(
    () => ARTICLES.filter((a) => a.recommended).slice(0, 3),
    []
  );
  const businessSectionPosts = useMemo(
    () => ARTICLES.filter((a) => a.category === 'Business' || a.category === 'Finance').slice(0, 3),
    []
  );
  const techMarketingPosts = useMemo(
    () =>
      ARTICLES.filter(
        (a) => a.category === 'Technology' || a.category === 'Digital Marketing'
      ).slice(0, 3),
    []
  );

  const hasActiveFilter =
    activeCategory !== 'All' ||
    !!activeSubCategory ||
    !!activeArchive ||
    !!activeTag ||
    searchQuery.trim().length > 0;

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      if (activeCategory !== 'All' && article.category !== activeCategory) return false;
      if (activeSubCategory && article.subCategory !== activeSubCategory) return false;
      if (activeArchive && article.archiveMonth !== activeArchive) return false;
      if (
        activeTag &&
        !article.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          article.title,
          article.subtitle,
          article.excerpt,
          article.category,
          article.subCategory,
          article.author.name,
          ...article.tags,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [activeCategory, activeSubCategory, activeArchive, activeTag, searchQuery]);

  const currentArticle =
    view.type === 'article'
      ? ARTICLES.find((a) => a.id === view.articleId) || ARTICLES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#252B36]">
      <Header
        tickerArticles={ARTICLES.slice(0, 5)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        onSearchSubmit={handleSearchSubmit}
        activeCategory={activeCategory}
        activeSubCategory={activeSubCategory}
        activePageId={view.type === 'page' ? view.pageId : null}
        onSelectHome={handleSelectHome}
        onSelectCategory={handleSelectCategory}
        onSelectPage={handleSelectPage}
        onSelectArticle={handleSelectArticle}
        onOpenXmlModal={() => setXmlModalOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 pt-7 sm:pt-8">
        {/* Full-Width Hero Featured Slider on Unfiltered Homepage */}
        {view.type === 'home' && !hasActiveFilter && (
          <div className="mb-10">
            <HeroSlider slides={sliderArticles} onReadArticle={handleSelectArticle} />
          </div>
        )}

        {/* Active Filter Context Bar */}
        {view.type === 'home' && hasActiveFilter && (
          <div className="mb-7 bg-white border border-[#E2E7EF] rounded-lg px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#252B36]">
              Showing <strong className="tabular-nums">{filteredArticles.length}</strong>{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
              {activeCategory !== 'All' && (
                <span>
                  {' '}
                  in <strong className="text-[#174EA6]">{activeCategory}</strong>
                  {activeSubCategory && ` · ${activeSubCategory}`}
                </span>
              )}
              {activeTag && (
                <span>
                  {' '}
                  tagged <strong className="text-[#174EA6]">{activeTag}</strong>
                </span>
              )}
              {activeArchive && (
                <span>
                  {' '}
                  from <strong className="text-[#174EA6]">{activeArchive}</strong>
                </span>
              )}
              {searchQuery.trim() && (
                <span>
                  {' '}
                  matching <strong className="text-[#174EA6]">“{searchQuery.trim()}”</strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleSelectHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174EA6] hover:text-[#101D35] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          </div>
        )}

        {/* Main 2-Column Asymmetric Magazine Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_336px] gap-8 lg:gap-9 items-start">
          {/* Primary Content Column */}
          <div className="min-w-0">
            {view.type === 'home' && (
              <div className="space-y-12">
                {/* Featured Blog Posts (3-Tier Editorial Salience) */}
                {!hasActiveFilter && (
                  <section aria-label="Featured Blog Posts">
                    <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#E2E7EF]">
                      <h2 className="font-serif text-[26px] font-semibold text-[#101D35]">
                        Featured Stories
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('Business')}
                        className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#174EA6] hover:text-[#101D35] cursor-pointer whitespace-nowrap"
                      >
                        <span>View Business</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-6 items-stretch">
                      <ArticleCard
                        article={featuredLead}
                        variant="lead"
                        onRead={handleSelectArticle}
                        onCategoryClick={(c) => handleSelectCategory(c)}
                      />
                      <div className="flex flex-col gap-5 justify-between">
                        {featuredSide.map((item) => (
                          <ArticleCard
                            key={item.id}
                            article={item}
                            variant="horizontal"
                            onRead={handleSelectArticle}
                            onCategoryClick={(c) => handleSelectCategory(c)}
                          />
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Trending Topics Interactive Bar */}
                {!hasActiveFilter && (
                  <section
                    aria-label="Trending Topics"
                    className="bg-white border border-[#E2E7EF] rounded-lg px-5 py-4 flex flex-wrap items-center gap-3"
                  >
                    <span className="text-xs font-semibold text-[#101D35] whitespace-nowrap mr-1">
                      Trending Topics:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {TRENDING_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleSelectTag(topic)}
                          className="px-3 py-1.5 rounded-md bg-[#F5F7FA] hover:bg-[#174EA6] text-[#252B36] hover:text-white border border-[#E2E7EF] hover:border-[#174EA6] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* Latest Articles / Filtered Feed with Interactive Category Filter Tabs */}
                <section id="articles-feed" className="scroll-mt-20">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 mb-6 border-b border-[#E2E7EF]">
                    <h2 className="font-serif text-[26px] font-semibold text-[#101D35]">
                      {hasActiveFilter ? 'Matching Articles' : 'Latest Articles'}
                    </h2>

                    <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                      {(['All', ...CATEGORIES] as CategorySlug[]).map((cat) => {
                        const active = activeCategory === cat && !activeTag && !activeArchive;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => handleSelectCategory(cat)}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#174EA6] text-white'
                                : 'text-[#5A6475] hover:text-[#101D35] hover:bg-[#E9EEF5]'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {filteredArticles.length > 0 ? (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredArticles.slice(0, visibleCount).map((article) => (
                          <ArticleCard
                            key={article.id}
                            article={article}
                            variant="grid"
                            onRead={handleSelectArticle}
                            onCategoryClick={(c) => handleSelectCategory(c)}
                          />
                        ))}
                      </div>

                      {visibleCount < filteredArticles.length && (
                        <div className="mt-8 text-center">
                          <button
                            type="button"
                            onClick={() => setVisibleCount((prev) => prev + 4)}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-white hover:bg-[#174EA6] text-[#101D35] hover:text-white border border-[#E2E7EF] hover:border-[#174EA6] text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>Load More Articles</span>
                            <span className="text-xs opacity-75 tabular-nums">
                              ({filteredArticles.length - visibleCount} remaining)
                            </span>
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="bg-white border border-[#E2E7EF] rounded-lg p-12 text-center">
                      <Search className="w-8 h-8 text-[#5A6475] mx-auto mb-3 opacity-60" />
                      <h3 className="font-serif text-xl font-semibold text-[#101D35] mb-1.5">
                        No articles found
                      </h3>
                      <p className="text-sm text-[#5A6475] mb-5">
                        Try adjusting your search keywords or browsing one of our main categories.
                      </p>
                      <button
                        type="button"
                        onClick={handleSelectHome}
                        className="px-5 py-2.5 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </section>

                {/* Category-wise Editorial Sections (Shown on Unfiltered Homepage) */}
                {!hasActiveFilter && (
                  <>
                    <section aria-label="Business and Finance Desk">
                      <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#E2E7EF]">
                        <h2 className="font-serif text-[26px] font-semibold text-[#101D35]">
                          Business &amp; Finance
                        </h2>
                        <button
                          type="button"
                          onClick={() => handleSelectCategory('Finance')}
                          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#174EA6] hover:text-[#101D35] cursor-pointer whitespace-nowrap"
                        >
                          <span>More Finance</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        {businessSectionPosts[0] && (
                          <ArticleCard
                            article={businessSectionPosts[0]}
                            variant="grid"
                            onRead={handleSelectArticle}
                            onCategoryClick={(c) => handleSelectCategory(c)}
                          />
                        )}
                        <div className="bg-white border border-[#E2E7EF] rounded-lg px-5 py-2">
                          {businessSectionPosts.slice(1).map((item) => (
                            <ArticleCard
                              key={item.id}
                              article={item}
                              variant="compact"
                              onRead={handleSelectArticle}
                            />
                          ))}
                          {ARTICLES.filter((a) => a.category === 'Tutorials')
                            .slice(0, 1)
                            .map((item) => (
                              <ArticleCard
                                key={item.id}
                                article={item}
                                variant="compact"
                                onRead={handleSelectArticle}
                              />
                            ))}
                        </div>
                      </div>
                    </section>

                    <section aria-label="Technology and Digital Marketing">
                      <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#E2E7EF]">
                        <h2 className="font-serif text-[26px] font-semibold text-[#101D35]">
                          Technology &amp; Digital Marketing
                        </h2>
                        <button
                          type="button"
                          onClick={() => handleSelectCategory('Technology')}
                          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#174EA6] hover:text-[#101D35] cursor-pointer whitespace-nowrap"
                        >
                          <span>More Technology</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="space-y-4">
                        {techMarketingPosts.map((item) => (
                          <ArticleCard
                            key={item.id}
                            article={item}
                            variant="horizontal"
                            onRead={handleSelectArticle}
                            onCategoryClick={(c) => handleSelectCategory(c)}
                          />
                        ))}
                      </div>
                    </section>

                    {/* Recommended Articles */}
                    <section aria-label="Recommended Articles">
                      <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#E2E7EF]">
                        <h2 className="font-serif text-[26px] font-semibold text-[#101D35]">
                          Recommended Reading
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {recommendedPosts.map((item) => (
                          <ArticleCard
                            key={item.id}
                            article={item}
                            variant="grid"
                            onRead={handleSelectArticle}
                            onCategoryClick={(c) => handleSelectCategory(c)}
                          />
                        ))}
                      </div>
                    </section>
                  </>
                )}
              </div>
            )}

            {view.type === 'article' && currentArticle && (
              <ArticleDetail
                article={currentArticle}
                allArticles={ARTICLES}
                comments={comments}
                onAddComment={handleAddComment}
                onLikeComment={handleLikeComment}
                onSelectHome={handleSelectHome}
                onSelectCategory={(c) => handleSelectCategory(c)}
                onSelectArticle={handleSelectArticle}
                onSelectTag={handleSelectTag}
              />
            )}

            {view.type === 'page' && (
              <StaticPages
                pageId={view.pageId}
                onSelectHome={handleSelectHome}
                onOpenXmlModal={() => setXmlModalOpen(true)}
              />
            )}
          </div>

          {/* Right Sidebar Column */}
          <Sidebar
            allArticles={ARTICLES}
            activeCategory={activeCategory}
            activeArchive={activeArchive}
            onSelectArticle={handleSelectArticle}
            onSelectCategory={(c) => handleSelectCategory(c)}
            onSelectArchive={handleSelectArchive}
            onSubscribe={handleSubscribe}
            subscribedEmail={subscribedEmail}
            onOpenXmlModal={() => setXmlModalOpen(true)}
          />
        </div>
      </main>

      <Footer
        onSelectHome={handleSelectHome}
        onSelectCategory={(c) => handleSelectCategory(c)}
        onSelectPage={handleSelectPage}
        onOpenXmlModal={() => setXmlModalOpen(true)}
        onSubscribe={handleSubscribe}
        subscribedEmail={subscribedEmail}
      />

      <BloggerXmlModal open={xmlModalOpen} onClose={() => setXmlModalOpen(false)} />
    </div>
  );
}
