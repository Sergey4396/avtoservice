"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, Phone } from "@/components/icons";
import {
  calcBodies,
  calcClasses,
  calcWorks,
  site,
  type CalcBodyId,
  type CalcClassId,
  type CalcWorkId,
} from "@/lib/site";

function round100(value: number) {
  return Math.round(value / 100) * 100;
}

function formatPrice(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function StepTitle({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-xs font-medium tracking-[0.14em] text-accent">
        {number}
      </span>
      <h3 className="font-display text-[15px] font-medium uppercase tracking-[0.1em] text-paper/80">
        {children}
      </h3>
    </div>
  );
}

export function Calculator() {
  const { openBooking } = useBooking();
  const [carClass, setCarClass] = useState<CalcClassId>("mid");
  const [body, setBody] = useState<CalcBodyId>("sedan");
  const [selected, setSelected] = useState<Set<CalcWorkId>>(
    () => new Set<CalcWorkId>(["diagnostics", "to"]),
  );

  function toggleWork(id: CalcWorkId) {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const selectedWorks = calcWorks.filter((work) => selected.has(work.id));
  const hasOther = selectedWorks.some((work) => work.id !== "diagnostics");
  const lines = selectedWorks.map((work) => ({
    ...work,
    effective:
      work.id === "diagnostics" && hasOther ? 0 : work.price,
  }));
  const base = lines.reduce((sum, line) => sum + line.effective, 0);

  const activeClass =
    calcClasses.find((item) => item.id === carClass) ?? calcClasses[1];
  const activeBody =
    calcBodies.find((item) => item.id === body) ?? calcBodies[0];

  const min = base > 0 ? round100(base * activeClass.k * activeBody.k) : 0;
  const max = min > 0 ? round100(min * 1.32) : 0;
  const labels = lines.map((line) => line.label).join(", ");

  return (
    <section
      id="calculator"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28"
    >
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-accent/15 blur-[140px]"
        aria-hidden
      />

      <div className="wrap relative">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-paper/55">Калькулятор</p>
            <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Узнайте примерную стоимость{" "}
              <span className="text-accent">за минуту</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-paper/60 lg:text-right">
            Отметьте, что нужно сделать, — покажем ориентир по цене. Точную
            смету мастер назовёт после осмотра, до начала работ.
          </p>
        </div>

        <div
          className="mt-11 grid gap-6 rounded-[28px] border border-line-dark bg-ink-2/80 p-5 backdrop-blur-md sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:p-10"
          data-reveal
        >
          <div className="space-y-7">
            <div>
              <StepTitle number="01">Класс автомобиля</StepTitle>
              <div
                role="group"
                aria-label="Класс автомобиля"
                className="mt-3.5 grid gap-2.5 sm:grid-cols-3"
              >
                {calcClasses.map((item) => {
                  const active = item.id === carClass;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCarClass(item.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                        active
                          ? "border-accent bg-accent text-ink"
                          : "border-line-dark bg-paper/[0.04] text-paper hover:border-paper/35 hover:bg-paper/[0.07]"
                      }`}
                    >
                      <span className="block text-sm font-bold">
                        {item.label}
                      </span>
                      <span
                        className={`mt-1 block text-xs ${
                          active ? "text-ink/65" : "text-mist"
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <StepTitle number="02">Тип кузова</StepTitle>
              <div
                role="group"
                aria-label="Тип кузова"
                className="mt-3.5 grid gap-2.5 sm:grid-cols-3"
              >
                {calcBodies.map((item) => {
                  const active = item.id === body;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBody(item.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                        active
                          ? "border-accent bg-accent text-ink"
                          : "border-line-dark bg-paper/[0.04] text-paper hover:border-paper/35 hover:bg-paper/[0.07]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <StepTitle number="03">Что нужно сделать</StepTitle>
              <div
                role="group"
                aria-label="Работы"
                className="mt-3.5 grid gap-2.5 sm:grid-cols-2"
              >
                {calcWorks.map((work) => {
                  const active = selected.has(work.id);
                  const isFree =
                    active && work.id === "diagnostics" && hasOther;
                  return (
                    <button
                      key={work.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleWork(work.id)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? "border-accent/80 bg-accent/10"
                          : "border-line-dark bg-paper/[0.03] hover:border-paper/30"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border transition-colors ${
                          active
                            ? "border-accent bg-accent text-ink"
                            : "border-paper/25 text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex-1 text-sm font-semibold leading-snug text-paper">
                        {work.label}
                      </span>
                      <span
                        className={`shrink-0 text-xs ${
                          isFree
                            ? "font-semibold text-accent"
                            : active
                              ? "text-accent"
                              : "text-mist"
                        }`}
                      >
                        {isFree ? "0 ₽" : `от ${formatPrice(work.price)} ₽`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="flex h-full flex-col rounded-[22px] bg-paper p-6 text-ink sm:p-7">
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-ink/45">
              Предварительный расчёт
            </p>

            {base > 0 ? (
              <>
                <p className="mt-4 font-display text-[42px] font-semibold leading-none sm:text-[54px]">
                  от {formatPrice(min)} ₽
                </p>
                <p className="mt-2.5 text-sm text-ink/55">
                  Обычно выходит {formatPrice(min)}–{formatPrice(max)} ₽
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-line-light pt-5 text-sm">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-4"
                    >
                      <span className="text-ink/65">{line.label}</span>
                      <span
                        className={`shrink-0 font-semibold ${
                          line.effective === 0 ? "text-accent-deep" : ""
                        }`}
                      >
                        {line.effective === 0
                          ? "бесплатно"
                          : `от ${formatPrice(line.price)} ₽`}
                      </span>
                    </li>
                  ))}
                </ul>

                {hasOther && selected.has("diagnostics") && (
                  <p className="mt-3 text-xs font-semibold leading-relaxed text-accent-deep">
                    Диагностика бесплатна, потому что вы записываетесь на
                    ремонт.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="mt-4 font-display text-[42px] font-semibold leading-none text-ink/25 sm:text-[54px]">
                  — ₽
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/55">
                  Отметьте работы слева — стоимость появится сразу.
                </p>
              </>
            )}

            <div className="mt-6 rounded-2xl bg-white px-4 py-3.5 text-xs leading-relaxed text-ink/55">
              Сумма ориентировочная: учитывает класс автомобиля и тип кузова.
              Базовые цены в списке — за работу, запчасти и расходники
              согласуем отдельно.
            </div>

            <div className="mt-auto pt-6">
              <button
                type="button"
                disabled={base === 0}
                onClick={() => openBooking(labels)}
                className="btn btn-ink w-full disabled:cursor-not-allowed disabled:opacity-40"
              >
                Записаться с этим расчётом
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
              <a
                href={site.phoneHref}
                className="mt-3.5 flex items-center justify-center gap-2 text-sm font-semibold text-ink/65 transition-colors hover:text-ink"
              >
                <Phone className="h-4 w-4 text-accent-deep" />
                Или позвоните: {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
