import { SiteHeader } from "@/components/site-header"
import { HeroBlock } from "@/components/hero-block"
import { PaymentsBlock } from "@/components/payments-block"
import { BonusesBlock } from "@/components/bonuses-block"
import { ExtraRewardsBlock } from "@/components/extra-rewards-block"
import { BplaBanner } from "@/components/bpla-banner"
import { BenefitsBlock } from "@/components/benefits-block"
import { VacanciesBlock } from "@/components/vacancies-block"
import { QuizBlock } from "@/components/quiz-block"
import { EquipmentBlock } from "@/components/equipment-block"
import { RequirementsBlock } from "@/components/requirements-block"
import { StepsBlock } from "@/components/steps-block"
import { AboutBlock } from "@/components/about-block"
import { DocumentsBlock } from "@/components/documents-block"
import { RegionsBlock } from "@/components/regions-block"
import { FaqBlock } from "@/components/faq-block"
import { ReviewsBlock } from "@/components/reviews-block"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background py-8">
        <HeroBlock />
        <PaymentsBlock />
        <BonusesBlock />
        <ExtraRewardsBlock />
        <BplaBanner />
        <BenefitsBlock />
        <VacanciesBlock />
        <QuizBlock />
        <EquipmentBlock />
        <RequirementsBlock />
        <StepsBlock />
        <AboutBlock />
        <DocumentsBlock />
        <RegionsBlock />
      </main>
      <ReviewsBlock />
      <FaqBlock />
      <SiteFooter />
    </>
  )
}
