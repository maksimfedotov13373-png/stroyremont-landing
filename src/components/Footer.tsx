import { HardHat } from "lucide-react"
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, TG_URL } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-coal py-12 text-white">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <a href="#hero" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-flame text-white">
              <HardHat className="size-5" />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-tight">
              Строй<span className="text-flame">Ремонт</span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            Реставрация, капитальный и косметический ремонт квартир и домов в Новосибирске
            с гарантией 3 года.
          </p>
        </div>

        <nav aria-label="Разделы в подвале">
          <div className="mb-4 text-xs font-bold uppercase tracking-widest text-white/40">Разделы</div>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-white/65 transition-colors hover:text-flame">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="mb-4 text-xs font-bold uppercase tracking-widest text-white/40">Контакты</div>
          <a href={PHONE_HREF} className="font-heading text-xl font-extrabold transition-colors hover:text-flame">
            {PHONE_DISPLAY}
          </a>
          <a href={TG_URL} className="mt-1 block text-sm text-white/65 transition-colors hover:text-flame">
            Telegram: @stroyremont_nsk
          </a>
        </div>
      </div>

      <div className="container-x mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
        <span>© {new Date().getFullYear()} СтройРемонт, ООО «СтройРемонт». Все права защищены.</span>
        <a href="#hero" className="transition-colors hover:text-white/70">
          Политика конфиденциальности
        </a>
      </div>
    </footer>
  )
}