import Link from "next/link";

export function Logo({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Автосервис «Момент» — на главную"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-accent transition-transform duration-300 group-hover:-rotate-6">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          stroke="#0c0d0f"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M8 30V10l12 12 12-12v20" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[23px] font-semibold uppercase tracking-[0.08em] text-paper">
          Момент
        </span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.36em] text-mist">
          автосервис
        </span>
      </span>
    </Link>
  );
}
