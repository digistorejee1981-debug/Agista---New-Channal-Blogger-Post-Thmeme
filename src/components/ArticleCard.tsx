import { ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { SafeImage } from './SafeImage';

interface ArticleCardProps {
  article: Article;
  variant?: 'grid' | 'lead' | 'horizontal' | 'compact';
  onRead: (articleId: string) => void;
  onCategoryClick?: (category: Article['category']) => void;
}

export function ArticleCard({
  article,
  variant = 'grid',
  onRead,
  onCategoryClick,
}: ArticleCardProps) {
  if (variant === 'lead') {
    return (
      <article className="group bg-white border border-[#E2E7EF] rounded-lg overflow-hidden flex flex-col h-full transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(16,29,53,0.16)]">
        <button
          type="button"
          onClick={() => onRead(article.id)}
          className="block relative aspect-[16/10] w-full overflow-hidden bg-[#E9EEF5] cursor-pointer text-left"
        >
          <SafeImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover editorial-img-zoom"
          />
        </button>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6475] mb-2.5">
            {onCategoryClick ? (
              <button
                type="button"
                onClick={() => onCategoryClick(article.category)}
                className="font-semibold text-[#174EA6] hover:underline cursor-pointer"
              >
                {article.category}
              </button>
            ) : (
              <span className="font-semibold text-[#174EA6]">{article.category}</span>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readingTime} min read</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#101D35] leading-[1.24] mb-3">
            <button
              type="button"
              onClick={() => onRead(article.id)}
              className="text-left hover:text-[#174EA6] transition-colors cursor-pointer"
            >
              {article.title}
            </button>
          </h3>

          <p className="text-[15px] text-[#5A6475] leading-relaxed mb-5 line-clamp-3">
            {article.excerpt}
          </p>

          <div className="mt-auto pt-4 border-t border-[#E2E7EF] flex items-center justify-between gap-4">
            <span className="text-xs sm:text-[13px] text-[#252B36] font-medium">
              {article.author.name}
            </span>
            <button
              type="button"
              onClick={() => onRead(article.id)}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#174EA6] hover:text-[#101D35] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className="group bg-white border border-[#E2E7EF] rounded-lg overflow-hidden grid sm:grid-cols-[200px_1fr] transition-shadow duration-200 hover:shadow-[0_10px_24px_-12px_rgba(16,29,53,0.14)]">
        <button
          type="button"
          onClick={() => onRead(article.id)}
          className="block relative aspect-[4/3] sm:aspect-auto sm:h-full w-full overflow-hidden bg-[#E9EEF5] cursor-pointer"
        >
          <SafeImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover editorial-img-zoom"
          />
        </button>
        <div className="p-5 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A6475] mb-1.5">
            {onCategoryClick ? (
              <button
                type="button"
                onClick={() => onCategoryClick(article.category)}
                className="font-semibold text-[#174EA6] hover:underline cursor-pointer"
              >
                {article.category}
              </button>
            ) : (
              <span className="font-semibold text-[#174EA6]">{article.category}</span>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
          </div>

          <h3 className="font-serif text-[19px] font-semibold text-[#101D35] leading-[1.3] mb-2">
            <button
              type="button"
              onClick={() => onRead(article.id)}
              className="text-left hover:text-[#174EA6] transition-colors cursor-pointer"
            >
              {article.title}
            </button>
          </h3>

          <p className="text-[13.5px] text-[#5A6475] leading-relaxed line-clamp-2 mb-3">
            {article.excerpt}
          </p>

          <div className="flex items-center justify-between text-xs text-[#5A6475]">
            <span>{article.author.name}</span>
            <span className="tabular-nums">{article.readingTime} min read</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group flex items-start gap-4 py-4 border-b border-[#E2E7EF] last:border-b-0 last:pb-0">
        <button
          type="button"
          onClick={() => onRead(article.id)}
          className="w-24 h-[70px] rounded-md overflow-hidden shrink-0 bg-[#E9EEF5] cursor-pointer"
        >
          <SafeImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover editorial-img-zoom"
          />
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-[11.5px] text-[#5A6475] mb-1">
            <span className="font-medium text-[#174EA6]">{article.category}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span className="tabular-nums">{article.publishedAt}</span>
          </div>
          <h4 className="font-serif text-[15.5px] font-semibold text-[#101D35] leading-snug line-clamp-2">
            <button
              type="button"
              onClick={() => onRead(article.id)}
              className="text-left hover:text-[#174EA6] transition-colors cursor-pointer"
            >
              {article.title}
            </button>
          </h4>
        </div>
      </article>
    );
  }

  // Default: 'grid'
  return (
    <article className="group bg-white border border-[#E2E7EF] rounded-lg overflow-hidden flex flex-col h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(16,29,53,0.16)]">
      <button
        type="button"
        onClick={() => onRead(article.id)}
        className="block relative aspect-[4/2.55] w-full overflow-hidden bg-[#E9EEF5] cursor-pointer"
      >
        <SafeImage
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover editorial-img-zoom"
        />
      </button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A6475] mb-2">
          {onCategoryClick ? (
            <button
              type="button"
              onClick={() => onCategoryClick(article.category)}
              className="font-semibold text-[#174EA6] hover:underline cursor-pointer"
            >
              {article.category}
            </button>
          ) : (
            <span className="font-semibold text-[#174EA6]">{article.category}</span>
          )}
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.publishedAt}</span>
        </div>

        <h3 className="font-serif text-[19px] sm:text-[20px] font-semibold text-[#101D35] leading-[1.3] mb-2.5">
          <button
            type="button"
            onClick={() => onRead(article.id)}
            className="text-left hover:text-[#174EA6] transition-colors cursor-pointer"
          >
            {article.title}
          </button>
        </h3>

        <p className="text-[14px] text-[#5A6475] leading-relaxed line-clamp-2 mb-4">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-3.5 border-t border-[#E2E7EF] flex items-center justify-between gap-3 text-xs">
          <span className="text-[#252B36] font-medium truncate">{article.author.name}</span>
          <button
            type="button"
            onClick={() => onRead(article.id)}
            className="inline-flex items-center gap-1 font-semibold text-[#174EA6] hover:text-[#101D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
