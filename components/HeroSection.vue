<template>
  <section id="home" class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
    <!-- Parallax Background Layers -->
    
    <!-- Capa 1: Fondo base con gradiente animado -->
    <div 
      class="absolute inset-0 bg-gradient-to-br from-app-primary via-tech-50 to-electric-50 dark:from-app-primary dark:via-tech-900/20 dark:to-electric-900/20"
      :style="{ transform: `translateY(${parallaxOffset * 0.1}px)` }"
    ></div>
    
    <!-- Capa 2: Formas geométricas grandes (velocidad lenta) -->
    <div 
      class="absolute inset-0 pointer-events-none"
      :style="{ transform: `translateY(${parallaxOffset * 0.2}px)` }"
    >
      <!-- Círculo grande -->
      <div class="absolute top-20 right-10 w-96 h-96 rounded-full bg-gradient-to-br from-electric-400/10 to-purple-500/10 dark:from-electric-400/5 dark:to-purple-500/5 blur-3xl animate-float-slow"></div>
      
      <!-- Triángulo -->
      <div class="absolute bottom-32 left-16 w-72 h-72 bg-gradient-to-r from-blue-400/8 to-cyan-400/8 dark:from-blue-400/4 dark:to-cyan-400/4 transform rotate-45 blur-2xl animate-spin-slow"></div>
      
      <!-- Hexágono -->
      <div class="absolute top-1/3 left-1/4 w-48 h-48 bg-gradient-to-tr from-green-400/10 to-emerald-500/10 dark:from-green-400/5 dark:to-emerald-500/5 transform rotate-12 blur-xl animate-pulse-slow hexagon"></div>
    </div>
    
    <!-- Capa 3: Elementos medianos (velocidad media) -->
    <div 
      class="absolute inset-0 pointer-events-none"
      :style="{ transform: `translateY(${parallaxOffset * 0.4}px)` }"
    >
      <!-- Ondas flotantes -->
      <div class="absolute top-1/4 right-1/3 w-64 h-32 opacity-20 dark:opacity-10">
        <svg viewBox="0 0 200 100" class="w-full h-full animate-wave">
          <path d="M0,50 Q50,20 100,50 T200,50 L200,100 L0,100 Z" fill="url(#waveGradient)" />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      <!-- Cuadrados rotativos -->
      <div class="absolute bottom-1/3 right-20 grid grid-cols-2 gap-4">
        <div class="w-8 h-8 bg-electric-400/20 dark:bg-electric-400/10 rotate-45 animate-spin-reverse"></div>
        <div class="w-8 h-8 bg-purple-400/20 dark:bg-purple-400/10 rotate-45 animate-spin-slow"></div>
        <div class="w-8 h-8 bg-blue-400/20 dark:bg-blue-400/10 rotate-45 animate-spin-reverse"></div>
        <div class="w-8 h-8 bg-green-400/20 dark:bg-green-400/10 rotate-45 animate-spin-slow"></div>
      </div>
    </div>
    
    <!-- Capa 4: Partículas pequeñas (velocidad rápida) -->
    <div 
      class="absolute inset-0 pointer-events-none"
      :style="{ transform: `translateY(${parallaxOffset * 0.6}px)` }"
    >
      <!-- Partículas flotantes -->
      <div 
        v-for="n in 25" 
        :key="`particle-${n}`"
        class="absolute w-2 h-2 rounded-full animate-float-particle"
        :class="[
          n % 4 === 0 ? 'bg-electric-400/30 dark:bg-electric-400/20' : '',
          n % 4 === 1 ? 'bg-purple-400/30 dark:bg-purple-400/20' : '',
          n % 4 === 2 ? 'bg-blue-400/30 dark:bg-blue-400/20' : '',
          n % 4 === 3 ? 'bg-green-400/30 dark:bg-green-400/20' : ''
        ]"
        :style="{
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          animationDelay: Math.random() * 5 + 's',
          animationDuration: (3 + Math.random() * 4) + 's'
        }"
      ></div>
    </div>
    
    <!-- Capa 5: Elementos glassmorphism (velocidad muy rápida) -->
    <div 
      class="absolute inset-0 pointer-events-none"
      :style="{ transform: `translateY(${parallaxOffset * 0.8}px)` }"
    >
      <!-- Cards flotantes con glassmorphism -->
      <div class="absolute top-1/4 left-10 w-32 h-20 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-lg border border-white/20 dark:border-white/10 animate-float-card shadow-xl"></div>
      
      <div class="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full border border-white/20 dark:border-white/10 animate-float-card-reverse shadow-xl"></div>
      
      <div class="absolute top-1/2 right-10 w-20 h-32 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-lg border border-white/20 dark:border-white/10 animate-float-card shadow-xl"></div>
    </div>
    
    <!-- Capa 6: Líneas conectoras animadas -->
    <div 
      class="absolute inset-0 pointer-events-none"
      :style="{ transform: `translateY(${parallaxOffset * 0.3}px)` }"
    >
      <svg class="w-full h-full opacity-20 dark:opacity-10">
        <!-- Líneas animadas -->
        <line x1="10%" y1="20%" x2="40%" y2="80%" stroke="url(#lineGradient1)" stroke-width="1" class="animate-draw-line" />
        <line x1="60%" y1="30%" x2="90%" y2="70%" stroke="url(#lineGradient2)" stroke-width="1" class="animate-draw-line" style="animation-delay: 1s" />
        <line x1="20%" y1="60%" x2="70%" y2="20%" stroke="url(#lineGradient3)" stroke-width="1" class="animate-draw-line" style="animation-delay: 2s" />
        
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#10B981;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#3B82F6;stop-opacity:0" />
          </linearGradient>
          <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#F59E0B;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#EF4444;stop-opacity:0" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Contenido principal (sin parallax) -->
    <div class="relative z-10 text-center px-4 max-w-4xl mx-auto flex-1 flex flex-col justify-center">
      <!-- Main heading con efecto de aparición -->
      <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in-up">
        {{ t.greeting }} <span class="text-icon-gradient animate-gradient-shift">{{ t.name }}</span>
      </h1>
      
      <!-- Subtitle -->
      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 animate-fade-in-up" style="animation-delay: 0.2s">
        {{ t.subtitle }}
      </p>
      
      <!-- Description -->
      <p class="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto animate-fade-in-up" style="animation-delay: 0.4s">
        {{ t.description }}
      </p>
      
      <!-- Action buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style="animation-delay: 0.6s">
        <UButton 
          size="lg" 
          class="bg-electric-600 hover:bg-electric-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-electric-500/25"
          @click="scrollToSection('projects')"
        >
          <UIcon name="i-heroicons-rocket-launch" class="w-5 h-5 mr-2" />
          {{ t.viewProjects }}
        </UButton>
        
        <UButton 
          variant="outline" 
          size="lg"
          class="border-electric-600 text-electric-600 hover:bg-electric-600 hover:text-white dark:border-electric-400 dark:text-electric-400 dark:hover:bg-electric-500 transition-all duration-300 backdrop-blur-sm"
          @click="scrollToSection('contact')"
        >
          <UIcon name="i-heroicons-envelope" class="w-5 h-5 mr-2" />
          {{ t.contact }}
        </UButton>
      </div>
      
      <!-- Social links -->
      <div class="flex justify-center space-x-6 mt-8 animate-fade-in-up" style="animation-delay: 0.8s">
        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          @click="openLink('https://www.linkedin.com/in/diego-crespo-b06592214/')"
        >
          <UIcon name="i-simple-icons-linkedin" class="w-6 h-6" />
        </UButton>
        
        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          @click="openEmail()"
        >
          <UIcon name="i-heroicons-envelope" class="w-6 h-6" />
        </UButton>

        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          @click="openLink('https://github.com/Diego223')"
        >
          <UIcon name="i-simple-icons-github" class="w-6 h-6" />
        </UButton>
      </div>
    </div>

    <!-- Scroll Indicator corregido -->
    <div 
      class="scroll-indicator absolute bottom-8 left-1/2 flex flex-col items-center animate-bounce cursor-pointer group z-10" 
      @click="scrollToNextSection"
      :style="{ 
        transform: `translate(-50%, ${parallaxOffset * 0.05}px)`,
        left: '50%'
      }"
    >
      <!-- Mouse Icon -->
      <div class="w-6 h-10 border-2 border-gray-400 dark:border-gray-300 rounded-full relative mb-2 group-hover:border-electric-600 dark:group-hover:border-electric-400 transition-all duration-300 backdrop-blur-sm bg-white/10 dark:bg-white/5">
        <!-- Scroll wheel -->
        <div class="w-1 h-2 bg-gray-400 dark:bg-gray-300 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 group-hover:bg-electric-600 dark:group-hover:bg-electric-400 transition-colors duration-300 animate-scroll-wheel"></div>
      </div>
      
      <!-- Scroll text -->
      <span class="text-xs text-gray-400 dark:text-gray-300 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors duration-300 font-medium">
        {{ t.scrollDown }}
      </span>
      
      <!-- Arrow -->
      <UIcon name="i-heroicons-chevron-down" class="w-4 h-4 text-gray-400 dark:text-gray-300 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors duration-300 mt-1 animate-bounce-arrow" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

// Props para recibir el idioma desde el componente padre
interface Props {
  lang?: string
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'es'
})

// Traducciones del Hero
const translations = {
  es: {
    greeting: 'Hola, soy',
    name: 'Diego Crespo',
    subtitle: 'Ingeniero de Software & Desarrollador Full Stack',
    description: 'Apasionado por crear experiencias digitales excepcionales y soluciones innovadoras que marquen la diferencia.',
    viewProjects: 'Ver Proyectos',
    contact: 'Contactar',
    scrollDown: 'Scroll'
  },
  en: {
    greeting: 'Hello, I\'m',
    name: 'Diego Crespo',
    subtitle: 'Software Engineer & Full Stack Developer',
    description: 'Passionate about creating exceptional digital experiences and innovative solutions that make a difference.',
    viewProjects: 'View Projects',
    contact: 'Contact Me',
    scrollDown: 'Scroll'
  }
}

// Estado del parallax
const parallaxOffset = ref(0)

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

// Función para el efecto parallax
const handleScroll = () => {
  if (typeof window !== 'undefined') {
    parallaxOffset.value = window.pageYOffset
  }
}

// Función para scroll suave a secciones
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const navHeight = 64 // Altura de la navbar
    const elementPosition = element.offsetTop - navHeight
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    })
  }
}

// Función para scroll a la siguiente sección (automática)
const scrollToNextSection = () => {
  // Primero intenta buscar las secciones comunes
  const possibleSections = ['about', 'projects', 'services', 'portfolio', 'skills']
  
  for (const sectionId of possibleSections) {
    const element = document.getElementById(sectionId)
    if (element) {
      scrollToSection(sectionId)
      return
    }
  }
  
  // Si no encuentra ninguna sección específica, busca la primera sección después del hero
  const allSections = document.querySelectorAll('section:not(#home)')
  if (allSections.length > 0) {
    const firstSection = allSections[0] as HTMLElement
    if (firstSection.id) {
      scrollToSection(firstSection.id)
    } else {
      // Si no tiene ID, scroll directo
      const navHeight = 64
      const elementPosition = firstSection.offsetTop - navHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  } else {
    // Fallback: scroll una altura de viewport
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    })
  }
}

// Función para abrir links externos
const openLink = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

// Función para abrir email
const openEmail = () => {
  window.location.href = 'mailto:diegocrespo34@gmail.com'
}

// Lifecycle hooks
onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll, { passive: true })
    // Llamar una vez para establecer la posición inicial
    handleScroll()
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
/* Scroll Indicator - Centrado perfecto */
.scroll-indicator {
  transform-origin: center;
  will-change: transform;
}

/* Animaciones de scroll existentes */
@keyframes scroll-wheel {
  0% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateX(-50%) translateY(8px);
    opacity: 0.5;
  }
  100% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}

@keyframes bounce-arrow {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-4px);
  }
  60% {
    transform: translateY(-2px);
  }
}

/* Nuevas animaciones para parallax */
@keyframes float-slow {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes spin-reverse {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

@keyframes float-particle {
  0%, 100% {
    transform: translateY(0) translateX(0);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-15px) translateX(10px);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-30px) translateX(-5px);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-15px) translateX(-15px);
    opacity: 0.9;
  }
}

@keyframes float-card {
  0%, 100% {
    transform: translateY(0) rotateX(0);
  }
  50% {
    transform: translateY(-15px) rotateX(5deg);
  }
}

@keyframes float-card-reverse {
  0%, 100% {
    transform: translateY(0) rotateY(0);
  }
  50% {
    transform: translateY(15px) rotateY(-5deg);
  }
}

@keyframes wave {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(10px);
  }
}

@keyframes draw-line {
  0% {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
  }
  100% {
    stroke-dasharray: 1000;
    stroke-dashoffset: 0;
  }
}

@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

/* Clases de animación */
.animate-scroll-wheel {
  animation: scroll-wheel 2s ease-in-out infinite;
}

.animate-bounce-arrow {
  animation: bounce-arrow 2s ease-in-out infinite;
  animation-delay: 0.5s;
}

.animate-float-slow {
  animation: float-slow 8s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animate-spin-reverse {
  animation: spin-reverse 15s linear infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-float-particle {
  animation: float-particle 6s ease-in-out infinite;
}

.animate-float-card {
  animation: float-card 5s ease-in-out infinite;
}

.animate-float-card-reverse {
  animation: float-card-reverse 7s ease-in-out infinite;
}

.animate-wave {
  animation: wave 3s ease-in-out infinite;
}

.animate-draw-line {
  animation: draw-line 4s ease-in-out infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 1s ease-out forwards;
  opacity: 0;
}

.animate-gradient-shift {
  background: linear-gradient(-45deg, #3B82F6, #8B5CF6, #10B981, #F59E0B);
  background-size: 400% 400%;
  animation: gradient-shift 3s ease infinite;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

/* Forma hexagonal */
.hexagon {
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
}

/* Efecto hover para el indicador de scroll */
.scroll-indicator:hover {
  transform: translate(-50%, 0) scale(1.1) !important;
  transition: transform 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .scroll-indicator {
    bottom: 1.5rem;
  }
}

/* Mejoras de rendimiento */
.will-change-transform {
  will-change: transform;
}
</style>