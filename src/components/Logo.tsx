export function Logo({
  className = 'h-7 w-auto',
  alt = 'Learningo',
}: {
  className?: string;
  alt?: string;
}) {
  const src = `${import.meta.env.BASE_URL}images/learningo-logo.png`;
  return <img src={src} alt={alt} className={`object-contain select-none ${className}`} />;
}
