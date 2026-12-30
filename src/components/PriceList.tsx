"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check } from "@/components/icons";
import { priceGroups } from "@/lib/site";

export function PriceList() {
  const { openBooking } = useBooking();
  const [activeId, setActiveId] = useState(priceGroups[0].id);
  const active =
    priceGroups.find((group) => group.id === activeId) ?? priceGroups[0];

  return (
    <section id="prices" className="bg-paper py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-ink/55">Прайс-лист</p>
            <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Честные цены{" "}
              <span className="text-accent-deep">без звёздочек</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60 lg:text-right">
            Цены указаны за работу. Стоимость запчастей и расходников
            согласовываем до начала ремонта и фиксируем в заказ-наряде.
          </p>
        </div>

        <div data-reveal>
          <div
            role="tablist"
            aria-label="Категории услуг"
            className="no-bar mt-10 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
          >
            {priceGroups.map((group) => {
              const selected = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`price-tab-${group.id}`}
                  aria-selected={selected}
                  aria-controls={`price-panel-${group.id}`}
                  onClick={() => setActiveId(group.id)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-ink bg-ink text-paper"
                      : "border-line-light text-ink/65 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div
            id={`price-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`price-tab-${active.id}`}
            className="panel-in mt-5 overflow-hidden rounded-[24px] border border-line-light bg-white"
          >
            {active.items.map((item, index) => (
              <div
                key={item.name}
                className={`flex items-center justify-between gap-5 px-5 py-4.5 transition-colors hover:bg-paper/70 sm:px-8 sm:py-5 ${
                  index > 0 ? "border-t border-line-light" : ""
                }`}
              >
                <div>
                  <p className="text-[15px] font-bold leading-snug text-ink sm:text-base">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-ink/50">
                    {item.note}
                  </p>
                </div>
                <p className="shrink-0 font-display text-xl font-semibold leading-none sm:text-2xl">
                  {item.price}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-7 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-line-light bg-white px-6 py-5 sm:flex-row sm:items-center"
          data-reveal
        >
          <p className="flex max-w-2xl items-start gap-3 text-sm leading-relaxed text-ink/65">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-deep" />
            <span>
              <span className="font-bold text-ink">
                Нужна точная смета под ваш автомобиль?
              </span>{" "}
              Запишитесь на диагностику — мастер назовёт стоимость до начала
              работ.
            </span>
          </p>
          <button
            type="button"
            onClick={() => openBooking("Диагностика")}
            className="btn btn-ink btn-sm shrink-0"
          >
            Записаться на диагностику
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
