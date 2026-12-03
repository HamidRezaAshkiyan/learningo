import type { ContentItem } from '../types/domain';

interface BookCoverProps {
  book: Pick<
    ContentItem,
    'title' | 'author' | 'level' | 'coverGradient' | 'coverAccent' | 'coverUrl' | 'contentType'
  >;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'w-11 h-14 rounded',
  sm: 'w-16 h-22 rounded-md',
  md: 'w-full aspect-[3/4] rounded-md',
  lg: 'w-48 aspect-[3/4] rounded-lg',
};

export function BookCover({ book, size = 'md', className = '' }: BookCoverProps) {
  const [from, to] = book.coverGradient || ['#002B6B', '#006B5D'];

  if (book.coverUrl) {
    return (
      <div
        className={`relative overflow-hidden bg-light-surface-container shrink-0 ${SIZE_CLASSES[size]} ${className}`}
      >
        <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      style={{
        background: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`,
      }}
      className={`relative overflow-hidden shrink-0 flex flex-col justify-between text-white select-none border border-black/10 ${SIZE_CLASSES[size]} ${className}`}
    >
      {/* Subtle geometric editorial accent */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: book.coverAccent || '#6EF5DE' }}
        className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-1.5 bg-white/15"
      />

      {size === 'xs' ? (
        <div className="p-1.5 flex flex-col justify-between h-full">
          <span className="font-mono text-[8px] font-semibold uppercase tracking-wider text-white/80">
            {book.level}
          </span>
          <span className="font-display text-[9px] font-bold leading-tight line-clamp-2">
            {book.title}
          </span>
        </div>
      ) : (
        <div className={`relative z-10 flex flex-col justify-between h-full ${size === 'lg' ? 'p-4' : 'p-3'}`}>
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-sm bg-white/15 text-white">
              {book.level}
            </span>
            {book.contentType === 'course' && (
              <span className="text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-brand-teal text-white">
                Course
              </span>
            )}
          </div>

          <div className="mt-auto">
            <div
              className="w-6 h-0.5 rounded-full mb-2"
              style={{ backgroundColor: book.coverAccent || '#6EF5DE' }}
            />
            <p
              className={`font-display font-bold leading-snug text-white ${
                size === 'lg' ? 'text-lg' : size === 'sm' ? 'text-xs' : 'text-base'
              } line-clamp-3`}
            >
              {book.title}
            </p>
            {size !== 'sm' && (
              <p className="text-[11px] text-white/75 mt-1 truncate">{book.author}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
