import Image from "next/image";
import type { CSSProperties } from "react";
import { team } from "@/lib/site";

export function Team() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-ink/55">Команда</p>
            <h2 className="h-display mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">
              Мастера, которым{" "}
              <span className="text-accent-deep">можно доверить авто</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60 lg:text-right">
            Все мастера — штатные сотрудники сервиса. Каждый отвечает за свой
            участок и остаётся на связи с клиентом.
          </p>
        </div>

        <div className="mt-11 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <article
              key={member.name}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties
              }
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-paper">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-md">
                  {member.experience}
                </span>
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 font-display text-[26px] font-semibold uppercase leading-none text-paper">
                  {member.name}
                </p>
              </div>
              <p className="mt-4 text-sm font-semibold leading-snug text-ink">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
