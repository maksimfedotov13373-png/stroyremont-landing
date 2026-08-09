import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useMemo, useState, type CSSProperties } from "react"
import SectionHeader from "@/components/SectionHeader"
import { CALC_LEVELS, CALC_RATES, TG_URL } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

const RANGE_MARKS = [18, 30, 45, 60, 80, 100, 130]

export default function Calculator() {
  const [area, setArea] = useState(52)
  const [level, setLevel] = useState<keyof typeof CALC_RATES>("standard")

  const price = useMemo(() => Math.round(area * CALC_RATES[level]), [area, level])

  return (
    <section id="calc" className="scroll-mt-16 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Калькулятор"
          title="Прикиньте бюджет ремонта"
          subtitle="Ориентировочный расчёт. Точную смету дадим после замера — бесплатно и за 1 день."
        />

        <motion.div
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 rounded-[2rem] border border-border bg-white p-7 shadow-[0_32px_96px_rgba(32,27,22,0.08)] md:grid-cols-2 md:p-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <label htmlFor="area" className="flex items-center justify-between text-sm font-semibold text-foreground">
                <span>Площадь квартиры</span>
                <span className="font-heading text-xl font-extrabold text-flame">{area} м²</span>
              </label>
              <input
                id="area"
                name="area"
                type="range"
                min={18}
                max={120}
                step={1}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                style={{ "--fill": `${((area - 18) / (120 - 18)) * 100}%` } as CSSProperties}
                className="calc-range"
                aria-describedby="area-hint"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground" id="area-hint">
                {RANGE_MARKS.map((m) => (
                  <button key={m} type="button" className="transition-colors hover:text-flame" onClick={() => setArea(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 text-sm font-semibold text-foreground">Вид ремонта</legend>
              {CALC_LEVELS.map((l) => (
                <label
                  key={l.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 transition-all ${
                    level === l.id
                      ? "border-flame bg-flame-soft/70 shadow-[0_8px_24px_rgba(255,107,53,0.15)]"
                      : "border-border bg-white hover:border-coal-soft/40"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="level"
                      className="accent-flame"
                      checked={level === l.id}
                      onChange={() => setLevel(l.id)}
                    />
                    <span>
                      <span className="block text-sm font-bold text-foreground">{l.label}</span>
                      <span className="block text-xs text-muted-foreground">{l.hint}</span>
                    </span>
                  </span>
                  <span className="font-heading text-sm font-extrabold text-flame">
                    {CALC_RATES[l.id].toLocaleString("ru-RU")} ₽/м²
                  </span>
                </label>
              ))}
            </fieldset>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 rounded-3xl bg-coal p-8 text-white"
          >
            <div>
              <p className="text-sm text-white/60">Ориентировочная стоимость</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-heading text-5xl font-extrabold tracking-tight text-flame">
                  {price.toLocaleString("ru-RU")}
                </span>
                <span className="text-lg font-semibold text-white/70">₽</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Материалы и черновые работы считаем отдельно. Точную смету пришлём после замера — бесплатно.
              </p>
            </div>
            <ul className="flex flex-col gap-2.5 text-sm text-white/75">
              {["Замер и смета — бесплатно", "Фиксируем цену в договоре", "Сроки со штрафами за срыв"].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-flame/20 text-flame">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={TG_URL}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-flame px-7 py-4 text-base font-bold text-white shadow-[0_12px_36px_rgba(255,107,53,0.4)] transition-all hover:-translate-y-0.5 hover:bg-flame-dark"
            >
              Получить точную смету
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}