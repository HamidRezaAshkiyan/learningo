export function Logo({
  className = 'h-9 w-auto',
  alt = 'Learningo',
}: {
  className?: string;
  alt?: string;
}) {
  const src = `${import.meta.env.BASE_URL}images/learningo-logo.png`;
  return (
    <span className="inline-flex items-center dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-md transition-colors">
      <img src={src} alt={alt} className={`object-contain select-none ${className}`} />
    </span>
  );
}
