import Image from "next/image";
import type { CSSProperties } from "react";
import { works } from "@/lib/site";

export function Works() {
  return (
    <section id="works" className="bg-paper-2 py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-ink/55">Наши работы</p>
            <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Сделано{" "}
              <span className="text-accent-deep">с вниманием к деталям</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60 lg:text-right">
            Несколько примеров ремонтов за последнее время. По каждому
            показываем, что делали и сколько заняло времени.
          </p>
        </div>

        <div className="mt-11 grid gap-5 sm:mt-14 md:grid-cols-3">
          {works.map((work, index) => (
            <article
              key={work.title}
              data-reveal
              style={
                { "--reveal-delay": `${index * 90}ms` } as CSSProperties
              }
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-ink">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-md">
                  {work.tag}
                </span>
                <span className="absolute bottom-4 right-4 font-display text-sm font-medium tracking-[0.12em] text-paper/80">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-5 font-display text-[12px] font-medium uppercase tracking-[0.18em] text-ink/45">
                {work.meta}
              </p>
              <h3 className="h-display mt-2 text-[25px] leading-[1.06]">
                {work.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                {work.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
