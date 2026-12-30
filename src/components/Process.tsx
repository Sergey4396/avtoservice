"use client";

import type { CSSProperties } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight } from "@/components/icons";
import { steps } from "@/lib/site";

export function Process() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow text-ink/55">Как мы работаем</p>
          <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
            Прозрачный процесс{" "}
            <span className="text-accent-deep">от заявки до выдачи</span>
          </h2>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={
                { "--reveal-delay": `${index * 80}ms` } as CSSProperties
              }
              className="relative border-t-2 border-ink pt-6"
            >
              <span
                aria-hidden
                className="absolute -top-[2px] left-0 h-[2px] w-12 bg-accent"
              />
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[56px] font-semibold leading-none text-ink/15">
                  0{index + 1}
                </span>
                <span className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-ink/40">
                  шаг {index + 1}
                </span>
              </div>
              <h3 className="h-display mt-4 text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-ink px-6 py-6 text-paper sm:flex-row sm:items-center sm:px-8"
          data-reveal
        >
          <div>
            <p className="font-display text-[22px] font-semibold uppercase leading-tight sm:text-2xl">
              Не уверены, что именно сломалось?
            </p>
            <p className="mt-1.5 text-sm text-paper/60">
              Приезжайте на диагностику — найдём причину и назовём точную
              стоимость до начала ремонта.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking("Диагностика")}
            className="btn btn-accent shrink-0"
          >
            Записаться на диагностику
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
