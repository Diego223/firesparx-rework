<template>
  <section id="home" class="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-app-primary via-tech-50 to-electric-50 dark:from-app-primary dark:via-tech-900/20 dark:to-electric-900/20 relative">
    <div class="text-center px-4 max-w-4xl mx-auto flex-1 flex flex-col justify-center">
      <!-- Main heading -->
      <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
        {{ t.greeting }} <span class="text-icon-gradient">{{ t.name }}</span>
      </h1>
      
      <!-- Subtitle -->
      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
        {{ t.subtitle }}
      </p>
      
      <!-- Description -->
      <p class="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
        {{ t.description }}
      </p>
      
      <!-- Action buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <UButton 
          size="lg" 
          class="bg-electric-600 hover:bg-electric-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          @click="scrollToSection('projects')"
        >
          <UIcon name="i-heroicons-rocket-launch" class="w-5 h-5 mr-2" />
          {{ t.viewProjects }}
        </UButton>
        
        <UButton 
          variant="outline" 
          size="lg"
          class="border-electric-600 text-electric-600 hover:bg-electric-600 hover:text-white dark:border-electric-400 dark:text-electric-400 dark:hover:bg-electric-500 transition-all duration-300"
          @click="scrollToSection('contact')"
        >
          <UIcon name="i-heroicons-envelope" class="w-5 h-5 mr-2" />
          {{ t.contact }}
        </UButton>
      </div>
      
      <!-- Social links -->
      <div class="flex justify-center space-x-6 mt-8">
        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
          @click="openLink('https://www.linkedin.com/in/diego-crespo-b06592214/')"
        >
          <UIcon name="i-simple-icons-linkedin" class="w-6 h-6" />
        </UButton>
        
        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
          @click="openEmail()"
        >
          <UIcon name="i-heroicons-envelope" class="w-6 h-6" />
        </UButton>

        <UButton 
          variant="ghost" 
          size="sm" 
          square
          class="text-gray-400 hover:text-electric-600 dark:hover:text-electric-400 transition-colors"
          @click="openLink('https://github.com/Diego223')"
        >
          <UIcon name="i-simple-icons-github" class="w-6 h-6" />
        </UButton>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce cursor-pointer group" @click="scrollToNextSection">
      <!-- Mouse Icon -->
      <div class="w-6 h-10 border-2 border-gray-400 dark:border-gray-300 rounded-full relative mb-2 group-hover:border-electric-600 dark:group-hover:border-electric-400 transition-colors duration-300">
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

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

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

// Función para scroll a la siguiente sección (probablemente About o Skills)
const scrollToNextSection = () => {
  // Asumiendo que la siguiente sección es 'about' o 'skills'
  scrollToSection('about') // Cambia esto por el ID de tu siguiente sección
}

// Función para abrir links externos
const openLink = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

// Función para abrir email
const openEmail = () => {
  window.location.href = 'mailto:diegocrespo34@gmail.com'
}
</script>

<style scoped>
/* Animación personalizada para la rueda del mouse */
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

.animate-scroll-wheel {
  animation: scroll-wheel 2s ease-in-out infinite;
}

/* Animación personalizada para la flecha */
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

.animate-bounce-arrow {
  animation: bounce-arrow 2s ease-in-out infinite;
  animation-delay: 0.5s;
}

/* Efecto hover para todo el indicador */
.group:hover {
  transform: translateX(-50%) scale(1.1);
  transition: transform 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .group {
    bottom: 1.5rem;
  }
}
</style>