import { motion, useReducedMotion } from "framer-motion"
import { BadgeCheck, Handshake, Timer } from "lucide-react"
import AnimatedCounter from "@/components/AnimatedCounter"
import Reveal from "@/components/Reveal"
import SectionHeader from "@/components/SectionHeader"
import { HERO_STATS } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

const POINTS = [
  {
    icon: Handshake,
    title: "Фиксируем цену в договоре",
    text: "Смета не меняется после подписания. Любые допработы — только с вашего письменного согласия.",
  },
  {
    icon: Timer,
    title: "Штраф за срыв сроков",
    text: "График с датами — приложение к договору. Задержка = неустойка, это работает.",
  },
  {
    icon: BadgeCheck,
    title: "Гарантия 3 года",
    text: "Покрывает скрытые работы: стяжка, гидроизоляция, электрика, плитка, штукатурка.",
  },
]

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="scroll-mt-16 py-20 md:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&h=900&fit=crop"
              alt="Бригада на объекте"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-3xl object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&h=900&fit=crop"
              alt="Прораб проверяет качество работ"
              loading="lazy"
              className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-3xl border border-border bg-white px-7 py-4 shadow-[0_24px_64px_rgba(32,27,22,0.15)]">
            <span className="font-heading text-3xl font-extrabold text-flame">9 лет</span>
            <span className="text-sm leading-tight text-muted-foreground">
              на рынке ремонта
              <br />
              в Новосибирске
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeader
            align="left"
            eyebrow="О компании"
            title="Ремонт без сюрпризов по деньгам и срокам"
          />

          <Reveal>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              «СтройРемонт» — строительно-ремонтная компания из Новосибирска. За 9 лет сдали больше
              512 объектов: от студий до частных домов. Работаем только с материалами
              проверенных поставщиков, каждый этап принимает инженер по качеству.
            </p>
          </Reveal>

          <motion.div
            className="grid grid-cols-3 gap-4 border-y border-border py-6"
            variants={staggerContainer}
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
          >
            {HERO_STATS.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="flex flex-col gap-1">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-heading text-3xl font-extrabold text-coal md:text-4xl"
                />
                <span className="text-xs text-muted-foreground md:text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col gap-5"
            variants={staggerContainer}
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
          >
            {POINTS.map((point) => (
              <motion.div key={point.title} variants={fadeUp} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-flame-soft text-flame">
                  <point.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}