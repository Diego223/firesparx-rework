<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-app-primary/90 backdrop-blur-md border-b border-tech-200 dark:border-tech-800 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <UButton variant="ghost" size="lg" class="font-bold text-xl text-gray-900 dark:text-white hover:bg-tech-50 dark:hover:bg-tech-900/30" @click="$router.push('/')">
          <img 
            src="~/public/assets/MyLogo.png" 
            alt="Logo" 
            class="w-8 h-8 mr-2 object-contain"
          />
          <span class="text-icon-gradient">{{ t.brand }}</span>
        </UButton>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center space-x-1">
          <UButton
            v-for="item in navItems"
            :key="item.id"
            variant="ghost"
            size="sm"
            class="text-sm text-gray-700 dark:text-gray-300 hover:text-electric-600 dark:hover:text-electric-400 hover:bg-electric-50 dark:hover:bg-electric-900/20 transition-colors"
            @click="scrollTo(item.id)"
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
          <!-- Language (alternativa simple) -->
          <UButton 
            variant="ghost" 
            size="sm" 
            @click="toggleLanguage"
            class="text-gray-600 dark:text-gray-400 hover:text-mystic-600 dark:hover:text-mystic-400 hover:bg-mystic-50 dark:hover:bg-mystic-900/20"
          >
            <UIcon name="i-heroicons-language" class="w-5 h-5" />
            <span class="ml-1 text-sm font-medium">{{ lang.toUpperCase() }}</span>
          </UButton>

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
          @click="scrollTo(item.id); showMobile = false"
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
type Lang = 'es' | 'en'
const lang = ref<Lang>('es')
const activeSection = ref('home') // Cambiado de 'active' a 'activeSection' para mayor claridad
const showMobile = ref(false)

// Traducciones solo para la navbar
const translations: Record<Lang, { 
  brand: string; 
  home: string; 
  about: string; 
  skills: string; 
  projects: string; 
  experience: string; 
  contact: string; 
}> = {
  es: { 
    brand: 'Portfolio', 
    home: 'Inicio', 
    about: 'Sobre Mí', 
    skills: 'Habilidades', 
    projects: 'Proyectos', 
    experience: 'Experiencia', 
    contact: 'Contacto' 
  },
  en: { 
    brand: 'Portfolio', 
    home: 'Home', 
    about: 'About Me', 
    skills: 'Skills', 
    projects: 'Projects', 
    experience: 'Experience', 
    contact: 'Contact' 
  }
}

const t = computed(() => translations[lang.value])

const navItems = computed(() => [
  { id: 'home', name: t.value.home },
  { id: 'about', name: t.value.about },
  { id: 'skills', name: t.value.skills },
  { id: 'projects', name: t.value.projects },
  { id: 'experience', name: t.value.experience },
  { id: 'contact', name: t.value.contact }
])

// Función para detectar qué sección está siendo vista
const detectActiveSection = () => {
  const sections = navItems.value.map(item => item.id)
  const navbarHeight = 80 // Altura de la navbar + un poco más para mejor UX
  
  // Obtener la posición de scroll actual
  const scrollPosition = window.scrollY + navbarHeight
  
  // Encontrar la sección activa
  let currentSection = sections[0] // Por defecto, la primera sección
  
  for (const sectionId of sections) {
    const element = document.getElementById(sectionId)
    if (element) {
      const elementTop = element.offsetTop
      const elementBottom = elementTop + element.offsetHeight
      
      // Si el scroll está dentro de esta sección
      if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
        currentSection = sectionId
        break
      }
    }
  }
  
  // Caso especial para la última sección
  const lastSection = sections[sections.length - 1]
  const lastElement = document.getElementById(lastSection)
  if (lastElement) {
    const lastElementTop = lastElement.offsetTop
    if (scrollPosition >= lastElementTop) {
      currentSection = lastSection
    }
  }
  
  activeSection.value = currentSection
}

// Función para alternar idioma (más simple)
const toggleLanguage = () => {
  const newLang = lang.value === 'es' ? 'en' : 'es'
  lang.value = newLang
  localStorage.setItem('lang', newLang)
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const scrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const navHeight = 64 // Altura de la navbar
    const elementPosition = element.offsetTop - navHeight
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    })
  }
}

// Throttle function para optimizar el rendimiento del scroll
const throttle = (func: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout | null = null
  let lastExecTime = 0
  
  return function (this: any, ...args: any[]) {
    const currentTime = Date.now()
    
    if (currentTime - lastExecTime > delay) {
      func.apply(this, args)
      lastExecTime = currentTime
    } else {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func.apply(this, args)
        lastExecTime = Date.now()
      }, delay - (currentTime - lastExecTime))
    }
  }
}

// Crear una versión throttled de la función de detección
const throttledDetectActiveSection = throttle(detectActiveSection, 100)

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  isDark.value = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', isDark.value)
  
  // Cargar idioma guardado o detectar idioma del navegador
  const savedLang = localStorage.getItem('lang')
  const browserLang = navigator.language.startsWith('es') ? 'es' : 'en'
  lang.value = (savedLang === 'es' || savedLang === 'en') ? savedLang : browserLang
  
  // Detectar la sección activa inicial
  nextTick(() => {
    detectActiveSection()
  })
  
  // Agregar listener para el scroll
  window.addEventListener('scroll', throttledDetectActiveSection)
  
  // También detectar cuando la página se redimensiona
  window.addEventListener('resize', throttledDetectActiveSection)
})

onUnmounted(() => {
  // Limpiar los event listeners
  window.removeEventListener('scroll', throttledDetectActiveSection)
  window.removeEventListener('resize', throttledDetectActiveSection)
})
</script>