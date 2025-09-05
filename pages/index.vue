<!-- pages/index.vue -->
<template>
  <div class="min-h-screen">
    <Transition name="hero-fade" mode="out-in">
      <ClientOnly>
        <component
          :is="heroComponent"
          :key="`${currentOrg}-${currentLang}`"
          :lang="currentLang"
          :content="getCurrentContent.hero"
          :theme="getCurrentOrg.theme"
        />
      </ClientOnly>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
const { currentOrg, currentLang, getCurrentContent, getCurrentOrg } = useOrganization()

// Loader y error inline simples para el defineAsyncComponent
const LoadingHero = {
  template: `<div class="h-[60vh] flex items-center justify-center opacity-70">Loading…</div>`
}
const ErrorHero = {
  template: `<div class="h-[60vh] flex items-center justify-center text-center px-6">
    <div>
      <p class="text-xl font-semibold mb-2">Failed to load hero</p>
      <p class="opacity-70">Please try again.</p>
    </div>
  </div>`
}

// Declaramos async components (SSR-friendly) con estado de carga/errores
const HeroFiresparx = defineAsyncComponent({
  loader: () => import('~/components/hero/HeroSectionFiresparx.vue'),
  loadingComponent: LoadingHero,
  errorComponent: ErrorHero,
  delay: 100,
  suspensible: false,
})
const HeroESM = defineAsyncComponent({
  loader: () => import('~/components/hero/HeroSectionESM.vue'),
  loadingComponent: LoadingHero,
  errorComponent: ErrorHero,
  delay: 100,
  suspensible: false,
})
const HeroSystems = defineAsyncComponent({
  loader: () => import('~/components/hero/HeroSectionSystems.vue'),
  loadingComponent: LoadingHero,
  errorComponent: ErrorHero,
  delay: 100,
  suspensible: false,
})

const heroMap: Record<string, any> = {
  'firesparx': HeroFiresparx,
  'firesparx-esm': HeroESM,
  'firesparx-systems': HeroSystems,
}

// Elegimos el componente según la organización actual.
// Como es un async component real, Vue maneja el loading y remonta con el :key.
const heroComponent = computed(() => heroMap[currentOrg.value] ?? HeroFiresparx)
</script>

<style>
.hero-fade-enter-active, .hero-fade-leave-active { transition: all .25s ease-out; }
.hero-fade-enter-from { opacity: 0; transform: translateY(8px); }
.hero-fade-leave-to   { opacity: 0; transform: translateY(-8px); }
.hero-fade-enter-active *, .hero-fade-leave-active * { will-change: transform, opacity; }
</style>
