"use client";

import { useEffect, useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { Logo } from "@/components/Logo";
import {
  ArrowRight,
  Close,
  Menu,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { nav, site } from "@/lib/site";

export function Header() {
  const { openBooking, openCallback } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleBook() {
    setMenuOpen(false);
    openBooking();
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || menuOpen
            ? "border-b border-line-dark bg-ink/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-paper/65 transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-[15px] font-bold text-paper transition-colors hover:text-accent xl:inline-flex"
              aria-label={`Позвонить: ${site.phone}`}
            >
              <Phone className="h-[18px] w-[18px] text-accent" />
              {site.phone}
            </a>

            <button
              type="button"
              onClick={openCallback}
              className="hidden rounded-full border border-line-dark px-4 py-2.5 text-[13px] font-semibold text-paper/80 transition-colors hover:border-paper/50 hover:text-paper xl:inline-flex"
            >
              Перезвоните мне
            </button>

            <a
              href={site.phoneHref}
              className="grid h-10 w-10 place-items-center rounded-full border border-line-dark text-paper transition-colors hover:border-paper/50 xl:hidden"
              aria-label={`Позвонить: ${site.phone}`}
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>

            <button
              type="button"
              onClick={handleBook}
              className="btn btn-accent btn-sm hidden sm:inline-flex"
            >
              Записаться
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-dark text-paper transition-colors hover:border-paper/50 lg:hidden"
            >
              {menuOpen ? (
                <Close className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[45] overflow-y-auto bg-ink text-paper transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >
        <div className="flex min-h-full flex-col px-5 pb-8 pt-[92px] sm:px-8">
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? undefined : -1}
                className="group flex items-baseline justify-between border-b border-line-dark py-4 transition-colors hover:text-accent"
              >
                <span className="font-display text-[32px] font-semibold uppercase leading-none sm:text-[40px]">
                  {item.label}
                </span>
                <span className="font-display text-sm text-paper/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-7 grid grid-cols-2 gap-2.5">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light py-3.5 text-sm"
            >
              <WhatsApp className="h-[18px] w-[18px]" />
              WhatsApp
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light py-3.5 text-sm"
            >
              <Telegram className="h-[18px] w-[18px]" />
              Telegram
            </a>
          </div>

          <div className="mt-2.5 grid gap-2.5">
            <button
              type="button"
              onClick={handleBook}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-accent w-full"
            >
              Записаться в сервис
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
            <a
              href={site.phoneHref}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn-outline-light w-full"
            >
              <Phone className="h-[18px] w-[18px]" />
              {site.phone}
            </a>
          </div>

          <div className="mt-auto pt-8 text-sm leading-relaxed text-mist">
            <p>{site.address}</p>
            <p className="mt-1">{site.hoursShort}</p>
          </div>
        </div>
      </div>
    </>
  );
}
