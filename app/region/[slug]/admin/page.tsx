"use client"

import { use } from "react"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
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

import {
  HeaderEditor,
  HeroEditor,
  PaymentsEditor,
  BonusesEditor,
  ExtraRewardsEditor,
  ReviewsEditor,
  FaqEditor,
  QuizEditor,
  EquipmentEditor,
  RequirementsEditor,
  StepsEditor,
  DocumentsEditor,
  RegionsEditor,
} from "@/components/admin/block-editors"

// Reuse the same slug→city mapping from the public page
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

export default function RegionSlugAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const city = SLUG_TO_CITY[slug] ?? slug

  return (
    <>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background py-8">
        <EditableBlock label="Заголовок (Герой)" editor={<HeroEditor />}>
          <HeroBlock headingOverride={`Контракт на СВО в 2026 в ${city}`} />
        </EditableBlock>

        <EditableBlock label="Денежные выплаты" editor={<PaymentsEditor />}>
          <PaymentsBlock />
        </EditableBlock>

        <EditableBlock label="Бонусы" editor={<BonusesEditor />}>
          <BonusesBlock />
        </EditableBlock>

        <EditableBlock label="Доп. вознаграждения" editor={<ExtraRewardsEditor />}>
          <ExtraRewardsBlock />
        </EditableBlock>

        <EditableBlock label="Льготы" editor={<FaqEditor />}>
          <BenefitsBlock />
        </EditableBlock>

        <EditableBlock label="Преимущества города" editor={<HeroEditor />}>
          <CityAdvantagesBlock city={city} slug={slug} />
        </EditableBlock>

        <EditableBlock label="Квиз" editor={<QuizEditor />}>
          <QuizBlock />
        </EditableBlock>

        <EditableBlock label="Экипировка" editor={<EquipmentEditor />}>
          <EquipmentBlock />
        </EditableBlock>

        <EditableBlock label="Требования" editor={<RequirementsEditor />}>
          <RequirementsBlock />
        </EditableBlock>

        <EditableBlock label="Этапы" editor={<StepsEditor />}>
          <StepsBlock />
        </EditableBlock>

        <EditableBlock label="О нас" editor={<FaqEditor />}>
          <AboutBlock />
        </EditableBlock>

        <EditableBlock label="Документы" editor={<DocumentsEditor />}>
          <DocumentsBlock />
        </EditableBlock>

        <EditableBlock label="Регионы" editor={<RegionsEditor />}>
          <RegionsBlock />
        </EditableBlock>
      </main>

      <EditableBlock label="Отзывы" editor={<ReviewsEditor />}>
        <ReviewsBlock />
      </EditableBlock>

      <EditableBlock label="FAQ" editor={<FaqEditor />}>
        <FaqBlock />
      </EditableBlock>

      <EditableBlock label="Форма заявки" editor={<HeroEditor />}>
        <ContractFormBlock />
      </EditableBlock>

      <SelectionPointBlock city={city} />

      <SiteFooter />
    </>
  )
}
