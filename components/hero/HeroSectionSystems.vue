<template>
  <section class="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-purple-950 via-purple-900 to-pink-950 text-white overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0">
      <!-- Gradient Orbs -->
      <div class="absolute top-20 left-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      
      <!-- Tech Grid -->
      <div class="absolute inset-0 opacity-20">
        <div class="h-full w-full" style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-20">
      <div class="text-center max-w-4xl mx-auto">
        
        <!-- Tech Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
          <div class="relative flex h-3 w-3">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
          </div>
          <span class="text-sm font-medium">Next-Gen IoT Technology</span>
        </div>
        
        <!-- Title -->
        <h1 class="text-5xl md:text-7xl font-bold mb-6">
          <span class="block mb-2">{{ content.greeting }}</span>
          <span class="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            {{ content.name }}
          </span>
        </h1>
        
        <!-- Subtitle -->
        <p class="text-xl md:text-2xl text-purple-100 mb-4 max-w-3xl mx-auto">
          {{ content.subtitle }}
        </p>
        
        <!-- Description -->
        <p class="text-lg text-purple-200 mb-12 max-w-2xl mx-auto">
          {{ content.description }}
        </p>
        
        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <UButton 
            size="xl" 
            class="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            @click="navigateTo('/products')"
          >
            <UIcon name="i-heroicons-cube" class="w-5 h-5 mr-2" />
            {{ content.viewProjects }}
          </UButton>
          
          <UButton 
            variant="outline" 
            size="xl"
            class="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-4 rounded-xl transition-all duration-300"
            @click="navigateTo('/contact')"
          >
            <UIcon name="i-heroicons-play" class="w-5 h-5 mr-2" />
            {{ content.contact }}
          </UButton>
        </div>
        
        <!-- Tech Features -->
        <div class="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <!-- Feature 1 -->
          <div class="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-wifi" class="w-6 h-6 text-white" />
            </div>
            <h3 class="font-semibold mb-2">Wireless</h3>
            <p class="text-sm text-purple-200">No cables required</p>
          </div>
          
          <!-- Feature 2 -->
          <div class="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-cpu-chip" class="w-6 h-6 text-white" />
            </div>
            <h3 class="font-semibold mb-2">AI Powered</h3>
            <p class="text-sm text-purple-200">Smart detection</p>
          </div>
          
          <!-- Feature 3 -->
          <div class="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-cloud" class="w-6 h-6 text-white" />
            </div>
            <h3 class="font-semibold mb-2">Cloud Platform</h3>
            <p class="text-sm text-purple-200">Real-time monitoring</p>
          </div>
          
          <!-- Feature 4 -->
          <div class="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-battery-100" class="w-6 h-6 text-white" />
            </div>
            <h3 class="font-semibold mb-2">10 Year Battery</h3>
            <p class="text-sm text-purple-200">Low maintenance</p>
          </div>
        </div>
        
        <!-- Live Demo -->
        <div class="mt-16 relative">
          <div class="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h3 class="text-xl font-semibold mb-4">Live Sensor Network</h3>
            <div class="grid grid-cols-5 gap-4">
              {/* Sensor indicators */}
              <div v-for="i in 10" :key="i" class="relative">
                <div 
                  class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mx-auto"
                  :class="{ 'animate-pulse': i % 3 === 0 }"
                >
                  <UIcon name="i-heroicons-signal" class="w-6 h-6 text-white" />
                </div>
                <div class="text-xs text-center mt-2 text-purple-300">Sensor {{ i }}</div>
              </div>
            </div>
            <div class="mt-6 flex items-center justify-center gap-4 text-sm">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                <span class="text-purple-200">Online</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span class="text-purple-200">Alert</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span class="text-purple-200">Offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Floating Tech Elements -->
    <div class="absolute top-1/4 left-10 text-purple-400/30 animate-float">
      <UIcon name="i-heroicons-cpu-chip" class="w-16 h-16" />
    </div>
    <div class="absolute bottom-1/4 right-10 text-pink-400/30 animate-float" style="animation-delay: 1.5s">
      <UIcon name="i-heroicons-wifi" class="w-20 h-20" />
    </div>
    
    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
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

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(10deg); }
}

@keyframes gradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.animate-bounce { animation: bounce 2s ease-in-out infinite; }
.animate-float { animation: float 4s ease-in-out infinite; }
.animate-gradient { 
  background-size: 200% 200%;
  animation: gradient 3s ease infinite;
}
</style>