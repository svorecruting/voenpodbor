/**
 * Shared content types for the site CMS.
 * All editable blocks are described here so the admin and main page
 * share an identical data shape.
 */

export interface HeroContent {
  heading: string
  subheading: string
  bodyText: string
  ctaLabel: string
  heroImage: string // path or URL
}

export interface PaymentItem {
  num: string
  label: string
  amount: string
}

export interface BonusItem {
  amount: string
  description: string
  iconSrc: string
  iconAlt: string
}

export interface ExtraRewardItem {
  amount: string
  description: string
  iconSrc: string
  iconAlt: string
}

export interface ReviewItem {
  name: string
  text: string
  stars: number
}

export interface FaqItem {
  question: string
  answer: string
}

export interface AboutContent {
  heading: string
  body1: string
  bullet1: string
  bullet2: string
  bullet3: string
  body2: string
  photoSrc: string
}

// ── Header ──────────────────────────────────────────────────────────────────
export interface HeaderContent {
  topBarText: string
  phone: string
  phoneHref: string
  telegramHref: string
  maxHref: string
  logoSubtitle: string
  navItems: { label: string; hasDropdown: boolean }[]
}

// ── Vacancies ────────────────────────────────────────────────────────────────
export interface VacancyItem {
  name: string
  label: string | null
}

export interface VacanciesContent {
  heading: string
  cardHeading: string
  cardBody: string
  cardBullets: string[]
  listHeading: string
  buttonLabel: string
  vacancies: VacancyItem[]
}

// ── Quiz ─────────────────────────────────────────────────────────────────────
export interface QuizQuestion {
  type: "radio" | "checkbox" | "slider" | "contact"
  question: string
  tip: string
  options?: string[]
  min?: number
  max?: number
  fullWidthLast?: boolean
}

export interface QuizContent {
  heading: string
  advisorName: string
  advisorFootnote: string
  contactSubtitle: string
  submitLabel: string
  successHeading: string
  successBody: string
  questions: QuizQuestion[]
}

// ── Equipment ────────────────────────────────────────────────────────────────
export interface EquipmentContent {
  heading: string
  items: string[]
}

// ── Requirements ─────────────────────────────────────────────────────────────
export interface RequirementCard {
  num: string
  title: string
  desc: string
  link: string | null
}

export interface RequirementsContent {
  heading: string
  advisorCaption: string
  buttonLabel: string
  cards: RequirementCard[]
}

// ── Steps ────────────────────────────────────────────────────────────────────
export interface StepItem {
  num: string
  title: string
  desc: string
}

export interface StepsContent {
  heading: string
  subtitle: string
  steps: StepItem[]
  darkStep: StepItem
}

// ── Documents ────────────────────────────────────────────────────────────────
export interface DocumentItem {
  num: string
  name: string
  type: string
}

export interface DocumentsContent {
  heading: string
  subtitle: string
  docs: DocumentItem[]
}

// ── Regions ──────────────────────────────────────────────────────────────────
export interface RegionItem {
  name: string
  image: string
}

export interface RegionsContent {
  heading: string
  buttonLabel: string
  regions: RegionItem[]
}

/** Top-level site content bag stored in localStorage. */
export interface SiteContent {
  header: HeaderContent
  hero: HeroContent
  payments: PaymentItem[]
  bonuses: BonusItem[]
  extraRewards: ExtraRewardItem[]
  vacancies: VacanciesContent
  quiz: QuizContent
  equipment: EquipmentContent
  requirements: RequirementsContent
  steps: StepsContent
  documents: DocumentsContent
  regions: RegionsContent
  reviews: ReviewItem[]
  faqs: FaqItem[]
  about: AboutContent
}
