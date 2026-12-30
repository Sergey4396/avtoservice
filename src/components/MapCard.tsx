import { ArrowUpRight, MapPin } from "@/components/icons";
import { site } from "@/lib/site";

const horizontalRoads = [-20, 40, 96, 152, 208, 264, 320, 378];
const verticalRoads = [-80, -10, 58, 126, 194, 262, 330, 398, 466, 534, 602, 670, 738, 806, 874];

export function MapCard() {
  return (
    <a
      href={site.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Открыть адрес автосервиса «Момент» на Яндекс Картах"
      className="group relative mt-3 block h-[260px] overflow-hidden rounded-[24px] border border-line-dark bg-ink-2 sm:h-[280px]"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <rect width="800" height="360" fill="#14171b" />

        <g transform="rotate(-16 400 180)">
          {/* Зелёная зона и вода */}
          <rect x="610" y="-30" width="150" height="105" rx="18" fill="#16231c" />
          <path
            d="M-60 40 C 110 10, 250 95, 420 55 S 700 5, 880 60 L 880 -60 L -60 -60 Z"
            fill="#141a20"
          />

          {/* Улицы */}
          {horizontalRoads.map((y, index) => (
            <line
              key={`h-${y}`}
              x1="-120"
              x2="920"
              y1={y}
              y2={y}
              stroke={index % 3 === 1 ? "#2f343d" : "#21252c"}
              strokeWidth={index % 3 === 1 ? 11 : 4}
            />
          ))}
          {verticalRoads.map((x, index) => (
            <line
              key={`v-${x}`}
              x1={x}
              x2={x}
              y1="-140"
              y2="500"
              stroke={index % 4 === 2 ? "#2f343d" : "#21252c"}
              strokeWidth={index % 4 === 2 ? 12 : 4}
            />
          ))}

          {/* Подписи улиц */}
          <text
            x="330"
            y="140"
            fill="#6b7280"
            fontSize="11"
            letterSpacing="2.4"
            fontFamily="Arial, sans-serif"
          >
            АВТОЗАВОДСКАЯ УЛ.
          </text>
          <text
            x="130"
            y="238"
            fill="#5b6470"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            УЛ. МАСТЕРКОВАЯ
          </text>
          <text
            x="640"
            y="12"
            fill="#4f6b58"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            СКВЕР
          </text>
        </g>

        {/* Маршрут к сервису */}
        <path
          d="M26 342 C 150 322, 214 268, 320 258 S 466 214, 552 156"
          fill="none"
          stroke="#ff6a1a"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="1 11"
        />
        <circle cx="26" cy="342" r="6" fill="#f5f4f0" opacity="0.75" />

        {/* Метка сервиса */}
        <circle cx="552" cy="156" r="34" fill="#ff6a1a" opacity="0.14" />
        <circle cx="552" cy="156" r="21" fill="#ff6a1a" opacity="0.24" />
        <circle cx="552" cy="156" r="13" fill="#ff6a1a" />
        <circle cx="552" cy="156" r="5" fill="#0c0d0f" />
      </svg>

      <span className="absolute left-4 top-4 rounded-full border border-line-dark bg-ink/70 px-3 py-1.5 text-[11px] font-semibold text-paper/80 backdrop-blur-md">
        м. «Автозаводская» · 5 минут
      </span>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink via-ink/80 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/50">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            Мы на карте
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-paper">
            ул. Автозаводская, 18, к. 2
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </a>
  );
}
