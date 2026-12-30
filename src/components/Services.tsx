"use client";

import type { CSSProperties } from "react";
import { useBooking } from "@/components/BookingProvider";
import {
  ArrowRight,
  Check,
  Clock,
  ServiceIconMap,
} from "@/components/icons";
import { services } from "@/lib/site";

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-ink/55">Услуги</p>
            <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Делаем всё, что нужно{" "}
              <span className="text-accent-deep">вашему авто</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60 lg:text-right">
            От планового ТО до капитального ремонта двигателя. Работаем с
            легковыми, кроссоверами и коммерческим транспортом.
          </p>
        </div>

        <div className="mt-11 grid gap-4 sm:mt-14 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 3) * 80}ms` } as CSSProperties
              }
              className="group relative flex flex-col rounded-[24px] border border-line-light bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_28px_60px_-32px_rgba(12,13,15,0.45)] sm:p-7"
            >
              <span className="absolute right-6 top-6 font-display text-sm font-medium tracking-[0.1em] text-ink/25">
                0{index + 1}
              </span>

              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-paper text-ink transition-colors duration-300 group-hover:bg-accent">
                <ServiceIconMap name={service.icon} className="h-7 w-7" />
              </span>

              <h3 className="h-display mt-6 text-[26px] leading-[1.02] sm:text-[28px]">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/65">
                {service.description}
              </p>

              {service.note && (
                <p className="mt-3 flex items-start gap-2 text-[13px] font-semibold leading-snug text-accent-deep">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  {service.note}
                </p>
              )}

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-line-light pt-5">
                <div>
                  <p className="font-display text-[28px] font-semibold leading-none">
                    {service.price}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/50">
                    <Clock className="h-3.5 w-3.5" />
                    {service.duration}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking(service.title)}
                className="mt-5 flex w-full items-center justify-between rounded-xl bg-paper px-4 py-3 text-sm font-bold text-ink transition-colors group-hover:bg-ink group-hover:text-paper"
              >
                Записаться
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </article>
          ))}
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-dashed border-ink/25 px-6 py-5 sm:flex-row sm:items-center"
          data-reveal
        >
          <p className="max-w-2xl text-[15px] leading-relaxed text-ink/65">
            <span className="font-bold text-ink">Не нашли свою поломку?</span>{" "}
            Опишите проблему — мастер подскажет решение и ориентировочную цену
            по телефону.
          </p>
          <button
            type="button"
            onClick={() => openBooking("Другое — нужна консультация")}
            className="btn btn-ink btn-sm shrink-0"
          >
            Получить консультацию
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
