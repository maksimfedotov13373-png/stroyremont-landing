import { motion, useReducedMotion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { REVIEWS } from "@/lib/data"
import { fadeUp, staggerContainer } from "@/lib/motion"

export default function Testimonials() {
  const reduce = useReducedMotion()

  return (
    <section id="reviews" className="scroll-mt-16 bg-sand-deep/60 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Отзывы"
          title="Что говорят клиенты"
          subtitle="97% клиентов рекомендуют нас друзьям и близким — вот почему."
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {REVIEWS.map((review) => (
            <motion.figure
              key={review.name}
              variants={fadeUp}
              className="relative flex flex-col gap-5 rounded-3xl border border-border bg-white p-7"
            >
              <Quote className="absolute right-6 top-6 size-8 text-flame-soft" aria-hidden="true" />
              <div className="flex gap-1" aria-label="Оценка 5 из 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-flame text-flame" />
                ))}
              </div>
              <blockquote className="text-[15px] leading-relaxed text-foreground/85">{review.text}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-coal font-heading text-lg font-bold text-flame">
                  {review.initial}
                </span>
                <span>
                  <span className="block text-sm font-bold text-foreground">{review.name}</span>
                  <span className="block text-xs text-muted-foreground">{review.source}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}