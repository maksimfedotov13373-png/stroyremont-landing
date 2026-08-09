export const PHONE = "+73831234567"
export const PHONE_HREF = "tel:+73831234567"
export const PHONE_DISPLAY = "+7 (383) 123-45-67"
export const TG_URL = "https://t.me/stroyremont_nsk"
export const EMAIL = "info@stroyremont.su"

export const NAV_LINKS = [
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#process", label: "Как мы работаем" },
  { href: "#calc", label: "Калькулятор" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
]

export interface Service {
  title: string
  text: string
  price: string
  icon: "apartment" | "design" | "finish" | "engineering" | "commercial" | "guarantee"
}

export const SERVICES: Service[] = [
  {
    title: "Косметический ремонт",
    text: "Обновление интерьера: стены, потолки, полы, замена покрытий без перепланировки.",
    price: "от 4 500 ₽/м²",
    icon: "apartment",
  },
  {
    title: "Капитальный ремонт",
    text: "Полный цикл: стяжка, электрика, сантехника, штукатурка, отделка. Сдача под ключ.",
    price: "от 9 500 ₽/м²",
    icon: "finish",
  },
  {
    title: "Ремонт под ключ",
    text: "Дизайн-проект, все работы, закупка материалов и авторский надзор — один договор.",
    price: "от 13 000 ₽/м²",
    icon: "engineering",
  },
  {
    title: "Дизайн-проект",
    text: "Планировка, 3D-визуализация, рабочая документация и спецификация материалов.",
    price: "от 1 200 ₽/м²",
    icon: "design",
  },
  {
    title: "Санузлы и кухни",
    text: "Гидроизоляция, плитка, инженерия. Работы, которые нельзя переделывать.",
    price: "от 70 000 ₽",
    icon: "commercial",
  },
  {
    title: "Гарантия 3 года",
    text: "Закрепляём договором. Все скрытые работы с фотофиксацией и актом.",
    price: "0 ₽",
    icon: "guarantee",
  },
]

export interface Project {
  title: string
  tag: string
  img: string
  large?: boolean
}

export const PROJECTS: Project[] = [
  {
    title: "Двушка 62 м² под ключ",
    tag: "Капитальный ремонт · 3 месяца",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=900&fit=crop",
    large: true,
  },
  {
    title: "Студия 34 м², косметический",
    tag: "Косметический · 6 недель",
    img: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=600&h=700&fit=crop",
  },
  {
    title: "Кухня-гостиная 28 м²",
    tag: "Под ключ · 2 месяца",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=700&fit=crop",
  },
  {
    title: "Ванная с инженерией",
    tag: "Капитальный · 5 недель",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=900&fit=crop",
    large: true,
  },
  {
    title: "Спальня в сканди-стиле",
    tag: "Дизайн-проект + отделка",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=700&fit=crop",
  },
  {
    title: "Гостиная с терракотой",
    tag: "Под ключ · 2,5 месяца",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=700&fit=crop",
  },
]

export const STEPS = [
  { title: "Заявка и консультация", text: "Вы оставляете заявку — за 15 минут обсудим задачи и сроки, ответим на вопросы." },
  { title: "Замер и смета", text: "Инженер приезжает на объект, делает замеры. Смета и договор — за 1 день." },
  { title: "Договор и график", text: "Фиксируем стоимость, сроки, материалы и штрафы за срыв графика. Никаких скрытых доплат." },
  { title: "Ремонтные работы", text: "Ежедневные фотоотчёты в Telegram, контроль качества на каждом этапе." },
  { title: "Сдача и гарантия", text: "Уборка, финальный чек-лист, акт приёма и гарантия 3 года по договору." },
]

export const REVIEWS = [
  {
    name: "Дмитрий К.",
    initial: "Д",
    source: "Заказчик · ремонт 62 м²",
    text: "Делали капитальный ремонт двушки. Больше всего порадовали смета без сюрпризов и еженедельные фотоотчёты. Сдали точно в срок, остались только довольны.",
  },
  {
    name: "Анастасия Л.",
    initial: "А",
    source: "Заказчик · студия 34 м²",
    text: "Дизайн-проект понравился с первого рендера. Реализовали один в один. Материалы закупали они же — мы даже не переживали за качество.",
  },
  {
    name: "Сергей и Ольга",
    initial: "С",
    source: "Заказчик · коттедж",
    text: "Боялись сталкиваться по деньгам, но в договоре всё зафиксировано — доплат не было ни рубля. Отдельное спасибо за уборку после сдачи.",
  },
]

export const HERO_STATS = [
  { value: 512, suffix: "+", label: "сданных объектов" },
  { value: 9, suffix: " лет", label: "на рынке Новосибирска" },
  { value: 97, suffix: "%", label: "клиентов рекомендуют" },
]

export const CALC_RATES = {
  economy: 4500,
  standard: 9500,
  premium: 13000,
} as const

export type CalcLevel = keyof typeof CALC_RATES

export const CALC_LEVELS: { id: CalcLevel; label: string; hint: string }[] = [
  { id: "economy", label: "Косметический", hint: "Обновление отделки" },
  { id: "standard", label: "Капитальный", hint: "Полный цикл работ" },
  { id: "premium", label: "Под ключ", hint: "Дизайн + всё включено" },
]