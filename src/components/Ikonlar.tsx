type IkonProps = { className?: string };

const ORTAK = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function YeniSohbetIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function PanelIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
    </svg>
  );
}

export function AramaIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function AyarIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 8.9 19a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 5 8.9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
    </svg>
  );
}

export function CopIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
    </svg>
  );
}

export function KalemIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function KopyalaIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

export function OnayIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

export function GonderIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export function DurdurIkonu({ className }: IkonProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <rect x="7" y="7" width="10" height="10" rx="2" />
    </svg>
  );
}

export function KapatIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function AtacIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M21.4 11.05 12.2 20.3a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 1 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5" />
    </svg>
  );
}

export function MikrofonIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v4" />
    </svg>
  );
}

export function BelgeIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

export function SesDalgaIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M6 10v4M10 7v10M14 5v14M18 9v6" />
    </svg>
  );
}

export function KalkanIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M12 3 5 6v6c0 4.4 3 8.2 7 9 4-.8 7-4.6 7-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function YildizIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M12 3.5 14.4 9l5.6.5-4.2 3.8 1.2 5.6L12 16l-5 2.9 1.2-5.6L4 9.5 9.6 9Z" />
    </svg>
  );
}

export function CikisIkonu({ className }: IkonProps) {
  return (
    <svg {...ORTAK} className={className}>
      <path d="M15 17v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v2" />
      <path d="M19 12H9m10 0-3-3m3 3-3 3" />
    </svg>
  );
}
