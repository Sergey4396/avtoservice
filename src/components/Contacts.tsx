"use client";

import { useBooking } from "@/components/BookingProvider";
import { LeadForm } from "@/components/LeadForm";
import { MapCard } from "@/components/MapCard";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { site } from "@/lib/site";

export function Contacts() {
  const { openCallback } = useBooking();

  return (
    <section
      id="contacts"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28"
    >
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[130px]"
        aria-hidden
      />

      <div className="wrap relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
        <div data-reveal>
          <p className="eyebrow text-paper/55">Контакты и запись</p>
          <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
            Запишитесь на{" "}
            <span className="text-accent">удобное время</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-paper/65">
            Оставьте заявку — мастер перезвонит в течение 10 минут в рабочее
            время, уточнит детали и подтвердит запись. Или свяжитесь с нами
            любым удобным способом.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[22px] border border-line-dark bg-ink-2/70 p-5 backdrop-blur-sm sm:col-span-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/45">
                    Телефон
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-2 inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[27px] font-semibold leading-none text-paper transition-colors hover:text-accent sm:text-[30px]"
                  >
                    <Phone className="h-6 w-6 shrink-0 text-accent" />
                    {site.phone}
                  </a>
                  <p className="mt-2.5 text-sm text-paper/55">
                    Перезвоним в течение 10 минут в рабочее время
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCallback}
                  className="btn btn-outline-light btn-sm shrink-0"
                >
                  Перезвоните мне
                </button>
              </div>
            </div>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[22px] border border-line-dark bg-ink-2/70 p-5 transition-colors hover:border-accent/60"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper/5 text-accent">
                <WhatsApp className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">WhatsApp</span>
                <span className="mt-0.5 block text-xs text-paper/50">
                  Ответим за 15 минут
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-paper/35 transition-colors group-hover:text-accent" />
            </a>

            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[22px] border border-line-dark bg-ink-2/70 p-5 transition-colors hover:border-accent/60"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper/5 text-accent">
                <Telegram className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">Telegram</span>
                <span className="mt-0.5 block text-xs text-paper/50">
                  Напишите, если так удобнее
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-paper/35 transition-colors group-hover:text-accent" />
            </a>

            <div className="rounded-[22px] border border-line-dark bg-ink-2/70 p-5 sm:col-span-2">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper/5 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/45">
                    Адрес
                  </p>
                  <p className="mt-1.5 text-base font-bold">{site.address}</p>
                  <p className="mt-1 text-sm text-paper/55">{site.metro}</p>
                  <p className="mt-0.5 text-sm text-paper/55">{site.parking}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-dark pt-4 text-sm">
                <span className="flex items-center gap-2 text-paper/50">
                  <Clock className="h-4 w-4 text-accent" />
                  Часы работы
                </span>
                {site.hours.map((item) => (
                  <span key={item.days} className="text-paper/50">
                    {item.days}:{" "}
                    <span className="font-semibold text-paper">
                      {item.time}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <MapCard />
        </div>

        <div data-reveal className="lg:pt-1">
          <div className="rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] sm:p-8">
            <p className="eyebrow text-accent-deep">Заявка</p>
            <h3 className="h-display mt-4 text-[32px] leading-none sm:text-[38px]">
              Записаться в сервис
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/55">
              Заполните форму — мастер перезвонит и подтвердит время. Или
              позвоните:{" "}
              <a
                href={site.phoneHref}
                className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4"
              >
                {site.phone}
              </a>
              .
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
