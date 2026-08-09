import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { PROJECTS } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

export default function Portfolio() {
  const reduce = useReducedMotion()

  return (
    <section id="portfolio" className="scroll-mt-16 bg-sand-deep/60 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Портфолио"
          title="Наши объекты"
          subtitle="Реальные работы наших бригад в Новосибирске. Каждый проект — с договором, сметой и гарантией 3 года."
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[290px]"
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {PROJECTS.map((project) => (
            <motion.figure
              key={project.title}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-3xl bg-coal ${
                project.large ? "lg:row-span-2" : ""
              }`}
            >
              <img
                src={project.img}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6">
                <span className="w-fit rounded-full bg-flame px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  {project.tag}
                </span>
                <span className="mt-3 flex items-end justify-between gap-3">
                  <span className="font-heading text-xl font-bold text-white">{project.title}</span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all duration-300 group-hover:bg-flame">
                    <ArrowUpRight className="size-5" />
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}