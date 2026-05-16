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

/** Top-level site content bag stored in localStorage. */
export interface SiteContent {
  hero: HeroContent
  payments: PaymentItem[]
  bonuses: BonusItem[]
  extraRewards: ExtraRewardItem[]
  reviews: ReviewItem[]
  faqs: FaqItem[]
  about: AboutContent
}
