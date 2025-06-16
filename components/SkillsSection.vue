<template>
  <section id="skills" class="min-h-screen py-20 bg-app-accent">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Title -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {{ t.title }}
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-electric-600 to-mystic-600 mx-auto rounded-full mb-6"></div>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {{ t.subtitle }}
        </p>
      </div>

      <!-- Skills Categories -->
      <div class="space-y-16">
        <!-- Frontend Skills -->
        <div class="space-y-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8 flex items-center justify-center">
            <UIcon name="i-heroicons-computer-desktop" class="w-8 h-8 mr-3 text-electric-600" />
            {{ t.categories.frontend.title }}
          </h3>
          
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div 
              v-for="(skill, index) in t.categories.frontend.skills" 
              :key="skill.name"
              class="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              :style="{ animationDelay: `${index * 0.1}s` }"
              :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
            >
              <!-- Logo/Icon -->
              <div class="flex flex-col items-center space-y-4">
                <div class="w-16 h-16 rounded-lg bg-white dark:bg-gray-100 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 p-2 relative overflow-hidden">
                  <img 
                    :src="skill.logo" 
                    :alt="`${skill.name} logo`"
                    class="w-full h-full object-contain transition-opacity duration-300"
                    @error="(e) => handleImageError(e, skill.name)"
                    @load="handleImageLoad"
                  />
                  <!-- Fallback con iniciales -->
                  <div 
                    class="absolute inset-0 bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center text-white text-sm font-bold rounded opacity-0 transition-opacity duration-300"
                    :data-fallback="getInitials(skill.name)"
                  >
                    {{ getInitials(skill.name) }}
                  </div>
                </div>
                
                <!-- Skill Name -->
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white text-center">
                  {{ skill.name }}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <!-- Backend Skills -->
        <div class="space-y-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8 flex items-center justify-center">
            <UIcon name="i-heroicons-server" class="w-8 h-8 mr-3 text-mystic-600" />
            {{ t.categories.backend.title }}
          </h3>
          
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div 
              v-for="(skill, index) in t.categories.backend.skills" 
              :key="skill.name"
              class="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              :style="{ animationDelay: `${(index + 4) * 0.1}s` }"
              :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
            >
              <div class="flex flex-col items-center space-y-4">
                <div class="w-16 h-16 rounded-lg bg-white dark:bg-gray-100 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 p-2 relative overflow-hidden">
                  <img 
                    :src="skill.logo" 
                    :alt="`${skill.name} logo`"
                    class="w-full h-full object-contain transition-opacity duration-300"
                    @error="(e) => handleImageError(e, skill.name)"
                    @load="handleImageLoad"
                  />
                  <!-- Fallback con iniciales -->
                  <div 
                    class="absolute inset-0 bg-gradient-to-br from-mystic-500 to-mystic-600 flex items-center justify-center text-white text-sm font-bold rounded opacity-0 transition-opacity duration-300"
                    :data-fallback="getInitials(skill.name)"
                  >
                    {{ getInitials(skill.name) }}
                  </div>
                </div>
                
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white text-center">
                  {{ skill.name }}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <!-- Tools & Technologies -->
        <div class="space-y-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8 flex items-center justify-center">
            <UIcon name="i-heroicons-wrench-screwdriver" class="w-8 h-8 mr-3 text-energy-600" />
            {{ t.categories.tools.title }}
          </h3>
          
          <!-- Tools Grid -->
          <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div 
              v-for="(tool, index) in t.categories.tools.items" 
              :key="tool.name"
              class="group bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 flex flex-col items-center justify-center space-y-2"
              :style="{ animationDelay: `${(index + 8) * 0.05}s` }"
              :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
            >
              <div class="w-8 h-8 flex items-center justify-center relative overflow-hidden">
                <img 
                  :src="tool.logo" 
                  :alt="`${tool.name} logo`"
                  class="w-full h-full object-contain transition-opacity duration-300"
                  @error="(e) => handleImageError(e, tool.name)"
                  @load="handleImageLoad"
                />
                <!-- Fallback con iniciales -->
                <div 
                  class="absolute inset-0 bg-gradient-to-br from-energy-500 to-energy-600 flex items-center justify-center text-white text-xs font-bold rounded opacity-0 transition-opacity duration-300"
                  :data-fallback="getInitials(tool.name)"
                >
                  {{ getInitials(tool.name) }}
                </div>
              </div>
              <span class="text-xs font-medium text-gray-700 dark:text-gray-300 text-center group-hover:text-energy-600 dark:group-hover:text-energy-400 transition-colors">
                {{ tool.name }}
              </span>
            </div>
          </div>
        </div>

        <!-- Additional Skills -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            {{ t.additionalSkills.title }}
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              v-for="(category, index) in t.additionalSkills.categories" 
              :key="category.name"
              class="space-y-4"
              :style="{ animationDelay: `${(index + 12) * 0.2}s` }"
              :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
            >
              <div class="flex items-center space-x-3">
                <UIcon :name="category.icon" class="w-6 h-6 text-electric-600" />
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ category.name }}
                </h4>
              </div>
              
              <div class="space-y-2">
                <div 
                  v-for="skill in category.skills" 
                  :key="skill"
                  class="flex items-center space-x-2"
                >
                  <div class="w-2 h-2 bg-electric-600 rounded-full"></div>
                  <span class="text-gray-600 dark:text-gray-300">{{ skill }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Philosophy Card -->
        <div class="bg-gradient-to-r from-electric-600 to-mystic-600 rounded-2xl p-8 shadow-lg text-white text-center relative overflow-hidden">
          <!-- Background decoration -->
          <div class="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full"></div>
          <div class="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-white/5 rounded-full"></div>
          
          <div class="relative z-10">
            <UIcon name="i-heroicons-chat-bubble-left-right" class="w-12 h-12 mx-auto mb-4 text-white/90" />
            <h3 class="text-2xl font-bold mb-6">{{ t.philosophy.title }}</h3>
            
            <blockquote class="text-lg md:text-xl font-medium italic mb-4 leading-relaxed">
              "{{ t.philosophy.quote }}"
            </blockquote>
            
            <p class="text-white/90 text-sm">
              {{ t.philosophy.attribution }}
            </p>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center mt-16">
          <p class="text-lg text-gray-600 dark:text-gray-300 mb-6">
            {{ t.cta.text }}
          </p>
          
          <UButton 
            size="lg"
            class="bg-gradient-to-r from-electric-600 to-mystic-600 hover:from-electric-700 hover:to-mystic-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            @click="scrollToSection('projects')"
          >
            <UIcon name="i-heroicons-eye" class="w-5 h-5 mr-2" />
            {{ t.cta.button }}
          </UButton>
        </div>
      </div>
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

// Estado para animaciones
const isVisible = ref(false)

// Traducciones de la sección Skills con logos actualizados
const translations = {
  es: {
    title: 'Habilidades Técnicas',
    subtitle: 'Tecnologías y herramientas que domino para crear soluciones completas y eficientes',
    categories: {
      frontend: {
        title: 'Frontend Development',
        skills: [
          { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
          { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
          { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
          { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
          { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
          { name: 'Ionic', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg' },
          { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
          { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
          { name: 'Tailwind CSS', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
          { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
          { name: 'Vuetify', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg' },
          { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg' }
        ]
      },
      backend: {
        title: 'Backend Development',
        skills: [
          { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
          { name: 'Nest.js', logo: 'https://cdnjs.cloudflare.com/ajax/libs/simple-icons/3.2.0/nestjs.svg' },
          { name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
          { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
          { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
          { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
          { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
          { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
          { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' }
        ]
      },
      tools: {
        title: 'Herramientas & Tecnologías',
        items: [
          { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
          { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
          { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
          { name: 'Google Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
          { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
          { name: 'Android Studio', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg' },
          { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
          { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
          { name: 'Shopify', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg' },
          { name: 'Unity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg' },
          { name: 'Ethereum', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Ethereum-icon-purple.svg' },
          { name: 'Solidity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg' },
          { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
          { name: 'AI/ML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' }
        ]
      }
    },
    additionalSkills: {
      title: 'Habilidades Adicionales',
      categories: [
        {
          name: 'Principios & Patrones',
          icon: 'i-heroicons-light-bulb',
          skills: ['DRY (Don\'t Repeat Yourself)', 'SOLID Principles', 'Design Patterns', 'Clean Architecture', 'Singleton Pattern']
        },
        {
          name: 'Metodologías',
          icon: 'i-heroicons-puzzle-piece',
          skills: ['Scrum', 'Kanban', 'Agile', 'TDD', 'Clean Code']
        },
        {
          name: 'Soft Skills',
          icon: 'i-heroicons-users',
          skills: ['Liderazgo', 'Comunicación', 'Trabajo en Equipo', 'Resolución de Problemas']
        },
        {
          name: 'Otros',
          icon: 'i-heroicons-star',
          skills: ['UI/UX Design', 'SEO', 'Performance', 'Accessibility']
        }
      ]
    },
    philosophy: {
      title: 'Mi Filosofía de Desarrollo',
      quote: 'Mientras antes empieces a codear, más tarde terminarás',
      attribution: '— Principio de planificación en desarrollo'
    },
    cta: {
      text: '¿Quieres ver estas habilidades en acción?',
      button: 'Ver Mis Proyectos'
    }
  },
  en: {
    title: 'Technical Skills',
    subtitle: 'Technologies and tools I master to create complete and efficient solutions',
    categories: {
      frontend: {
        title: 'Frontend Development',
        skills: [
          { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
          { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
          { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
          { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
          { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
          { name: 'Ionic', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg' },
          { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
          { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
          { name: 'Tailwind CSS', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
          { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
          { name: 'Vuetify', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg' },
          { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg' }
        ]
      },
      backend: {
        title: 'Backend Development',
        skills: [
          { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
          { name: 'Nest.js', logo: 'https://cdnjs.cloudflare.com/ajax/libs/simple-icons/3.2.0/nestjs.svg' },
          { name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
          { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
          { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
          { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
          { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
          { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
          { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' }
        ]
      },
      tools: {
        title: 'Tools & Technologies',
        items: [
          { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
          { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
          { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
          { name: 'Google Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
          { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
          { name: 'Android Studio', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg' },
          { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
          { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
          { name: 'Shopify', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg' },
          { name: 'Unity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg' },
          { name: 'Ethereum', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Ethereum-icon-purple.svg' },
          { name: 'Solidity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg' },
          { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
          { name: 'AI/ML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' }
        ]
      }
    },
    additionalSkills: {
      title: 'Additional Skills',
      categories: [
        {
          name: 'Principles & Patterns',
          icon: 'i-heroicons-light-bulb',
          skills: ['DRY (Don\'t Repeat Yourself)', 'SOLID Principles', 'Design Patterns', 'Clean Architecture', 'Singleton Pattern']
        },
        {
          name: 'Methodologies',
          icon: 'i-heroicons-puzzle-piece',
          skills: ['Scrum', 'Kanban', 'Agile', 'TDD', 'Clean Code']
        },
        {
          name: 'Soft Skills',
          icon: 'i-heroicons-users',
          skills: ['Leadership', 'Communication', 'Teamwork', 'Problem Solving']
        },
        {
          name: 'Others',
          icon: 'i-heroicons-star',
          skills: ['UI/UX Design', 'SEO', 'Performance', 'Accessibility']
        }
      ]
    },
    philosophy: {
      title: 'My Development Philosophy',
      quote: 'The sooner you start coding, the later you will finish',
      attribution: '— Planning principle in development'
    },
    cta: {
      text: 'Want to see these skills in action?',
      button: 'View My Projects'
    }
  }
}

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

// Función para obtener las iniciales de un nombre
const getInitials = (name: string): string => {
  return name
    .split(/[\s\.\-\/]/) // Divide por espacios, puntos, guiones o barras
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2) // Máximo 2 caracteres
}

// Función para manejar la carga exitosa de imágenes
const handleImageLoad = (event: Event) => {
  const img = event.target as HTMLImageElement
  const fallback = img.nextElementSibling as HTMLElement
  if (fallback) {
    fallback.style.opacity = '0'
  }
}

// Función mejorada para manejar errores de imágenes
const handleImageError = (event: Event, skillName: string) => {
  const img = event.target as HTMLImageElement
  const fallback = img.nextElementSibling as HTMLElement
  
  if (fallback) {
    // Mostrar el fallback con las iniciales
    img.style.opacity = '0'
    fallback.style.opacity = '1'
    
    // Agregar efecto hover especial para fallbacks
    const container = img.closest('.group')
    if (container) {
      container.classList.add('fallback-active')
    }
  }
}

// Función para scroll suave a secciones
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const navHeight = 64
    const elementPosition = element.offsetTop - navHeight
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    })
  }
}

// Intersection Observer para activar animaciones
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
        }
      })
    },
    {
      threshold: 0.1
    }
  )

  const skillsSection = document.getElementById('skills')
  if (skillsSection) {
    observer.observe(skillsSection)
  }

  onUnmounted(() => {
    observer.disconnect()
  })
})
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
}

/* Estilos especiales para elementos con fallback activo */
.fallback-active:hover .absolute {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6) !important;
  transform: scale(1.05);
}

.fallback-active:hover .absolute.from-mystic-500 {
  background: linear-gradient(135deg, #6366f1, #a855f7) !important;
}

.fallback-active:hover .absolute.from-energy-500 {
  background: linear-gradient(135deg, #f59e0b, #f97316) !important;
}
</style>