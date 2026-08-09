import Reveal from "@/components/Reveal"

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  className?: string
  align?: "center" | "left"
  dark?: boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const alignCls =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start"
  return (
    <Reveal className={`${alignCls} flex max-w-2xl flex-col gap-4 ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={`font-heading text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base leading-relaxed md:text-lg ${
            dark ? "text-white/65" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}