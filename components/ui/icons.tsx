const Icon = ({
  d,
  size = 20,
  className = "",
  fill = "none",
}: {
  d: React.ReactNode;
  size?: number;
  className?: string;
  fill?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {d}
  </svg>
);

export const Sprout = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.1-1.9-2.7-4 2-.3 3.7-.1 5.2.6Z" />
        <path d="M14.1 6c-.9 1.2-1.5 2.4-1.6 3.6.7.1 1.4 0 2.1-.3 1.2-.6 2-1.7 2.4-3.7-1.2-.1-2.2.1-2.9.4Z" />
      </>
    }
  />
);

export const Shield = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1 1 0 0 1 1.5 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    }
  />
);

export const Layers = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M12.8 2.5a2 2 0 0 0-1.6 0L2.6 6.3a1 1 0 0 0 0 1.8l8.6 3.8a2 2 0 0 0 1.6 0l8.6-3.8a1 1 0 0 0 0-1.8Z" />
        <path d="m22 12.5-9.2 4a2 2 0 0 1-1.6 0L2 12.5" />
        <path d="m22 17-9.2 4a2 2 0 0 1-1.6 0L2 17" />
      </>
    }
  />
);

export const Award = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <circle cx="12" cy="9" r="6" />
        <path d="M8.2 13.9 7 22l5-3 5 3-1.2-8.1" />
      </>
    }
  />
);

export const ArrowRight = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    }
  />
);

export const Play = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 5 4-5 4Z" />
      </>
    }
  />
);

export const Microbe = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="10" cy="10" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="14.2" cy="11" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="11.5" cy="14" r="0.7" fill="currentColor" stroke="none" />
    <line x1="12" y1="7" x2="12" y2="4" />
    <circle cx="12" cy="3.2" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    <line x1="16.2" y1="9" x2="18.5" y2="7" />
    <circle cx="19.2" cy="6.3" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    <line x1="16.2" y1="15" x2="18.5" y2="17" />
    <circle cx="19.2" cy="17.7" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    <line x1="7.8" y1="9" x2="5.5" y2="7" />
    <circle cx="4.8" cy="6.3" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    <line x1="7.8" y1="15" x2="5.5" y2="17" />
    <circle cx="4.8" cy="17.7" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    <line x1="12" y1="17" x2="12" y2="20" />
    <circle cx="12" cy="20.8" r="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export const Trend = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M16 7h6v6" />
        <path d="m22 7-8.5 8.5-5-5L2 17" />
      </>
    }
  />
);

export const Check = (p: { size?: number; className?: string }) => (
  <Icon {...p} d={<path d="m5 12 4.5 4.5L19 7" />} />
);

export const Menu = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    }
  />
);

export const X = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M6 6 18 18" />
        <path d="M18 6 6 18" />
      </>
    }
  />
);

export const MapPin = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="2.6" />
      </>
    }
  />
);

export const Coins = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <circle cx="9" cy="9" r="6" />
        <path d="M16.5 4.2a6 6 0 0 1 0 11.6" />
        <path d="M14.5 21a6 6 0 0 0 4-9" />
      </>
    }
  />
);

export const Quote = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    fill="currentColor"
    d={
      <path
        stroke="none"
        d="M7.5 6C5 6 3 8 3 10.5S5 15 7.5 15c.2 1.6-.6 3-2.3 4.2-.4.3-.2 1 .3 1 3.7-.3 6.2-3.3 6.2-7.7V10.5C11.7 8 9.9 6 7.5 6Zm9 0C14 6 12 8 12 10.5S14 15 16.5 15c.2 1.6-.6 3-2.3 4.2-.4.3-.2 1 .3 1 3.7-.3 6.2-3.3 6.2-7.7V10.5C20.7 8 18.9 6 16.5 6Z"
      />
    }
  />
);

export const Calendar = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9h18" />
        <path d="M8 2.5v4" />
        <path d="M16 2.5v4" />
      </>
    }
  />
);

export const Beaker = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M9 3h6" />
        <path d="M10 3v6.5L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-2.9L14 9.5V3" />
        <path d="M7.5 15h9" />
      </>
    }
  />
);

export const MessageCircle = (p: { size?: number; className?: string }) => (
  <Icon {...p} d={<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />} />
);

export const Building2 = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </>
    }
  />
);

export const Store = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M2 7 5 2h14l3 5" />
        <path d="M2 7h20v2a4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1-4 4 4 4 0 0 1-4-4V7Z" />
        <path d="M4 13v8h16v-8" />
        <path d="M9 21v-6h6v6" />
      </>
    }
  />
);

export const Bot = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M12 8V4H8" />
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </>
    }
  />
);

export const Factory = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </>
    }
  />
);

export const ShoppingBag = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    }
  />
);

export const ExternalLink = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    }
  />
);

export const Globe = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
      </>
    }
  />
);

export const FileText = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h8" />
        <path d="M8 9h2" />
      </>
    }
  />
);

export const Copy = (p: { size?: number; className?: string }) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <rect x="2" y="2" width="13" height="13" rx="2" />
      </>
    }
  />
);

export const ChevDown = (p: { size?: number; className?: string }) => (
  <Icon {...p} d={<path d="m6 9 6 6 6-6" />} />
);

export const ChevLeft = (p: { size?: number; className?: string }) => (
  <Icon {...p} d={<path d="M15 18l-6-6 6-6" />} />
);

export const ChevRight = (p: { size?: number; className?: string }) => (
  <Icon {...p} d={<path d="M9 6l6 6-6 6" />} />
);
