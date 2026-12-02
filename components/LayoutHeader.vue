<template>
  <div
    class="flex flex-wrap items-center justify-between w-full gap-3 p-4 text-white bg-blue-500"
  >
    <div class="flex items-center gap-4">
      <div>{{ $t('Hello') }}</div>
      <NuxtLink to="/pricing" class="font-medium underline">
        {{ $t('pricing.nav') }}
      </NuxtLink>
    </div>
    <LanguageSelector />
  </div>
</template>
