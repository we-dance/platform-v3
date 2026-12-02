<template>
  <main class="pricing -mx-4 -mt-4" lang="en">
    <div class="px-4 py-12 mx-auto max-w-6xl sm:px-6 sm:py-16">
      <header class="max-w-3xl">
        <p class="text-sm font-semibold tracking-widest uppercase text-[#9a3d4a]">
          {{ t('pricing.eyebrow') }}
        </p>
        <h1 class="mt-3 text-4xl leading-tight sm:text-6xl">
          {{ t('pricing.headline') }}
        </h1>
        <p class="mt-5 text-lg leading-relaxed text-[#4e483f] sm:text-xl">
          {{ t('pricing.subhead') }}
        </p>
        <NuxtLink
          to="/"
          data-testid="pricing-cta-free"
          class="inline-flex items-center justify-center px-5 py-3 mt-8 text-base font-semibold text-white bg-[#9a3d4a] rounded-full hover:bg-[#7e3140] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3d4a]"
        >
          {{ t('pricing.startFree') }}
        </NuxtLink>
      </header>

      <nav
        :aria-label="t('pricing.jumpLabel')"
        class="flex flex-wrap gap-x-4 gap-y-2 mt-8 text-sm"
      >
        <a class="underline decoration-[#c8b8a4] underline-offset-4" href="#plans">
          {{ t('pricing.jumpPlans') }}
        </a>
        <a class="underline decoration-[#c8b8a4] underline-offset-4" href="#ticketing">
          {{ t('pricing.jumpTicketing') }}
        </a>
        <a class="underline decoration-[#c8b8a4] underline-offset-4" href="#founding">
          {{ t('pricing.jumpFounding') }}
        </a>
        <a class="underline decoration-[#c8b8a4] underline-offset-4" href="#faq">
          {{ t('pricing.jumpFaq') }}
        </a>
      </nav>

      <section id="plans" class="mt-12" aria-labelledby="plans-heading">
        <h2 id="plans-heading" class="sr-only">{{ t('pricing.jumpPlans') }}</h2>

        <fieldset>
          <legend class="sr-only">{{ t('pricing.roleLabel') }}</legend>
          <div class="flex flex-wrap gap-2" role="presentation">
            <label
              v-for="option in roleOptions"
              :key="option.id"
              class="cursor-pointer"
            >
              <input
                v-model="role"
                class="sr-only"
                type="radio"
                name="pricing-role"
                :value="option.id"
                :data-testid="'pricing-role-' + option.id"
              />
              <span
                class="inline-flex px-4 py-2 text-sm font-medium border rounded-full"
                :class="
                  role === option.id
                    ? 'bg-[#1c1915] text-white border-[#1c1915]'
                    : 'bg-white text-[#1c1915] border-[#ddd4c8]'
                "
              >
                {{ option.label }}
              </span>
            </label>
          </div>
        </fieldset>

        <fieldset class="mt-4">
          <legend class="sr-only">{{ t('pricing.billingLabel') }}</legend>
          <div class="inline-flex p-1 bg-white border border-[#ddd4c8] rounded-full">
            <label class="cursor-pointer">
              <input
                v-model="billing"
                class="sr-only"
                type="radio"
                name="pricing-billing"
                value="monthly"
                data-testid="pricing-billing-monthly"
              />
              <span
                class="inline-flex px-4 py-2 text-sm font-medium rounded-full"
                :class="
                  billing === 'monthly' ? 'bg-[#1c1915] text-white' : 'text-[#1c1915]'
                "
              >
                {{ t('pricing.monthly') }}
              </span>
            </label>
            <label class="cursor-pointer">
              <input
                v-model="billing"
                class="sr-only"
                type="radio"
                name="pricing-billing"
                value="yearly"
                data-testid="pricing-billing-yearly"
              />
              <span
                class="inline-flex px-4 py-2 text-sm font-medium rounded-full"
                :class="
                  billing === 'yearly' ? 'bg-[#1c1915] text-white' : 'text-[#1c1915]'
                "
              >
                {{ t('pricing.yearly') }}
              </span>
            </label>
          </div>
        </fieldset>

        <p class="max-w-2xl mt-5 text-[#4e483f]" data-testid="pricing-role-line">
          {{ roleLine }}
        </p>
        <p class="max-w-2xl mt-2 text-[#4e483f]">
          {{ billingLead }}
          <span data-testid="pricing-vat-note">{{ t('pricing.vatNote') }}</span>
        </p>
        <p class="max-w-2xl mt-2 text-sm text-[#6b645b]" data-testid="pricing-billing-closed">
          {{ t('pricing.billingClosed') }}
        </p>

        <div class="grid grid-cols-1 gap-4 mt-8 md:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="plan in plans"
            :key="plan.id"
            class="flex flex-col p-5 border rounded-3xl sm:p-6"
            :class="
              plan.highlighted
                ? 'bg-[#1c1915] text-[#f6f1ea] border-[#1c1915]'
                : 'bg-white text-[#1c1915] border-[#e4dcd2]'
            "
            :data-testid="'pricing-plan-' + plan.id"
            :data-highlighted="plan.highlighted ? 'true' : 'false'"
          >
            <div class="flex items-start justify-between gap-3">
              <h3 class="text-2xl">{{ plan.name }}</h3>
              <span
                v-if="plan.badge"
                class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                :class="
                  plan.highlighted
                    ? 'bg-[#9a3d4a] text-white'
                    : 'bg-[#f3e4e2] text-[#7e3140]'
                "
              >
                {{ plan.badge }}
              </span>
            </div>
            <p v-if="plan.support" class="mt-3 text-sm text-[#6b645b]">
              {{ plan.support }}
            </p>

            <p class="mt-5">
              <span class="text-4xl tabular-nums" :data-testid="'pricing-price-' + plan.id">
                {{ plan.price }}
              </span>
              <span
                v-if="plan.cadence"
                class="ml-1 text-sm"
                :class="plan.highlighted ? 'text-[#d9d0c5]' : 'text-[#6b645b]'"
              >
                {{ plan.cadence }}
              </span>
            </p>
            <p
              v-if="plan.yearlyNote"
              class="mt-1 text-sm"
              :class="plan.highlighted ? 'text-[#f0c9cf]' : 'text-[#9a3d4a]'"
            >
              {{ plan.yearlyNote }}
            </p>
            <p
              v-if="plan.extra"
              class="mt-2 text-sm"
              :class="plan.highlighted ? 'text-[#d9d0c5]' : 'text-[#4e483f]'"
            >
              {{ plan.extra }}
            </p>
            <p
              v-if="!plan.support"
              class="mt-3 text-sm"
              :class="plan.highlighted ? 'text-[#d9d0c5]' : 'text-[#4e483f]'"
            >
              {{ t('pricing.forLabel') }} {{ plan.audience }}
            </p>

            <ul class="flex-1 mt-5 space-y-3 text-sm leading-relaxed">
              <li v-for="bullet in plan.bullets" :key="bullet" class="flex gap-2">
                <span aria-hidden="true" class="mt-0.5">✓</span>
                <span>{{ bullet }}</span>
              </li>
            </ul>

            <NuxtLink
              v-if="plan.id === 'free'"
              to="/"
              class="inline-flex items-center justify-center px-4 py-3 mt-6 text-sm font-semibold text-center rounded-full"
              :class="
                plan.highlighted
                  ? 'bg-white text-[#1c1915]'
                  : 'bg-[#1c1915] text-white'
              "
            >
              {{ t('pricing.startFree') }}
            </NuxtLink>
            <button
              v-else
              type="button"
              disabled
              class="inline-flex items-center justify-center px-4 py-3 mt-6 text-sm font-semibold rounded-full cursor-not-allowed"
              :class="
                plan.highlighted
                  ? 'border border-white/30 text-white'
                  : 'border border-[#ddd4c8] text-[#6b645b] bg-[#f7f4ef]'
              "
              :data-testid="'pricing-cta-' + plan.id"
            >
              {{ t('pricing.comingSoon') }}
            </button>
          </article>
        </div>
      </section>

      <section
        id="event-pass"
        class="p-6 mt-6 text-[#f6f1ea] bg-[#1c1915] rounded-3xl sm:p-8 md:flex md:items-center md:justify-between md:gap-10"
        aria-labelledby="event-pass-heading"
      >
        <div>
          <p class="text-sm font-semibold tracking-widest uppercase text-[#e7b7bf]">
            {{ t('pricing.eventPass.kicker') }}
          </p>
          <h2 id="event-pass-heading" class="mt-2 text-3xl">
            {{ t('pricing.eventPass.headline') }}
          </h2>
          <p class="mt-2 text-sm text-[#d9d0c5]">
            {{ t('pricing.eventPass.audience') }}
            <span class="tabular-nums">{{ t('pricing.eventPass.price') }}</span>
            {{ t('pricing.eventPass.once') }}
          </p>
          <p class="max-w-2xl mt-4 leading-relaxed text-[#f6f1ea]">
            {{ t('pricing.eventPass.body') }}
          </p>
        </div>
        <button
          type="button"
          disabled
          data-testid="pricing-cta-pass"
          class="inline-flex items-center justify-center w-full px-5 py-3 mt-6 text-sm font-semibold border rounded-full cursor-not-allowed border-white/30 md:mt-0 md:w-auto md:shrink-0"
        >
          {{ t('pricing.comingSoon') }}
        </button>
      </section>

      <section id="ticketing" class="mt-16" aria-labelledby="ticketing-heading">
        <h2 id="ticketing-heading" class="text-3xl sm:text-4xl">
          {{ t('pricing.ticketing.heading') }}
        </h2>
        <p class="mt-4 text-lg">{{ t('pricing.ticketing.free') }}</p>
        <ul class="max-w-3xl mt-4 space-y-2 list-disc list-inside text-[#4e483f]">
          <li>{{ t('pricing.ticketing.standard') }}</li>
          <li>{{ t('pricing.ticketing.pro') }}</li>
        </ul>
        <p class="max-w-3xl mt-4 leading-relaxed text-[#4e483f]">
          {{ t('pricing.ticketing.qualify') }}
        </p>

        <div class="grid grid-cols-1 gap-4 mt-8 lg:grid-cols-2">
          <div class="p-5 bg-white border border-[#e4dcd2] rounded-3xl sm:p-6">
            <h3 class="text-2xl">{{ t('pricing.calc.heading') }}</h3>
            <label class="block mt-5 text-sm font-medium" for="ticket-price">
              {{ t('pricing.calc.inputLabel') }}
            </label>
            <div class="flex items-center gap-2 mt-2">
              <span aria-hidden="true" class="text-lg text-[#6b645b]">€</span>
              <input
                id="ticket-price"
                v-model="ticketInput"
                data-testid="pricing-ticket-input"
                class="w-full px-3 py-2 text-lg bg-white border rounded-xl border-[#ddd4c8] tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1915]"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                placeholder="30"
              />
            </div>
            <dl class="mt-5 space-y-3 text-sm">
              <div class="flex items-start justify-between gap-4">
                <dt class="text-[#6b645b]">{{ t('pricing.calc.ticketPrice') }}</dt>
                <dd class="font-medium text-right tabular-nums" data-testid="pricing-ticket-display">
                  {{ ticketPriceLabel }}
                </dd>
              </div>
              <div class="flex items-start justify-between gap-4">
                <dt class="text-[#6b645b]">{{ t('pricing.calc.feeStandard') }}</dt>
                <dd class="font-medium text-right tabular-nums" data-testid="pricing-fee-standard">
                  {{ feeStandardLabel }}
                </dd>
              </div>
              <div class="flex items-start justify-between gap-4">
                <dt class="text-[#6b645b]">{{ t('pricing.calc.feePro') }}</dt>
                <dd class="font-medium text-right tabular-nums" data-testid="pricing-fee-pro">
                  {{ feeProLabel }}
                </dd>
              </div>
              <div class="flex items-start justify-between gap-4">
                <dt class="text-[#6b645b]">{{ t('pricing.calc.saved') }}</dt>
                <dd class="font-medium text-right tabular-nums" data-testid="pricing-fee-saved">
                  {{ savedLabel }}
                </dd>
              </div>
              <div class="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <dt class="text-[#6b645b]">{{ t('pricing.calc.breakEven') }}</dt>
                <dd class="font-medium sm:max-w-[16rem] sm:text-right" data-testid="pricing-break-even">
                  {{ breakEvenLabel }}
                </dd>
              </div>
            </dl>
          </div>

          <div class="p-5 bg-white border border-[#e4dcd2] rounded-3xl sm:p-6">
            <h3 class="text-2xl">{{ t('pricing.ticketing.howHeading') }}</h3>
            <p class="mt-4 leading-relaxed text-[#4e483f]">
              {{ t('pricing.ticketing.how') }}
            </p>
          </div>
        </div>

        <div class="mt-10">
          <h3 class="text-2xl">{{ t('pricing.ticketing.examplesHeading') }}</h3>
          <p class="max-w-3xl mt-3 text-sm leading-relaxed text-[#4e483f]">
            {{ t('pricing.ticketing.examplesIntro') }}
          </p>

          <article class="mt-6">
            <h4 class="text-xl">{{ t('pricing.ticketing.exampleAHeading') }}</h4>
            <p class="mt-1 text-sm text-[#6b645b]">
              {{ t('pricing.ticketing.exampleANote') }}
            </p>
            <PricingExampleTable :rows="exampleA" />
            <p class="mt-3 text-sm">{{ t('pricing.ticketing.exampleAClose') }}</p>
          </article>

          <article class="mt-8">
            <h4 class="text-xl">{{ t('pricing.ticketing.exampleBHeading') }}</h4>
            <p class="mt-1 text-sm text-[#6b645b]">
              {{ t('pricing.ticketing.exampleBNote') }}
            </p>
            <PricingExampleTable :rows="exampleB" />
            <p class="mt-3 text-sm">{{ t('pricing.ticketing.exampleBClose') }}</p>
          </article>
        </div>
      </section>

      <aside
        id="founding"
        class="p-6 mt-16 border border-[#e7d3a1] bg-[#fbf6ea] rounded-3xl sm:p-8"
        aria-labelledby="founding-heading"
      >
        <h2 id="founding-heading" class="text-3xl">
          {{ t('pricing.founding.heading') }}
        </h2>
        <p class="max-w-3xl mt-4 leading-relaxed">{{ t('pricing.founding.body') }}</p>
        <ul class="max-w-3xl mt-4 space-y-2 text-sm list-disc list-inside text-[#4e483f]">
          <li>{{ t('pricing.founding.f1') }}</li>
          <li>{{ t('pricing.founding.f2') }}</li>
          <li>{{ t('pricing.founding.f3') }}</li>
          <li>{{ t('pricing.founding.f4') }}</li>
          <li data-testid="pricing-vat-note">{{ t('pricing.vatNote') }}</li>
        </ul>
        <button
          type="button"
          disabled
          data-testid="pricing-cta-founding"
          class="inline-flex items-center justify-center px-4 py-3 mt-6 text-sm font-semibold border rounded-full cursor-not-allowed border-[#e7d3a1] text-[#6b645b] bg-white"
        >
          {{ t('pricing.comingSoon') }}
        </button>
      </aside>

      <section id="trust" class="mt-16" aria-labelledby="trust-heading">
        <h2 id="trust-heading" class="text-3xl sm:text-4xl">
          {{ t('pricing.trust.heading') }}
        </h2>
        <div class="grid grid-cols-1 gap-4 mt-6 md:grid-cols-3">
          <article class="p-5 bg-white border border-[#e4dcd2] rounded-3xl">
            <h3 class="text-xl">{{ t('pricing.trust.cancelTitle') }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-[#4e483f]">
              {{ t('pricing.trust.cancelBody') }}
            </p>
          </article>
          <article class="p-5 bg-white border border-[#e4dcd2] rounded-3xl">
            <h3 class="text-xl">{{ t('pricing.trust.vatTitle') }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-[#4e483f]">
              <span data-testid="pricing-vat-note">{{ t('pricing.vatNote') }}</span>
              {{ t('pricing.b2bInvoices') }}
            </p>
          </article>
          <article class="p-5 bg-white border border-[#e4dcd2] rounded-3xl">
            <h3 class="text-xl">{{ t('pricing.trust.cardTitle') }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-[#4e483f]">
              {{ t('pricing.trust.cardBody') }}
            </p>
          </article>
        </div>
      </section>

      <section id="faq" class="mt-16" aria-labelledby="faq-heading">
        <h2 id="faq-heading" class="text-3xl sm:text-4xl">{{ t('pricing.faq.heading') }}</h2>
        <div class="mt-4 border-t border-[#ddd4c8]">
          <details
            v-for="item in faq"
            :key="item.q"
            class="border-b border-[#ddd4c8] group"
          >
            <summary
              class="flex items-center justify-between gap-4 py-4 font-medium cursor-pointer list-none"
            >
              <span>{{ item.q }}</span>
              <span aria-hidden="true" class="text-[#9a3d4a] group-open:rotate-45">+</span>
            </summary>
            <p class="pb-4 leading-relaxed text-[#4e483f]">{{ item.a }}</p>
          </details>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { breakEven, formatEuro, formatEuroGrouped, quoteTicket } from '~/utils/ticketFee'

type Role = 'organizer' | 'venue' | 'artist'
type Billing = 'monthly' | 'yearly'

const { t } = useI18n()

const role = ref<Role>('organizer')
const billing = ref<Billing>('monthly')
const ticketInput = ref('30')

useHead({
  title: t('pricing.metaTitle'),
  meta: [
    {
      name: 'description',
      content: t('pricing.metaDescription'),
    },
  ],
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Outfit:wght@400;500;600&display=swap',
    },
  ],
})

const roleOptions = computed(() => [
  { id: 'organizer' as Role, label: t('pricing.roleOrganizer') },
  { id: 'venue' as Role, label: t('pricing.roleVenue') },
  { id: 'artist' as Role, label: t('pricing.roleArtist') },
])

const roleLine = computed(() => {
  if (role.value === 'venue') return t('pricing.roleLineVenue')
  if (role.value === 'artist') return t('pricing.roleLineArtist')
  return t('pricing.roleLineOrganizer')
})

const billingLead = computed(() =>
  billing.value === 'yearly'
    ? t('pricing.billingYearlyLead')
    : t('pricing.billingMonthlyLead')
)

const yearly = computed(() => billing.value === 'yearly')

const plans = computed(() => [
  {
    id: 'free',
    name: t('pricing.plans.free.name'),
    badge: t('pricing.plans.free.badge'),
    support: '',
    price: t('pricing.plans.free.price'),
    cadence: '',
    yearlyNote: '',
    extra: '',
    audience: t('pricing.plans.free.audience'),
    bullets: [1, 2, 3, 4, 5].map((i) => t(`pricing.plans.free.b${i}`)),
    highlighted: false,
  },
  {
    id: 'pro',
    name: t('pricing.plans.pro.name'),
    badge: t('pricing.plans.pro.badge'),
    support: '',
    price: yearly.value
      ? t('pricing.plans.pro.priceYearly')
      : t('pricing.plans.pro.priceMonthly'),
    cadence: yearly.value
      ? t('pricing.plans.pro.perYear')
      : t('pricing.plans.pro.perMonth'),
    yearlyNote: yearly.value ? t('pricing.plans.pro.yearlyNote') : '',
    extra: '',
    audience: t('pricing.plans.pro.audience'),
    bullets: [1, 2, 3, 4, 5].map((i) => t(`pricing.plans.pro.b${i}`)),
    highlighted: role.value === 'organizer',
  },
  {
    id: 'venue',
    name: t('pricing.plans.venue.name'),
    badge: role.value === 'venue' ? t('pricing.plans.venue.badge') : '',
    support: role.value === 'venue' ? '' : t('pricing.plans.venue.support'),
    price: yearly.value
      ? t('pricing.plans.venue.priceYearly')
      : t('pricing.plans.venue.priceMonthly'),
    cadence: yearly.value
      ? t('pricing.plans.venue.perYear')
      : t('pricing.plans.venue.perMonth'),
    yearlyNote: yearly.value ? t('pricing.plans.venue.yearlyNote') : '',
    extra: t('pricing.plans.venue.trial'),
    audience: t('pricing.plans.venue.audience'),
    bullets: [1, 2, 3, 4].map((i) => t(`pricing.plans.venue.b${i}`)),
    highlighted: role.value === 'venue',
  },
  {
    id: 'creator',
    name: t('pricing.plans.creator.name'),
    badge: role.value === 'artist' ? t('pricing.plans.creator.badge') : '',
    support: role.value === 'artist' ? '' : t('pricing.plans.creator.support'),
    price: yearly.value
      ? t('pricing.plans.creator.priceYearly')
      : t('pricing.plans.creator.priceMonthly'),
    cadence: yearly.value
      ? t('pricing.plans.creator.perYear')
      : t('pricing.plans.creator.perMonth'),
    yearlyNote: yearly.value ? t('pricing.plans.creator.yearlyNote') : '',
    extra: '',
    audience: t('pricing.plans.creator.audience'),
    bullets: [1, 2].map((i) => t(`pricing.plans.creator.b${i}`)),
    highlighted: role.value === 'artist',
  },
])

const exampleA = computed(() => [
  {
    label: t('pricing.ticketing.rowPercent15'),
    standard: t('pricing.ticketing.a15pctS'),
    pro: t('pricing.ticketing.a15pctP'),
  },
  {
    label: t('pricing.ticketing.rowFixed'),
    standard: t('pricing.ticketing.a15fixS'),
    pro: t('pricing.ticketing.a15fixP'),
  },
  {
    label: t('pricing.ticketing.rowCharged'),
    standard: t('pricing.ticketing.a15feeS'),
    pro: t('pricing.ticketing.a15feeP'),
    strong: true,
  },
  {
    label: t('pricing.ticketing.rowSaved'),
    standard: t('pricing.ticketing.a15saved'),
    pro: '',
    strong: true,
  },
])

const exampleB = computed(() => [
  {
    label: t('pricing.ticketing.rowPercent30'),
    standard: t('pricing.ticketing.b30pctS'),
    pro: t('pricing.ticketing.b30pctP'),
  },
  {
    label: t('pricing.ticketing.rowFixed'),
    standard: t('pricing.ticketing.b30fixS'),
    pro: t('pricing.ticketing.b30fixP'),
  },
  {
    label: t('pricing.ticketing.rowCharged'),
    standard: t('pricing.ticketing.b30feeS'),
    pro: t('pricing.ticketing.b30feeP'),
    strong: true,
  },
  {
    label: t('pricing.ticketing.rowSaved'),
    standard: t('pricing.ticketing.b30saved'),
    pro: '',
    strong: true,
  },
])

const quote = computed(() => quoteTicket(ticketInput.value))

const ticketPriceLabel = computed(() => {
  if (quote.value.invalid) return t('pricing.calc.invalid')
  if (quote.value.freeEvent) return t('pricing.calc.freeEvent')
  return formatEuro(quote.value.price)
})

const feeStandardLabel = computed(() => {
  if (quote.value.invalid) return t('pricing.calc.invalid')
  return formatEuro(quote.value.standard)
})

const feeProLabel = computed(() => {
  if (quote.value.invalid) return t('pricing.calc.invalid')
  return formatEuro(quote.value.pro)
})

const savedLabel = computed(() => {
  if (quote.value.invalid) return t('pricing.calc.invalid')
  if (quote.value.freeEvent) return t('pricing.calc.savedFree')
  return t('pricing.calc.perTicket', { amount: formatEuro(quote.value.saved) })
})

const breakEvenLabel = computed(() => {
  if (quote.value.invalid) return t('pricing.calc.invalid')
  if (quote.value.freeEvent) return t('pricing.calc.savedFree')
  const even = breakEven(quote.value)
  if (!even) return t('pricing.calc.noSaving')
  const ticketsExact = Math.abs(even.tickets - Math.round(even.tickets)) < 1e-6
  if (ticketsExact) {
    return t('pricing.calc.breakEvenExact', {
      sales: formatEuroGrouped(even.sales),
      tickets: String(Math.round(even.tickets)),
    })
  }
  return t('pricing.calc.breakEvenAbout', {
    sales: formatEuroGrouped(even.sales),
    tickets: even.tickets.toFixed(2),
  })
})

const faq = computed(() => [
  { q: t('pricing.faq.q1'), a: t('pricing.faq.a1') },
  { q: t('pricing.faq.q2'), a: t('pricing.faq.a2') },
  { q: t('pricing.faq.q3'), a: t('pricing.faq.a3') },
  { q: t('pricing.faq.q4'), a: t('pricing.faq.a4') },
  { q: t('pricing.faq.q5'), a: t('pricing.faq.a5') },
  { q: t('pricing.faq.q6'), a: t('pricing.faq.a6') },
  { q: t('pricing.faq.q7'), a: t('pricing.faq.a7') },
  {
    q: t('pricing.faq.q8'),
    a: `${t('pricing.faq.a8Lead')} ${t('pricing.vatNote')} ${t('pricing.b2bInvoices')}`,
  },
  { q: t('pricing.faq.q9'), a: t('pricing.faq.a9') },
  { q: t('pricing.faq.q10'), a: t('pricing.faq.a10') },
  { q: t('pricing.faq.q11'), a: t('pricing.faq.a11') },
])
</script>

<style scoped>
.pricing {
  font-family: Outfit, 'Avenir Next', 'Segoe UI', sans-serif;
  background: #f3eee6;
  color: #1c1915;
}

.pricing :is(h1, h2, h3, h4) {
  font-family: Fraunces, Georgia, 'Times New Roman', serif;
  font-weight: 560;
}

.pricing summary::-webkit-details-marker {
  display: none;
}

.pricing label:focus-within span {
  outline: 2px solid #9a3d4a;
  outline-offset: 2px;
}
</style>
