import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  slides: Article[];
  onReadArticle: (articleId: string) => void;
}

export function HeroSlider({ slides, onReadArticle }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  if (slides.length === 0) return null;

  return (
    <section
      aria-label="Featured Stories"
      className="relative w-full overflow-hidden bg-[#101D35] rounded-lg shadow-[0_14px_34px_-16px_rgba(16,29,53,0.45)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[420px] sm:h-[460px] lg:h-[500px] w-full">
        {slides.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover"
              />
              {/* Measured gradient scrim for WCAG AA+ readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/95 via-[#101D35]/60 to-[#101D35]/20 lg:bg-gradient-to-r lg:from-[#101D35]/92 lg:via-[#101D35]/58 lg:to-transparent" />

              <div className="absolute inset-0 flex items-end lg:items-center">
                <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pb-14 lg:pb-0">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#F5B942] mb-3">
                      <span>{slide.category}</span>
                      <span aria-hidden="true" className="text-white/50">·</span>
                      <span className="text-slate-200 tabular-nums">{slide.publishedAt}</span>
                      <span aria-hidden="true" className="text-white/50">·</span>
                      <span className="text-slate-200 tabular-nums">{slide.readingTime} min read</span>
                    </div>

                    <h1 className="font-serif text-[28px] sm:text-[38px] lg:text-[46px] font-semibold text-white leading-[1.14] tracking-[-0.015em] mb-4">
                      {slide.title}
                    </h1>

                    <p className="text-sm sm:text-[16px] text-slate-200 leading-relaxed max-w-xl mb-6 line-clamp-3 sm:line-clamp-2">
                      {slide.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onReadArticle(slide.id)}
                        className="inline-flex items-center gap-2 bg-[#F5B942] hover:bg-white text-[#101D35] font-semibold text-sm px-5 py-2.5 rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <span className="hidden sm:inline text-xs sm:text-[13px] text-slate-300">
                        By {slide.author.name}, {slide.author.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous featured story"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#101D35]/70 hover:bg-[#174EA6] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next featured story"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#101D35]/70 hover:bg-[#174EA6] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Progress Indicators */}
        <div className="absolute bottom-5 left-6 sm:left-10 lg:left-14 z-20 flex items-center gap-2.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === current ? 'w-9 bg-[#F5B942]' : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
