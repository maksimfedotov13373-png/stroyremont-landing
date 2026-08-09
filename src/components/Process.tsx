import { motion, useReducedMotion } from "framer-motion"
import { ClipboardCheck, FileText, PenTool, Ruler, Trophy } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { STEPS, TG_URL } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

const STEP_ICONS = [PenTool, Ruler, FileText, ClipboardCheck, Trophy]

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="process" className="relative scroll-mt-16 overflow-hidden bg-coal py-20 text-white md:py-28">
      <div className="grid-grain absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative container-x">
        <SectionHeader
          dark
          eyebrow="Как мы работаем"
          title="5 шагов до сданного ремонта"
          subtitle="Прозрачный процесс: вы всегда знаете, что происходит на объекте и сколько это стоит."
        />

        <motion.ol
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5"
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className="group relative flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors duration-300 hover:border-flame/60 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-flame/15 text-flame transition-colors duration-300 group-hover:bg-flame group-hover:text-white">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-heading text-4xl font-extrabold text-white/15 transition-colors duration-300 group-hover:text-flame/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>

        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-flame/30 bg-flame/10 p-7 text-center md:flex-row md:text-left"
        >
          <div>
            <div className="font-heading text-xl font-extrabold">Сомневаетесь в сроке или смете?</div>
            <p className="mt-1 text-sm text-white/65">
              Пришлём ориентировочную смету и план работ за 1 день — бесплатно.
            </p>
          </div>
          <a
            href={TG_URL}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-flame px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_rgba(255,107,53,0.4)] transition-all hover:-translate-y-0.5 hover:bg-flame-dark"
          >
            Получить смету
          </a>
        </motion.div>
      </div>
    </section>
  )
}