<template>
  <section class="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-blue-950">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
    </div>
    
    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        
        <!-- Left Column - Content -->
        <div>
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-medium text-blue-700 dark:text-blue-300">24/7 Service Available</span>
          </div>
          
          <!-- Title -->
          <h1 class="text-5xl md:text-6xl font-bold mb-6">
            <span class="text-gray-900 dark:text-white">{{ content.greeting }}</span>
            <br>
            <span class="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {{ content.name }}
            </span>
          </h1>
          
          <!-- Subtitle -->
          <p class="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4">
            {{ content.subtitle }}
          </p>
          
          <!-- Description -->
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
            {{ content.description }}
          </p>
          
          <!-- Service Stats -->
          <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div class="text-3xl font-bold text-blue-600 dark:text-blue-400">500+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Systems Maintained</div>
            </div>
            <div class="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div class="text-3xl font-bold text-cyan-600 dark:text-cyan-400">99.9%</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
            <div class="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div class="text-3xl font-bold text-blue-600 dark:text-blue-400">24/7</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Support</div>
            </div>
          </div>
          
          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4">
            <UButton 
              size="xl" 
              class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              @click="navigateTo('/services')"
            >
              <UIcon name="i-heroicons-clipboard-document-check" class="w-5 h-5 mr-2" />
              {{ content.viewProjects }}
            </UButton>
            
            <UButton 
              variant="outline" 
              size="xl"
              class="border-2 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
              @click="navigateTo('/contact')"
            >
              <UIcon name="i-heroicons-calendar" class="w-5 h-5 mr-2" />
              {{ content.contact }}
            </UButton>
          </div>
        </div>
        
        <!-- Right Column - Visual -->
        <div class="relative hidden lg:block">
          <div class="relative">
            <!-- Main Card -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">System Status</h3>
                <span class="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                  All Systems Operational
                </span>
              </div>
              
              <!-- Status Items -->
              <div class="space-y-4">
                <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      <UIcon name="i-heroicons-bell" class="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">Fire Alarms</p>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Last checked: 2 hours ago</p>
                    </div>
                  </div>
                  <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                
                <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center">
                      <UIcon name="i-heroicons-shield-check" class="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">Sprinkler Systems</p>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Last checked: 1 day ago</p>
                    </div>
                  </div>
                  <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                
                <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      <UIcon name="i-heroicons-battery-100" class="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">Backup Power</p>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Battery: 100%</p>
                    </div>
                  </div>
                  <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              
              <!-- Next Service -->
              <div class="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p class="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">Next Scheduled Service</p>
                <p class="text-lg font-semibold text-blue-900 dark:text-blue-100">March 15, 2024 - 10:00 AM</p>
              </div>
            </div>
            
            <!-- Floating Elements -->
            <div class="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl opacity-20 blur-xl"></div>
            <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce">
      <UIcon name="i-heroicons-chevron-down" class="w-6 h-6" />
    </div>
  </section>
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