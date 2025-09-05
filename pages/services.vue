<!-- pages/services.vue (o donde corresponda) -->
<template>
  <div>
    <Transition name="section-fade" mode="out-in">
      <ClientOnly>
        <component
          :is="servicesComponent"
          :key="`${currentOrg}-${currentLang}`"
          :lang="currentLang"
          :content="getCurrentContent.services"
          :theme="getCurrentOrg.theme"
        />
      </ClientOnly>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
const { currentOrg, currentLang, getCurrentContent, getCurrentOrg } = useOrganization()

const LoadingServices = {
  template: `<div class="h-[40vh] flex items-center justify-center opacity-70">Loading…</div>`
}
const ErrorServices = {
  template: `<div class="h-[40vh] flex items-center justify-center text-center px-6">
    <div>
      <p class="text-xl font-semibold mb-2">Failed to load services</p>
      <p class="opacity-70">Please try again.</p>
    </div>
  </div>`
}

const ServicesFiresparx = defineAsyncComponent({
  loader: () => import('~/components/services/ServicesSectionFiresparx.vue'),
  loadingComponent: LoadingServices,
  errorComponent: ErrorServices,
  delay: 100,
  suspensible: false,
})
const ServicesESM = defineAsyncComponent({
  loader: () => import('~/components/services/ServicesSectionESM.vue'),
  loadingComponent: LoadingServices,
  errorComponent: ErrorServices,
  delay: 100,
  suspensible: false,
})
const ServicesSystems = defineAsyncComponent({

  loader: () => import('~/components/services/ServicesSectionSystem.vue'),
  loadingComponent: LoadingServices,
  errorComponent: ErrorServices,
  delay: 100,
  suspensible: false,
})

const map: Record<string, any> = {
  'firesparx':         ServicesFiresparx,
  'firesparx-esm':     ServicesESM,
  'firesparx-systems': ServicesSystems,
}

const servicesComponent = computed(() => map[currentOrg.value] ?? ServicesFiresparx)
</script>

<style>
.section-fade-enter-active, .section-fade-leave-active { transition: all .25s ease-out; }
.section-fade-enter-from { opacity: 0; transform: translateY(8px); }
.section-fade-leave-to   { opacity: 0; transform: translateY(-8px); }
.section-fade-enter-active *, .section-fade-leave-active * { will-change: transform, opacity; }
</style>
