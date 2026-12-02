interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "w-8 h-8" }: BrandLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 border border-amber-400/40 shadow-sm shadow-amber-500/15 shrink-0 ${className}`}
    >
      <svg className="w-[58%] h-[58%]" viewBox="0 0 24 24" fill="none">
        <path
          d="M13.5 2.5L4.5 13.5H11.5L10.5 21.5L19.5 10.5H12.5L13.5 2.5Z"
          fill="#fbbf24"
          stroke="#fde047"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
