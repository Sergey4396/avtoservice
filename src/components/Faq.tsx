"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ChevronDown, Phone } from "@/components/icons";
import { faq, site } from "@/lib/site";

export function Faq() {
  const { openCallback } = useBooking();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
          <p className="eyebrow text-ink/55">Вопросы и ответы</p>
          <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,3.8rem)]">
            Частые <span className="text-accent-deep">вопросы</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/60">
            Собрали то, что чаще всего спрашивают перед первым визитом. Если
            не нашли ответ — просто позвоните или напишите.
          </p>

          <div className="mt-8 rounded-[24px] bg-paper p-6">
            <p className="font-display text-[22px] font-semibold uppercase leading-tight">
              Не нашли ответ?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              Мастер ответит на вопросы по вашему автомобилю и запишет на
              удобное время.
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-flex items-center gap-2.5 font-display text-[26px] font-semibold leading-none text-ink transition-colors hover:text-accent-deep"
            >
              <Phone className="h-5 w-5 text-accent-deep" />
              {site.phone}
            </a>
            <div className="mt-5">
              <button
                type="button"
                onClick={openCallback}
                className="btn btn-ink btn-sm"
              >
                Заказать звонок
              </button>
            </div>
          </div>
        </div>

        <div data-reveal>
          <div className="border-t border-line-light">
            {faq.map((item, index) => {
              const open = openIndex === index;
              return (
                <div key={item.q} className="border-b border-line-light">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-bold leading-snug text-ink transition-colors hover:text-accent-deep sm:text-[18px]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          open
                            ? "rotate-180 border-accent bg-accent text-ink"
                            : "border-line-light text-ink/55"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className="faq-panel"
                    data-open={open}
                  >
                    <div>
                      <p className="max-w-2xl pb-6 pr-6 text-[15px] leading-relaxed text-ink/65 sm:pr-12">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
