<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-app-primary/90 backdrop-blur-md border-b border-tech-200 dark:border-tech-800 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo with Organization Selector -->
        <div class="relative">
          <UButton 
            variant="ghost" 
            size="lg" 
            class="font-bold text-xl text-gray-900 dark:text-white hover:bg-tech-50 dark:hover:bg-tech-900/30" 
            @click="toggleOrgSelector"
          >
            <img 
              src="~/public/favicon.ico" 
              alt="Logo" 
              class="w-8 h-8 mr-2 object-contain"
            />
            <span class="">{{ getCurrentOrg.displayName }}</span>
            <UIcon name="i-heroicons-chevron-down" class="w-4 h-4 ml-2 transition-transform" :class="{ 'rotate-180': showOrgSelector }" />
          </UButton>
          
          <!-- Organization Selector Dropdown -->
          <div v-show="showOrgSelector" class="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
            <div class="p-2">
              <UButton
                v-for="org in organizations"
                :key="org.id"
                variant="ghost"
                size="sm"
                block
                justify="start"
                class="mb-1 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                :class="{ 'bg-electric-100 dark:bg-electric-900/30 text-electric-700 dark:text-electric-400': currentOrg === org.id }"
                @click="selectOrganization(org.id)"
              >
                {{ org.displayName }}
              </UButton>
            </div>
          </div>
        </div>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center space-x-1">
          <UButton
            v-for="item in navItems"
            :key="item.id"
            variant="ghost"
            size="sm"
            class="text-sm text-gray-700 dark:text-gray-300 hover:text-electric-600 dark:hover:text-electric-400 hover:bg-electric-50 dark:hover:bg-electric-900/20 transition-colors"
@click="navigateTo(item.route)"
            :class="{ 
              'bg-electric-100 dark:bg-electric-900/30 text-electric-700 dark:text-electric-400 shadow-sm': activeSection === item.id,
              'border border-electric-200 dark:border-electric-800': activeSection === item.id
            }"
          >
            {{ item.name }}
          </UButton>
        </div>

        <!-- Controls -->
        <div class="flex items-center space-x-2">
          <!-- Theme -->
          <UButton 
            variant="ghost" 
            size="sm" 
            square 
            @click="toggleTheme"
            class="text-gray-600 dark:text-gray-400 hover:text-energy-600 dark:hover:text-energy-400 hover:bg-energy-50 dark:hover:bg-energy-900/20"
          >
            <UIcon :name="isDark ? 'i-heroicons-sun' : 'i-heroicons-moon'" class="w-5 h-5" />
          </UButton>

          <!-- Mobile Menu -->
          <UButton 
            variant="ghost" 
            size="sm" 
            square 
            class="md:hidden text-gray-600 dark:text-gray-400 hover:text-tech-600 dark:hover:text-tech-400 hover:bg-tech-50 dark:hover:bg-tech-900/20" 
            @click="showMobile = !showMobile"
          >
            <UIcon :name="showMobile ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'" class="w-5 h-5" />
          </UButton>
        </div>
      </div>

      <!-- Mobile Nav -->
      <div v-show="showMobile" class="md:hidden pb-4 pt-2 border-t border-tech-200 dark:border-tech-700 bg-app-secondary/50">
        <UButton
          v-for="item in navItems"
          :key="item.id"
          variant="ghost"
          size="sm"
          block
          justify="start"
          class="text-gray-700 dark:text-gray-300 hover:text-electric-600 dark:hover:text-electric-400 hover:bg-electric-50 dark:hover:bg-electric-900/20 my-1"
@click="navigateTo(item.route); showMobile = false"
          :class="{ 
            'bg-electric-100 dark:bg-electric-900/30 text-electric-700 dark:text-electric-400': activeSection === item.id 
          }"
        >
          {{ item.name }}
        </UButton>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const isDark = ref(false)
const showMobile = ref(false)
const showOrgSelector = ref(false)

// Get current route for active navigation
const route = useRoute()
const router = useRouter()

// Computed for active section based on current route
const activeSection = computed(() => {
  const currentPath = route.path
  const activeItem = navItems.find(item => item.route === currentPath)
  return activeItem?.id || 'home'
})

const { organizations, currentOrg, getCurrentOrg, setOrganization, initFromStorage } = useOrganization()

// Items de navegación
const navItems = [
  { id: 'home', name: 'Home', route: '/' },
  { id: 'skills', name: 'Services', route: '/services' },
  { id: 'projects', name: 'Projects', route: '/projects' },
  { id: 'contact', name: 'Contact Us', route: '/contact' }
]

// Organization selector functions
const toggleOrgSelector = () => {
  showOrgSelector.value = !showOrgSelector.value
}

const selectOrganization = (orgId: string) => {
  setOrganization(orgId)
  showOrgSelector.value = false
  // NO debe tener router.go(0) ni ningún refresh
}

// Navigation function
const navigateTo = (route: string) => {
  router.push(route)
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

// Close organization selector when clicking outside
const handleClickOutside = (event: Event) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showOrgSelector.value = false
  }
}


onMounted(() => {
  // Initialize organization from storage
  initFromStorage()
  
  // Initialize theme
  const savedTheme = localStorage.getItem('theme')
  isDark.value = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', isDark.value)
  
  // Add click outside listener for organization selector
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  // Clean up event listeners
  document.removeEventListener('click', handleClickOutside)
})
</script>