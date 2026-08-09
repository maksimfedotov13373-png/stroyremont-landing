import { motion, useReducedMotion } from "framer-motion"
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, TG_URL } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

const CONTACTS = [
  { icon: Phone, label: "Телефон", value: PHONE_DISPLAY, href: PHONE_HREF },
  { icon: Send, label: "Telegram", value: "@stroyremont_nsk", href: TG_URL },
  { icon: Mail, label: "Почта", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MapPin, label: "Офис", value: "г. Новосибирск, ул. Некрасова, 50, оф. 607" },
  { icon: Clock, label: "Режим работы", value: "Ежедневно 08:00–20:00" },
]

export default function Contact() {
  const reduce = useReducedMotion()

  return (
    <section id="contacts" className="scroll-mt-16 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Контакты"
          title="Начните с бесплатной сметы"
          subtitle="Оставьте заявку — ответим в течение 15 минут в рабочее время. Замер и смета бесплатны."
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]"
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.form
            variants={fadeUp}
            className="flex flex-col gap-4 rounded-[2rem] border border-border bg-white p-7 shadow-[0_32px_96px_rgba(32,27,22,0.08)] md:p-9"
            onSubmit={(e) => {
              e.preventDefault()
              window.location.href = TG_URL
            }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-foreground">
                Ваше имя
                <input
                  required
                  name="name"
                  placeholder="Иван Петров"
                  className="rounded-xl border border-border bg-sand px-4 py-3.5 text-sm font-normal outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-flame"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-foreground">
                Телефон
                <input
                  required
                  type="tel"
                  name="phone"
                  placeholder="+7 (___) ___-__-__"
                  className="rounded-xl border border-border bg-sand px-4 py-3.5 text-sm font-normal outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-flame"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-foreground">
              Сообщение
              <textarea
                name="message"
                rows={4}
                placeholder="Площадь, тип ремонта, желаемые сроки…"
                className="resize-none rounded-xl border border-border bg-sand px-4 py-3.5 text-sm font-normal outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-flame"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-flame px-8 py-4 text-base font-bold text-white shadow-[0_12px_36px_rgba(255,107,53,0.4)] transition-all hover:-translate-y-0.5 hover:bg-flame-dark"
            >
              Отправить заявку
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </p>
          </motion.form>

          <motion.aside variants={fadeUp} className="flex flex-col gap-3">
            {CONTACTS.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-4 rounded-3xl border border-border bg-white p-5"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-flame-soft text-flame">
                  <c.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c.label}</div>
                  {c.href ? (
                    <a href={c.href} className="block truncate text-[15px] font-bold text-foreground transition-colors hover:text-flame">
                      {c.value}
                    </a>
                  ) : (
                    <div className="truncate text-[15px] font-bold text-foreground">{c.value}</div>
                  )}
                </div>
              </div>
            ))}
            <div className="relative flex-1 overflow-hidden rounded-3xl bg-coal">
              <img
                src="https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?w=900&h=500&fit=crop"
                alt="Объект после ремонта"
                loading="lazy"
                className="absolute inset-0 size-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal to-transparent" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-end gap-1 p-7">
                <span className="text-xs font-bold uppercase tracking-widest text-flame">Бесплатно</span>
                <span className="font-heading text-2xl font-extrabold text-white">
                  Замер и смета за 1 день
                </span>
                <span className="text-sm text-white/65">Без предоплат и скрытых условий</span>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  )
}