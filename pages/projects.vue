<template>
  <div>
    <Transition name="section-fade" mode="out-in">
      <ClientOnly>
        <component
          :is="projectsComponent"
          :key="`${currentOrg}-${currentLang}`"
          :lang="currentLang"
          :content="getCurrentContent.projects"
          :theme="getCurrentOrg.theme"
        />
      </ClientOnly>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
const { currentOrg, currentLang, getCurrentContent, getCurrentOrg } = useOrganization()

const Loading = {
  template: `<div class="h-[40vh] flex items-center justify-center opacity-70">Loading…</div>`
}
const ErrorC = {
  template: `<div class="h-[40vh] flex items-center justify-center text-center px-6">
    <div><p class="text-xl font-semibold mb-2">Failed to load projects</p><p class="opacity-70">Please try again.</p></div>
  </div>`
}

const ProjectsFiresparx = defineAsyncComponent({
  loader: () => import('../components/projects/ProjectsSectionFiresparx.vue'),
  loadingComponent: Loading, errorComponent: ErrorC, delay: 100, suspensible: false
})
const ProjectsESM = defineAsyncComponent({
  loader: () => import('../components/projects/ProjectsSectionESM.vue'),
  loadingComponent: Loading, errorComponent: ErrorC, delay: 100, suspensible: false
})
const ProjectsSystems = defineAsyncComponent({
  loader: () => import('../components/projects/ProjectsSectionSystems.vue'),
  loadingComponent: Loading, errorComponent: ErrorC, delay: 100, suspensible: false
})

const map: Record<string, any> = {
  'firesparx': ProjectsFiresparx,
  'firesparx-esm': ProjectsESM,
  'firesparx-systems': ProjectsSystems,
}

const projectsComponent = computed(() => map[currentOrg.value] ?? ProjectsFiresparx)
</script>

<style>
.section-fade-enter-active, .section-fade-leave-active { transition: all .25s ease-out; }
.section-fade-enter-from { opacity: 0; transform: translateY(8px); }
.section-fade-leave-to   { opacity: 0; transform: translateY(-8px); }
.section-fade-enter-active *, .section-fade-leave-active * { will-change: transform, opacity; }
</style>
