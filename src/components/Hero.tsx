import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"
import { useRef } from "react"
import { HERO_STATS, PHONE_DISPLAY, PHONE_HREF, TG_URL } from "@/lib/data"

const MARQUEE_ITEMS = [
  "Ремонт под ключ",
  "Дизайн-проект",
  "Капитальный ремонт",
  "Смета за 1 день",
  "Гарантия 3 года",
  "Договор и смета",
  "Честные цены",
  "500+ объектов",
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const yFg = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"])

  return (
    <section id="hero" ref={ref} className="relative overflow-hidden bg-coal text-white">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ y: reduce ? 0 : yBg, backgroundImage: "url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&h=1280&fit=crop)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-coal/80 via-coal/70 to-coal" aria-hidden="true" />
      <div className="grid-grain absolute inset-0 opacity-70" aria-hidden="true" />

      <motion.div style={{ y: reduce ? 0 : yFg }} className="relative">
        <div className="container-x flex min-h-[92vh] flex-col justify-center pb-16 pt-32 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
          >
            <ShieldCheck className="size-4 text-flame" />
            Строительно-ремонтная компания · Новосибирск
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl font-heading text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl"
          >
            Ремонт квартир{" "}
            <span className="relative inline-block text-flame">
              под ключ
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 220 8" fill="none" aria-hidden="true">
                <motion.path
                  d="M3 5 Q 110 -2 217 5"
                  stroke="#FF6B35"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            в Новосибирске
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            Смета за 1 день, договор без скрытых доплат и фотоотчёты каждый день.
            Сдаём объекты точно в срок — это прописано в договоре.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={TG_URL}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-flame px-8 py-4 text-base font-bold text-white shadow-[0_16px_48px_rgba(255,107,53,0.45)] transition-all hover:-translate-y-0.5 hover:bg-flame-dark"
            >
              Рассчитать стоимость
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              {PHONE_DISPLAY}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-12 grid max-w-2xl grid-cols-3 gap-4"
          >
            {HERO_STATS.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:p-5">
                <div className="font-heading text-3xl font-extrabold text-flame md:text-4xl">
                  {s.value.toLocaleString("ru-RU")}
                  {s.suffix}
                </div>
                <div className="mt-1 text-xs text-white/60 md:text-sm">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-10 flex items-center gap-2 text-sm text-white/60"
          >
            <CheckCircle2 className="size-4 text-flame" />
            Отвечаем в течение 15 минут в рабочее время 08:00–20:00
          </motion.div>
        </div>
      </motion.div>

      <div className="relative border-t border-white/10 bg-coal-soft py-4">
        <div className="flex overflow-hidden whitespace-nowrap" aria-hidden="true">
          {[0, 1].map((dup) => (
            <motion.div
              key={dup}
              className="flex shrink-0 items-center"
              animate={reduce ? {} : { x: ["0%", "-100%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={i} className="flex items-center gap-6 px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white/40">
                  {item}
                  <span className="size-1.5 rounded-full bg-flame/60" />
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}