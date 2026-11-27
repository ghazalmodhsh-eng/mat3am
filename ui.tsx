import { Flame, Star } from "lucide-react";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <span className="brand-mark" aria-hidden="true">
        <Flame size={19} strokeWidth={1.4} />
      </span>
      <span className="brand-text">
        <span className="brand-name">FORNO NERO</span>
        <span className="brand-sub">بيتزا نابوليتانية على نار الحطب</span>
      </span>
    </span>
  );
}

export function OrbitText({
  id,
  text = "WOOD-FIRED · NAPOLI · EST. 1962 · FORNO NERO · ",
  className = "",
}: {
  id: string;
  text?: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <path
          id={id}
          d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
          fill="none"
        />
      </defs>
      <text>
        <textPath href={`#${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export function Stars({ count = 5, size = 13 }: { count?: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${count} من 5 نجوم`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Eyebrow({
  children,
  center = false,
  className = "",
}: {
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <span className={`eyebrow ${center ? "eyebrow--center" : ""} ${className}`}>
      {children}
    </span>
  );
}
