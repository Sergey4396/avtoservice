"use client";

import Image from "next/image";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, Clock } from "@/components/icons";
import { stats } from "@/lib/site";

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.webp"
          alt="Мастер автосервиса «Момент» проводит диагностику автомобиля в ремонтной зоне"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,13,15,0.74)_0%,rgba(12,13,15,0.48)_36%,rgba(12,13,15,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(12,13,15,0.97)_0%,rgba(12,13,15,0.86)_30%,rgba(12,13,15,0.42)_58%,rgba(12,13,15,0.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col pb-20 pt-24 sm:pt-28 md:pb-8 md:pt-32">
        <div className="flex max-w-[780px] flex-1 flex-col justify-center py-6">
          <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line-dark bg-ink/45 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/85 backdrop-blur-md sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            Автосервис полного цикла · Москва
          </p>

          <h1 className="h-display mt-5 text-[clamp(2.9rem,7.6vw,5.6rem)] sm:mt-6">
            Ремонт авто
            <br />
            <span className="text-accent">без сюрпризов</span>
            <br />в чеке
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-paper/75 sm:text-lg">
            Диагностика, ТО и ремонт любой сложности. Фиксируем смету до начала
            работ и даём гарантию до 2 лет — без навязанных услуг и
            неожиданных сумм.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#calculator" className="btn btn-accent">
              Рассчитать стоимость
              <ArrowRight className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={() => openBooking("Диагностика")}
              className="btn btn-outline-light"
            >
              Записаться на диагностику
            </button>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-paper/75 sm:text-sm">
            {[
              "Диагностика бесплатно при ремонте",
              "Гарантия до 2 лет",
              "Перезвоним за 10 минут",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-dark bg-line-dark md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink/70 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[34px] font-semibold leading-none text-paper sm:text-[42px]">
                  {stat.value}
                </span>
                <span className="font-display text-base font-medium text-accent sm:text-lg">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-snug text-mist sm:text-[13px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-[156px] right-8 hidden items-center gap-3 rounded-2xl border border-line-dark bg-ink/65 px-4 py-3.5 backdrop-blur-md xl:flex">
          <span
            className="pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-[#46dc78]"
            aria-hidden
          />
          <div>
            <p className="text-sm font-bold text-paper">
              Есть свободные окна
            </p>
            <p className="mt-0.5 text-xs text-mist">на сегодня и завтра</p>
          </div>
          <Clock className="ml-2 h-5 w-5 text-accent" />
        </div>
      </div>
    </section>
  );
}
