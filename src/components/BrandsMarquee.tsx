import { brands } from "@/lib/site";

export function BrandsMarquee() {
  return (
    <section
      aria-label="Марки автомобилей, с которыми работает сервис"
      className="border-t border-line-dark bg-ink py-7 text-paper"
    >
      <div className="wrap mb-5 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/40 sm:text-[11px]">
        <span>Обслуживаем популярные марки</span>
        <span className="hidden sm:inline">и ещё 40+ брендов</span>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="marquee-list"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {brands.map((brand) => (
                <li
                  key={brand}
                  className="flex items-center whitespace-nowrap font-display text-[18px] font-medium uppercase tracking-[0.14em] text-paper/45 sm:text-[20px]"
                >
                  <span>{brand}</span>
                  <span
                    aria-hidden
                    className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-accent sm:mx-7"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
