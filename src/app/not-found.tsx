import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-5 text-center text-paper">
      <p className="font-display text-[22vw] leading-none text-accent sm:text-[180px]">
        404
      </p>
      <h1 className="h-display mt-4 text-3xl sm:text-5xl">Такой страницы нет</h1>
      <p className="mt-4 max-w-md text-base text-mist">
        Возможно, ссылка устарела или в адресе опечатка. Вернитесь на главную —
        там услуги, цены и запись в сервис.
      </p>
      <Link href="/" className="btn btn-accent mt-8">
        На главную
      </Link>
      <a
        href={site.phoneHref}
        className="mt-5 text-sm text-mist underline-offset-4 hover:text-paper hover:underline"
      >
        Или позвоните: {site.phone}
      </a>
    </main>
  );
}
