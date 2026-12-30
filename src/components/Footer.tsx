import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  Mail,
  MapPin,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink pb-28 pt-14 text-paper md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/55">
              Ремонт и обслуживание автомобилей на Автозаводской с 2014 года.
              Работаем честно и говорим на понятном языке.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-line-dark text-paper/70 transition-colors hover:border-accent hover:text-accent"
              >
                <WhatsApp className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="grid h-10 w-10 place-items-center rounded-full border border-line-dark text-paper/70 transition-colors hover:border-accent hover:text-accent"
              >
                <Telegram className="h-[18px] w-[18px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Написать на почту ${site.email}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-line-dark text-paper/70 transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-paper/40">
              Разделы
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-paper/65 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-paper/40">
              Услуги
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-paper/65 transition-colors hover:text-paper"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-paper/40">
              Контакты
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/65">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 font-bold text-paper transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-paper"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.address}</span>
              </li>
              <li className="text-paper/50">{site.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line-dark pt-6 text-xs leading-relaxed text-paper/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Автосервис «Момент». ИП Морозов А. В.</p>
          <p className="max-w-md md:text-center">
            Информация на сайте не является публичной офертой. Цены указаны за
            работу без стоимости запчастей.
          </p>
          <Link
            href="/privacy/"
            className="shrink-0 text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
