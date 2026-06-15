interface IllustrationFrameProps {
  src: string;
  alt: string;
  className?: string;
}

export function IllustrationFrame({ src, alt, className = '' }: IllustrationFrameProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-contain drop-shadow-md" />
    </div>
  );
}
