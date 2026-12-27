import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  FileCode2,
} from 'lucide-react';
import { Article, CategorySlug, StaticPageId } from '../types';
import { NAV_ITEMS, SOCIAL_CHANNELS } from '../data/articles';
import { SocialIcon } from './SocialIcons';

interface HeaderProps {
  tickerArticles: Article[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  activeCategory: CategorySlug;
  activeSubCategory: string | null;
  activePageId: StaticPageId | null;
  onSelectHome: () => void;
  onSelectCategory: (cat: CategorySlug, sub?: string) => void;
  onSelectPage: (pageId: StaticPageId) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenXmlModal: () => void;
}

export function Header({
  tickerArticles,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  activeCategory,
  activeSubCategory,
  activePageId,
  onSelectHome,
  onSelectCategory,
  onSelectPage,
  onSelectArticle,
  onOpenXmlModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [searchOpenMobile, setSearchOpenMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(localQuery);
    onSearchSubmit(localQuery);
    setSearchOpenMobile(false);
  };

  const tickerDouble = [...tickerArticles, ...tickerArticles];

  return (
    <div className="w-full">
      {/* 1. Top Latest News Ticker & Social Media Strip */}
      <div className="bg-[#101D35] text-slate-200 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="shrink-0 text-[11px] font-bold tracking-wide text-[#101D35] bg-[#F5B942] px-2.5 py-0.5 rounded-[3px] whitespace-nowrap">
              Latest News
            </span>
            <div className="agista-ticker-wrapper overflow-hidden flex-1 min-w-0">
              <div className="agista-ticker-track items-center gap-10">
                {tickerDouble.map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectArticle(item.id)}
                    className="text-xs sm:text-[13px] text-slate-200 hover:text-[#F5B942] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
                  >
                    <span className="text-[#F5B942]/80 font-medium">{item.category}</span>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0 pl-4 border-l border-white/10">
            {SOCIAL_CHANNELS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="text-slate-300 hover:text-[#F5B942] transition-transform duration-150 hover:-translate-y-0.5 p-1"
              >
                <SocialIcon id={social.id} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Masthead Brand Area & Search Bar */}
      <div className="bg-white border-b border-[#E2E7EF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-5">
          {/* Logo Mark & Tagline */}
          <button
            type="button"
            onClick={onSelectHome}
            className="flex items-center gap-3.5 text-left group cursor-pointer focus-visible:rounded-md"
          >
            <div className="w-11 h-11 rounded-md bg-gradient-to-br from-[#101D35] to-[#174EA6] flex items-center justify-center shrink-0 shadow-sm">
              <span className="font-serif text-2xl font-bold text-[#F5B942] leading-none">A</span>
            </div>
            <div>
              <div className="font-serif text-[28px] sm:text-[34px] font-bold tracking-tight text-[#101D35] leading-none group-hover:text-[#174EA6] transition-colors">
                AGISTA
              </div>
              <p className="text-xs sm:text-[13px] text-[#5A6475] mt-1 tracking-[0.015em]">
                Ideas, Inspiration &amp; Business Insights
              </p>
            </div>
          </button>

          {/* Search & Blogger XML Action */}
          <div className="hidden lg:flex items-center gap-4">
            <form
              onSubmit={handleSubmit}
              className="flex items-center bg-[#F5F7FA] border border-[#E2E7EF] rounded-md overflow-hidden focus-within:border-[#174EA6] focus-within:ring-2 focus-within:ring-[#174EA6]/15 transition-all w-[340px]"
              role="search"
            >
              <input
                type="search"
                value={localQuery}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  onSearchChange(e.target.value);
                }}
                placeholder="Search articles, topics, authors..."
                aria-label="Search articles"
                className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#252B36] placeholder:text-[#5A6475] outline-none"
              />
              {localQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setLocalQuery('');
                    onSearchChange('');
                  }}
                  aria-label="Clear search"
                  className="px-2 text-[#5A6475] hover:text-[#101D35] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="bg-[#174EA6] hover:bg-[#101D35] text-white px-4 py-2.5 text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </form>

            <button
              type="button"
              onClick={onOpenXmlModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#101D35] bg-[#F5B942] hover:bg-[#E7A930] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileCode2 className="w-4 h-4" />
              <span>Blogger XML</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpenMobile((v) => !v)}
              aria-label="Toggle search"
              className="w-10 h-10 flex items-center justify-center rounded-md border border-[#E2E7EF] text-[#101D35] hover:bg-[#F5F7FA] cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenXmlModal}
              aria-label="View Blogger XML template"
              className="h-10 px-3 flex items-center gap-1.5 rounded-md bg-[#F5B942] text-[#101D35] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>XML</span>
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search */}
        {searchOpenMobile && (
          <div className="lg:hidden px-4 pb-4">
            <form onSubmit={handleSubmit} className="flex border border-[#E2E7EF] rounded-md overflow-hidden bg-[#F5F7FA]">
              <input
                type="search"
                value={localQuery}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  onSearchChange(e.target.value);
                }}
                placeholder="Search business insights..."
                className="flex-1 bg-transparent px-3.5 py-2.5 text-sm outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="bg-[#174EA6] text-white px-4 text-sm font-medium cursor-pointer"
              >
                Go
              </button>
            </form>
          </div>
        )}
      </div>

      {/* 3. Sticky Navigation Bar with Dropdown Menus */}
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 bg-[#101D35] text-slate-100 shadow-[0_6px_20px_-8px_rgba(16,29,53,0.4)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between h-12">
          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1 h-full">
            {NAV_ITEMS.map((item) => {
              const isHome = item.label === 'Home';
              const isActive =
                (isHome && activeCategory === 'All' && !activePageId) ||
                (item.pageId && activePageId === item.pageId) ||
                (item.category && !activePageId && activeCategory === item.category);
              const hasDropdown = !!item.dropdown?.length;

              return (
                <li
                  key={item.label}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isHome) onSelectHome();
                      else if (item.pageId) onSelectPage(item.pageId);
                      else if (item.category) onSelectCategory(item.category);
                      setOpenDropdown(null);
                    }}
                    className={`h-full px-3.5 flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 relative transition-colors cursor-pointer ${
                      isActive ? 'text-[#F5B942]' : 'text-slate-100 hover:text-[#F5B942]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#F5B942]"
                      />
                    )}
                  </button>

                  {hasDropdown && openDropdown === item.label && (
                    <div className="absolute top-full left-0 w-56 bg-white text-[#252B36] border border-[#E2E7EF] rounded-b-md shadow-[0_14px_30px_rgba(16,29,53,0.14)] py-1.5 z-50">
                      {item.dropdown!.map((sub) => {
                        const subActive =
                          activeCategory === sub.category && activeSubCategory === sub.subCategory;
                        return (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              onSelectCategory(sub.category, sub.subCategory);
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-2 text-[13.5px] transition-colors cursor-pointer ${
                              subActive
                                ? 'bg-[#F5F7FA] text-[#174EA6] font-semibold'
                                : 'text-[#252B36] hover:bg-[#F5F7FA] hover:text-[#174EA6]'
                            }`}
                          >
                            {sub.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger Trigger */}
          <div className="flex lg:hidden items-center justify-between w-full">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex items-center gap-2 text-sm font-medium text-white py-2 cursor-pointer"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span>{mobileMenuOpen ? 'Close Menu' : 'Sections'}</span>
            </button>
            <button
              type="button"
              onClick={onSelectHome}
              className="font-serif font-bold tracking-wide text-[#F5B942] text-sm cursor-pointer"
            >
              AGISTA
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#101D35] border-t border-white/10 max-h-[75vh] overflow-y-auto px-4 pb-6 pt-2">
            <ul className="divide-y divide-white/10">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = !!item.dropdown?.length;
                const expanded = mobileExpanded === item.label;
                return (
                  <li key={item.label} className="py-1">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          if (item.label === 'Home') onSelectHome();
                          else if (item.pageId) onSelectPage(item.pageId);
                          else if (item.category) onSelectCategory(item.category);
                          setMobileMenuOpen(false);
                        }}
                        className="py-2.5 text-[15px] font-medium text-slate-100 hover:text-[#F5B942] text-left flex-1 cursor-pointer"
                      >
                        {item.label}
                      </button>
                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          aria-label={`Expand ${item.label}`}
                          className="p-2 text-slate-300 cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasDropdown && expanded && (
                      <ul className="pl-4 pb-2 space-y-1">
                        {item.dropdown!.map((sub) => (
                          <li key={sub.label}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectCategory(sub.category, sub.subCategory);
                                setMobileMenuOpen(false);
                              }}
                              className="w-full text-left py-2 text-sm text-slate-300 hover:text-[#F5B942] cursor-pointer"
                            >
                              {sub.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-4">
              {SOCIAL_CHANNELS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="text-slate-300 hover:text-[#F5B942]"
                >
                  <SocialIcon id={s.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
