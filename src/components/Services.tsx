import { motion, useReducedMotion } from "framer-motion"
import { Building2, DraftingCompass, Hammer, Home, PaintRoller, Wrench } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { SERVICES, TG_URL, type Service } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

const ICONS: Record<Service["icon"], typeof Hammer> = {
  apartment: Home,
  design: DraftingCompass,
  finish: PaintRoller,
  engineering: Wrench,
  commercial: Building2,
  guarantee: Hammer,
}

export default function Services() {
  const reduce = useReducedMotion()

  return (
    <section id="services" className="relative scroll-mt-16 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Услуги"
          title="Что мы делаем"
          subtitle="Полный цикл работ — от замера и сметы до сдачи объекта с гарантией. Один договор, одна ответственность."
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon]
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_64px_rgba(32,27,22,0.12)]"
              >
                <div className="absolute -right-10 -top-10 size-28 rounded-full bg-flame-soft opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                <div className="relative flex size-13 items-center justify-center rounded-2xl bg-coal text-flame transition-colors duration-300 group-hover:bg-flame group-hover:text-white">
                  <Icon className="size-6" />
                </div>
                <div className="relative">
                  <h3 className="font-heading text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                </div>
                <div className="relative mt-auto flex items-center justify-between">
                  <span className="font-heading text-lg font-extrabold text-flame">{service.price}</span>
                  <a
                    href={TG_URL}
                    className="text-sm font-semibold text-foreground underline-offset-4 transition-colors group-hover:text-flame hover:underline"
                  >
                    Обсудить
                  </a>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}