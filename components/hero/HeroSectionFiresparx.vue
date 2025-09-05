```vue
<template>
  <!-- HERO -->
  <section class="min-h-[calc(100vh-75px)] pt-16 flex items-center justify-center relative overflow-hidden">
    <div class="absolute inset-0 " />
    <div class="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
      <div class="h-full w-full" style="background-image: radial-gradient(circle, #000 1px, transparent 1px); background-size: 30px 30px;" />
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        <span class="text-gray-900 dark:text-white">Safeguarding Lives and Assets</span>
        <br>
        <span class="bg-gradient-to-r from-my-red-500 to-orange-600 bg-clip-text text-transparent">with Expertise</span>
      </h1>

      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
        Firesparx is a leading provider of fire safety solutions in Melbourne, with over 25 years of experience in the industry. We are dedicated to providing high quality installation services and strive for excellence in everything we do.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <UButton
          size="xl"
          class="bg-my-red-500 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          @click="navigateTo('/services')"
        >
          Our Services
          <UIcon name="i-heroicons-arrow-right" class="w-5 h-5 ml-2" />
        </UButton>

        <UButton
          variant="outline"
          size="xl"
          class="border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
          @click="navigateTo('/contact')"
        >
          Get a Free Quote
        </UButton>
      </div>
    </div>

    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce">
      <UIcon name="i-heroicons-chevron-down" class="w-6 h-6" />
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- TESTIMONIAL -->
  <section class="  py-20 sm:py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8  ">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="order-2 md:order-1">
          <img
            class="rounded-xl shadow-xl w-full h-auto object-cover"
            src="../../public/assets/ecotech.jpeg"
            alt="Ecotech Office Building"
          >
        </div>
        <figure class="order-1 md:order-2">
          <blockquote class="text-lg sm:text-xl font-medium text-gray-800 dark:text-gray-200">
            <p>“My business has been involved with Johnny and his Firesparx team for the past 2 years and I can assure that few other contractors in the space can offer the “one stop solution” that are readily available twenty-four seven (24/7)... The Firesparx team have all links in the chain for essential Fire services covered.”</p>
          </blockquote>
          <figcaption class="mt-6">
            <div class="font-semibold text-gray-900 dark:text-white">Ecotech Team</div>
            <div class="text-gray-600 dark:text-gray-400">Satisfied Client</div>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <!-- SERVICES -->
  <section class=" py-20 sm:py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Services</h2>
      <p class="text-lg text-gray-600 dark:text-gray-400 mb-12">Here is what we can do for you.</p>

      <!-- 2x2 GRID -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <!-- Fire Alarms -->
        <NuxtLink
          to="/services"
          class="group block p-10 min-h-[220px] bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div class="w-20 h-20 bg-my-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto transition-transform duration-300 group-hover:scale-110">
            <UIcon name="i-heroicons-bell-alert-solid" class="w-10 h-10 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 text-xl">Fire Alarms</h3>
        </NuxtLink>

        <!-- Smoke Detection -->
        <NuxtLink
          to="/services"
          class="group block p-10 min-h-[220px] bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div class="w-20 h-20 bg-my-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto transition-transform duration-300 group-hover:scale-110">
            <UIcon name="i-heroicons-fire-solid" class="w-10 h-10 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 text-xl">Smoke Detection</h3>
        </NuxtLink>

        <!-- Gas Protection -->
        <NuxtLink
          to="/services"
          class="group block p-10 min-h-[220px] bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div class="w-20 h-20 bg-my-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto transition-transform duration-300 group-hover:scale-110">
            <UIcon name="i-heroicons-shield-exclamation-solid" class="w-10 h-10 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 text-xl">Gas Protection</h3>
        </NuxtLink>

        <!-- Equipment Lifecycle -->
        <NuxtLink
          to="/services"
          class="group block p-10 min-h-[220px] bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div class="w-20 h-20 bg-my-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto transition-transform duration-300 group-hover:scale-110">
            <UIcon name="i-carbon:ibm-engineering-lifecycle-mgmt" class="w-10 h-10 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 text-xl">Equipment Lifecycle</h3>
        </NuxtLink>
      </div>

      <!-- Much More centrado abajo -->
      <div class="mt-10 flex justify-center">
        <NuxtLink
          to="/services"
          class="group block p-10 min-h-[220px] w-full sm:w-1/2 bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:border-red-500 dark:hover:border-red-600 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div class="w-20 h-20 bg-my-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto transition-transform duration-300 group-hover:scale-110">
            <UIcon name="i-heroicons-plus-circle-solid" class="w-10 h-10 text-my-red-600 dark:text-red-400" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 text-xl">Much More</h3>
        </NuxtLink>
      </div>
    </div>
  </section>

  <div class="h-0.5 w-100 m-auto bg-my-red-500"></div>

  <ContactSection></ContactSection>
</template>

<script setup lang="ts">
const router = useRouter()

interface Props {
  lang?: string
  content?: any
  theme?: any
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'en'
})

const navigateTo = (route: string) => {
  router.push(route)
}
</script>

<style scoped>
@keyframes bounce {
  0%, 100% { transform: translateY(0) translateX(-50%); }
  50% { transform: translateY(-10px) translateX(-50%); }
}
.animate-bounce { animation: bounce 2s ease-in-out infinite; }
</style>
```
