import { notFound } from "next/navigation"
import { getCityPrep } from "@/lib/city-prep"
import { SiteHeader } from "@/components/site-header"
import { HeroBlock } from "@/components/hero-block"
import { PaymentsBlock } from "@/components/payments-block"
import { BonusesBlock } from "@/components/bonuses-block"
import { ExtraRewardsBlock } from "@/components/extra-rewards-block"
import { BenefitsBlock } from "@/components/benefits-block"
import { CityAdvantagesBlock } from "@/components/city-advantages-block"
import { QuizBlock } from "@/components/quiz-block"
import { EquipmentBlock } from "@/components/equipment-block"
import { RequirementsBlock } from "@/components/requirements-block"
import { StepsBlock } from "@/components/steps-block"
import { AboutBlock } from "@/components/about-block"
import { DocumentsBlock } from "@/components/documents-block"
import { RegionsBlock } from "@/components/regions-block"
import { FaqBlock } from "@/components/faq-block"
import { ReviewsBlock } from "@/components/reviews-block"
import { ContractFormBlock } from "@/components/contract-form-block"
import { SelectionPointBlock } from "@/components/selection-point-block"
import { SiteFooter } from "@/components/site-footer"

// Mapping of URL slug → city name
const SLUG_TO_CITY: Record<string, string> = {
  "moskva": "Москва",
  "nijniy-novgorod": "Нижний Новгород",
  "krasnodar": "Краснодар",
  "kazan": "Казань",
  "kursk": "Курск",
  "belgorod": "Белгород",
  "ekaterinburg": "Екатеринбург",
  "tyumen": "Тюмень",
  "balashiha": "Балашиха",
  "sankt-peterburg": "Санкт-Петербург",
  "samara": "Самара",
  "ufa": "Уфа",
  "volgograd": "Волгоград",
  "voronezh": "Воронеж",
  "orenburg": "Оренбург",
  "chelyabinsk": "Челябинск",
  "novosibirsk": "Новосибирск",
  "ryazan": "Рязань",
  "bryansk": "Брянск",
  "almetevsk": "Альметьевск",
  "arhangelsk": "Архангельск",
  "astrahan": "Астрахань",
  "vidnoe": "Видное",
  "vladimir": "Владимир",
  "volzhskiy": "Волжский",
  "vologda": "Вологда",
  "zelenograd": "Зеленоград",
  "ivanovo": "Иваново",
  "izhevsk": "Ижевск",
  "yoshkar-ola": "Йошкар-Ола",
  "kaliningrad": "Калининград",
  "kaluga": "Калуга",
  "kirov": "Киров",
  "korolev": "Королев",
  "kostroma": "Кострома",
  "krasnogorsk": "Красногорск",
  "lubertsy": "Люберцы",
  "magnitogorsk": "Магнитогорск",
  "murmansk": "Мурманск",
  "mytishchi": "Мытищи",
  "naberezhnye-chelny": "Набережные Челны",
  "nalchik": "Нальчик",
  "nizhnekamsk": "Нижнекамск",
  "nizhniy-tagil": "Нижний Тагил",
  "novgorod": "Новгород",
  "novorossiysk": "Новороссийск",
  "odintsovo": "Одинцово",
  "orel": "Орел",
  "penza": "Пенза",
  "cherepovets": "Череповец",
  "sochi": "Сочи",
  "serpuhov": "Серпухов",
  "tambov": "Тамбов",
  "chistopol": "Чистополь",
  "himki": "Химки",
  "saransk": "Саранск",
  "ulyanovsk": "Ульяновск",
  "stavropol": "Ставрополь",
  "smolensk": "Смоленск",
  "staryy-oskol": "Старый Оскол",
  "taganrog": "Таганрог",
  "podolsk": "Подольск",
  "pushkino": "Пушкино",
  "tver": "Тверь",
  "sevastopol": "Севастополь",
  "ramenskoe": "Раменское",
  "tolyatti": "Тольятти",
  "saratov": "Саратов",
  "yaroslavl": "Ярославль",
  "tula": "Тула",
  "surgut": "Сургут",
  "perm": "Пермь",
  "cheboksary": "Чебоксары",
  "rostov-na-donu": "Ростов-на-Дону",
  "syktyvkar": "Сыктывкар",
  "petrozavodsk": "Петрозаводск",
}

export function generateStaticParams() {
  return Object.keys(SLUG_TO_CITY).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const city = SLUG_TO_CITY[slug]
  if (!city) return {}
  return {
    title: `Служба по контракту — ${city}`,
    description: `Запишитесь на контрактную службу из ${city}. Подробная информация об условиях, выплатах и вакансиях.`,
  }
}

export default async function RegionCityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const city = SLUG_TO_CITY[slug]

  if (!city) notFound()

  const cityPrep = getCityPrep(city)

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background py-8">
        <HeroBlock headingOverride={`Контракт на СВО в 2026 в ${cityPrep}`} />
        <PaymentsBlock />
        <BonusesBlock />
        <ExtraRewardsBlock />
        <BenefitsBlock />
        <CityAdvantagesBlock city={city} slug={slug} />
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
      <ContractFormBlock />
      <SelectionPointBlock city={city} />
      <SiteFooter />
    </>
  )
}
