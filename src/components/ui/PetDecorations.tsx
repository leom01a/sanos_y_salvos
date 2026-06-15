interface DecoItem {
  emoji: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  animClass: string;
  delay: string;
  duration: string;
  opacity: number;
}

const ITEMS: DecoItem[] = [
  // Left column
  { emoji: '🐾', top: '4%',  left: '1.5%',  size: 30, animClass: 'animate-float-y',     delay: '0s',   duration: '4s',   opacity: 0.13 },
  { emoji: '🐕', top: '20%', left: '0.5%',  size: 42, animClass: 'animate-drift',        delay: '0.7s', duration: '6.5s', opacity: 0.08 },
  { emoji: '🐾', top: '38%', left: '2%',    size: 22, animClass: 'animate-float-y-rev',  delay: '1.5s', duration: '5s',   opacity: 0.11 },
  { emoji: '🐈', top: '57%', left: '0.8%',  size: 38, animClass: 'animate-drift',        delay: '0.3s', duration: '7.2s', opacity: 0.07 },
  { emoji: '🐾', top: '76%', left: '2.5%',  size: 26, animClass: 'animate-float-y',      delay: '2.1s', duration: '4.5s', opacity: 0.13 },
  { emoji: '🦴', top: '91%', left: '1.5%',  size: 28, animClass: 'animate-wiggle',       delay: '1.8s', duration: '3.8s', opacity: 0.07 },
  // Right column
  { emoji: '🐾', top: '7%',  right: '1.5%', size: 24, animClass: 'animate-float-y-rev',  delay: '1.1s', duration: '5.5s', opacity: 0.11 },
  { emoji: '🦴', top: '24%', right: '0.8%', size: 32, animClass: 'animate-wiggle',       delay: '0.5s', duration: '3.5s', opacity: 0.07 },
  { emoji: '🐾', top: '43%', right: '2%',   size: 20, animClass: 'animate-float-y',      delay: '2.8s', duration: '4.2s', opacity: 0.13 },
  { emoji: '🐕', top: '62%', right: '0.5%', size: 40, animClass: 'animate-drift',        delay: '1.4s', duration: '5.8s', opacity: 0.07 },
  { emoji: '🐾', top: '80%', right: '1.8%', size: 28, animClass: 'animate-float-y-rev',  delay: '0.9s', duration: '6s',   opacity: 0.11 },
  { emoji: '🐈', top: '94%', right: '1%',   size: 34, animClass: 'animate-drift',        delay: '2.4s', duration: '7s',   opacity: 0.07 },
];

export function PetDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ITEMS.map((item, i) => (
        <span
          key={i}
          className={`absolute select-none ${item.animClass}`}
          style={{
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            fontSize: `${item.size}px`,
            opacity: item.opacity,
            animationDelay: item.delay,
            animationDuration: item.duration,
            lineHeight: 1,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
