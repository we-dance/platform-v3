<template>
  <div class="mt-3 text-sm">
    <div class="hidden grid-cols-[1.3fr_1fr_1fr] gap-3 pb-2 border-b border-[#ddd4c8] md:grid">
      <span></span>
      <span class="font-medium">{{ t('pricing.ticketing.colStandard') }}</span>
      <span class="font-medium">{{ t('pricing.ticketing.colPro') }}</span>
    </div>
    <div
      v-for="row in rows"
      :key="row.label"
      class="py-3 border-b border-[#eee6dc] md:grid md:grid-cols-[1.3fr_1fr_1fr] md:gap-3 md:items-baseline"
    >
      <p :class="row.strong ? 'font-medium' : ''">{{ row.label }}</p>
      <p class="flex justify-between gap-3 mt-2 md:mt-0" :class="row.pro ? '' : 'md:col-span-2'">
        <span v-if="row.pro" class="text-[#6b645b] md:hidden">
          {{ t('pricing.ticketing.colStandard') }}
        </span>
        <span class="tabular-nums" :class="row.strong ? 'font-semibold' : ''">
          {{ row.standard }}
        </span>
      </p>
      <p v-if="row.pro" class="flex justify-between gap-3 mt-1 md:mt-0">
        <span class="text-[#6b645b] md:hidden">{{ t('pricing.ticketing.colPro') }}</span>
        <span class="tabular-nums" :class="row.strong ? 'font-semibold' : ''">{{ row.pro }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

defineProps({
  rows: {
    type: Array,
    required: true,
  },
})

const { t } = useI18n()
</script>
