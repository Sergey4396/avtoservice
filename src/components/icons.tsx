import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.6 3.5h2.6l1.3 4-1.9 1.4a12.6 12.6 0 0 0 6.5 6.5l1.4-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.2c-5.4 0-9.8 4.4-9.8 9.8 0 1.7.5 3.4 1.3 4.9L2.2 21.8l5-1.3c1.5.8 3.1 1.2 4.8 1.2 5.4 0 9.8-4.4 9.8-9.8S17.4 2.2 12 2.2Zm0 17.9c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3a8.1 8.1 0 1 1 6.9 3.7Zm4.4-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3.2-.5 0-.2 0-.3-.1-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9 1-.9 2.3s.9 2.6 1 2.8c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Telegram(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M21.4 4.1 2.9 11.3c-1.3.5-1.3 1.3-.2 1.6l4.7 1.5 1.8 5.5c.2.6.4.8 1 .8.5 0 .7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.6-1.5Zm-12 9.4-.2 4.1-1.3-4 9-6.7c.3-.2.5-.1.3.1l-7.8 6.5Z" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function Shield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 5.7v5.5c0 4.3 2.8 7.7 7 9.8 4.2-2.1 7-5.5 7-9.8V5.7L12 3Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </svg>
  );
}

export function Calendar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Car(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 16v-3.2l1.8-4.4A2.5 2.5 0 0 1 8.1 7h7.8a2.5 2.5 0 0 1 2.3 1.4L20 12.8V16" />
      <path d="M3 16h18v2.5h-2.2V16M5.2 18.5V16" />
      <circle cx="7.3" cy="16.3" r="1.7" />
      <circle cx="16.7" cy="16.3" r="1.7" />
      <path d="M4.2 12.5h15.6" />
    </svg>
  );
}

/* --- Иконки услуг --- */

export function DiagnosticsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="M6.5 11.5h2.2l1.4-3 2 5 1.4-2h3.8" />
    </svg>
  );
}

export function MaintenanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.2 6.3a4.3 4.3 0 0 0 5.4 5.4l-8.2 8.2a2.2 2.2 0 0 1-3.1-3.1l8.2-8.2" />
      <path d="M14.2 6.3 12.6 4.7a4.3 4.3 0 0 0-5.8 5.4l2.4 2.4" />
      <path d="m17.6 3.2-3.4 3.1" />
    </svg>
  );
}

export function EngineIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 10h2V8h5v2h2l2.2-2 1.8 1.8-2 2.2v3.5h-1.5V17H8v-1.5H5V19" />
      <path d="M7 10V8M3.5 12.5H5M17 13h3" />
      <path d="M9.5 5.5h5" />
    </svg>
  );
}

export function SuspensionIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h10M7 20h10" />
      <path d="M12 6.5v2.2M12 15.3v2.2" />
      <path d="M8.5 8.7h7M8.5 15.3h7" />
      <path d="M8.5 8.7a3.5 3.5 0 0 0 0 6.6M15.5 8.7a3.5 3.5 0 0 1 0 6.6" />
      <path d="M9.5 11.3h5M9.5 12.8h5" />
    </svg>
  );
}

export function BrakesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.4 6.4l2 2M15.6 15.6l2 2M17.6 6.4l-2 2M8.4 15.6l-2 2" />
    </svg>
  );
}

export function BodyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 15.5V12l1.9-3.6A2.2 2.2 0 0 1 7.9 7h8.2a2.2 2.2 0 0 1 2 1.4L20 12v3.5" />
      <path d="M3.5 15.5h17M5.5 15.5v2.2M18.5 15.5v2.2M4.8 12h14.4" />
      <path d="M16 5.2 19.4 2.8M19.5 7h2.3M16.2 3.1l.6 2.4" />
    </svg>
  );
}

export function ServiceIconMap({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "diagnostics":
      return <DiagnosticsIcon className={className} />;
    case "maintenance":
      return <MaintenanceIcon className={className} />;
    case "engine":
      return <EngineIcon className={className} />;
    case "suspension":
      return <SuspensionIcon className={className} />;
    case "brakes":
      return <BrakesIcon className={className} />;
    case "body":
      return <BodyIcon className={className} />;
  }
}

export type ServiceIconName =
  | "diagnostics"
  | "maintenance"
  | "engine"
  | "suspension"
  | "brakes"
  | "body";
