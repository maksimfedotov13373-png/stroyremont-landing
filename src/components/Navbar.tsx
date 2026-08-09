import { AnimatePresence, motion } from "framer-motion"
import { HardHat, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, TG_URL } from "@/lib/data"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-coal/92 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="container-x flex h-18 items-center justify-between gap-4 py-4" aria-label="Основная навигация">
        <a href="#hero" className="flex items-center gap-2.5 text-white">
          <span className="flex size-10 items-center justify-center rounded-xl bg-flame text-white shadow-[0_8px_24px_rgba(255,107,53,0.4)]">
            <HardHat className="size-5" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight">
            Строй<span className="text-flame">Ремонт</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white xl:flex"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={TG_URL}
            className="hidden rounded-full bg-flame px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,107,53,0.4)] transition-all hover:-translate-y-0.5 hover:bg-flame-dark sm:inline-flex"
          >
            Рассчитать смету
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-white lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-18 z-40 bg-coal lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col gap-2 px-6 py-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-lg font-semibold text-white transition-colors hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <a
                  href={TG_URL}
                  onClick={() => setOpen(false)}
                  className="mt-4 block rounded-full bg-flame px-6 py-4 text-center text-base font-bold text-white"
                >
                  Рассчитать смету
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}