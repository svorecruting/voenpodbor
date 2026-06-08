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

// ── Regions page (/regions) ───────────────────────────────────────────────────
export interface RegionLinkItem {
  label: string
  slug: string
}
export interface RegionsPageContent {
  heading: string
  headingAccent: string
  subtitle: string
  regions: RegionLinkItem[]
}

// ── Vacancies page (/vakansii) ────────────────────────────────────────────────
export interface VacancyDetailItem {
  id: string
  title: string
  subtitle: string
  intro: string
  requirements: string[]
  closing: string
  closingBold: string
}

export interface VacanciesPageContent {
  heading: string
  tags: { label: string; id: string }[]
  details: VacancyDetailItem[]
}

// ── Conditions page (/usloviya) ────────────────────────────────────────────────
export interface ConditionCard {
  num: string
  title: string
  desc: string
}

export interface ContractConditionsContent {
  /** Heading where the first word is highlighted red. */
  headingHighlight: string
  headingRest: string
  cards: ConditionCard[]
}

export interface BenefitsListContent {
  /** Heading split so one word can be highlighted. */
  headingBefore: string
  headingHighlight: string
  headingAfter: string
  /** Each item may contain "\n" for manual line breaks. */
  items: string[]
}

export interface AdditionalBenefitsContent {
  title: string
  items: string[]
}

// ── How to sign block (/usloviya, /chto-delat) ─────────────────────────────────
export interface HowToSignCard {
  num: string
  title: string
  text: string
  linkLabel: string | null
  linkHref: string | null
}

export interface HowToSignContent {
  title: string
  subtitle: string
  leftHeadingRed: string
  leftHeadingDark: string
  advisorCaption: string
  buttonLabel: string
  cards: HowToSignCard[]
}

// ── Payments table (/viplaty) ──────────────────────────────────────────────────
export interface PaymentsTableRow {
  region: string
  oneTime: string
  perYear: string
}

export interface PaymentsTableContent {
  columns: [string, string, string]
  rows: PaymentsTableRow[]
}

// ── Payments tabs (/viplaty) ───────────────────────────────────────────────────
export interface PaymentsTabItem {
  amount: string
  label: string
}

export interface PaymentsTab {
  title: string
  items: PaymentsTabItem[]
}

export interface PaymentsTabsContent {
  tabs: PaymentsTab[]
}

// ── Equipment list (/viplaty) ──────────────────────────────────────────────────
export interface EquipmentCategory {
  title: string
  items: string[]
}

export interface EquipmentIcon {
  src: string
  alt: string
}

export interface EquipmentListContent {
  categories: EquipmentCategory[]
  icons: EquipmentIcon[]
}

// ── Medical exam (/chto-delat) ───────────────��─────────────────────────────────
export interface MedicalExamItem {
  num: string
  text: string
}

export interface MedicalExamContent {
  headingRed: string
  headingDark: string
  items: MedicalExamItem[]
}

// ── Contract signing (/chto-delat) ─────────────────────────────────────────────
export interface ContractSigningContent {
  headingRed: string
  headingDark: string
  body: string
}

// ── Where to go (/chto-delat) ──────────────────────────────────────────────────
export interface WhereToGoCity {
  label: string
  slug: string
}

export interface WhereToGoContent {
  headingRed: string
  headingRest: string
  subtitle: string
  cities: WhereToGoCity[]
}

// ── About page (/about) ────────────────────────────────────────────────────────
export interface AboutStat {
  value: string
  label: string
}

export interface AboutPageContent {
  heading: string
  description: string
  stats: AboutStat[]
}

export interface AboutNumberedItem {
  title: string
  description: string
}

export interface AboutServicesContent {
  items: AboutNumberedItem[]
}

export interface AboutOfferContent {
  heading: string
  items: AboutNumberedItem[]
}

export interface AboutOrganizationStat {
  value: string
  label: string
}

export interface AboutOrganizationContent {
  headingBefore: string
  headingHighlight: string
  stats: AboutOrganizationStat[]
}

// ── Contract form (shared CTA on many pages) ───────────────────────────────────
export interface ContractFormContent {
  heading: string
  subtitle: string
  questions: string[]
  submitLabel: string
  consentText: string
  successHeading: string
  successBody: string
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

  // ── Secondary pages ──────────────────────────────────────────────
  vacanciesPage: VacanciesPageContent
  regionsPage: RegionsPageContent
  contractConditions: ContractConditionsContent
  federalBenefits: BenefitsListContent
  veteranBenefits: BenefitsListContent
  additionalBenefits: AdditionalBenefitsContent
  howToSign: HowToSignContent
  paymentsTable: PaymentsTableContent
  paymentsTabs: PaymentsTabsContent
  equipmentList: EquipmentListContent
  medicalExam: MedicalExamContent
  contractSigning: ContractSigningContent
  whereToGo: WhereToGoContent
  aboutPage: AboutPageContent
  aboutServices: AboutServicesContent
  aboutOffer: AboutOfferContent
  aboutOrganization: AboutOrganizationContent
  contractForm: ContractFormContent
}
