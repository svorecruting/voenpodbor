import { HeroBlock } from "@/components/hero-block"
import { PaymentsBlock } from "@/components/payments-block"
import { BonusesBlock } from "@/components/bonuses-block"

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-8">
      <HeroBlock />
      <PaymentsBlock />
      <BonusesBlock />
    </main>
  )
}
