export default function BrandLogo({ size = 32, showWordmark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hbridge-brand-grad" x1="88" y1="64" x2="168" y2="166" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="256" height="256" rx="56" fill="#0b0b0e" stroke="#f4f3ef" strokeOpacity="0.12" strokeWidth="4" />
        <path d="M46 44H80V212H46V44Z" fill="#f4f3ef" />
        <path d="M176 44H210V212H176V44Z" fill="#f4f3ef" />
        <path d="M92 72L128 114L164 72V120L128 162L92 120V72Z" fill="url(#hbridge-brand-grad)" />
        <path d="M110 178H146V212H110V178Z" fill="#34d399" />
      </svg>

      {showWordmark && (
        <span className="font-display text-[15px] font-bold tracking-tight text-[#f4f3ef]">
          Himanshu
        </span>
      )}
    </span>
  );
}
