"use client";

import Image from "next/image";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check } from "@/components/icons";
import { advantages } from "@/lib/site";

export function About() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
        <div className="relative pb-7" data-reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image
              src="/images/about.webp"
              alt="Ремонтная зона автосервиса «Момент»: подъёмники, оборудование и мастера за работой"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-0 left-4 right-4 flex items-center gap-4 rounded-2xl bg-ink px-5 py-4 text-paper shadow-[0_24px_50px_-20px_rgba(12,13,15,0.6)] sm:left-6 sm:right-auto sm:max-w-[320px]">
            <p className="font-display text-[48px] font-semibold leading-none text-accent">
              6
            </p>
            <div className="border-l border-line-dark pl-4">
              <p className="text-sm font-bold leading-snug">
                подъёмников и 2 поста диагностики
              </p>
              <p className="mt-1 text-xs text-mist">
                работаем без очередей
              </p>
            </div>
          </div>
        </div>

        <div data-reveal>
          <p className="eyebrow text-ink/55">Почему «Момент»</p>
          <h2 className="h-display mt-5 text-[clamp(2.3rem,4.4vw,3.8rem)]">
            Сервис, в который{" "}
            <span className="text-accent-deep">возвращаются</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink/65 sm:text-base">
            Мы работаем на Автозаводской с 2014 года. За это время
            отремонтировали больше 18 000 автомобилей и научились главному:
            говорить с клиентом на понятном языке и не брать лишнего.
          </p>

          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {advantages.map((item) => (
              <div key={item.title}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 text-accent-deep">
                  <Check className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-3.5 text-[17px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={() => openBooking("Диагностика")}
              className="btn btn-ink"
            >
              Записаться на диагностику
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
            <a
              href="#prices"
              className="text-sm font-bold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              Посмотреть цены
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
