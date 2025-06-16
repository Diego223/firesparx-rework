<template>
  <section id="projects" class="min-h-screen py-20 bg-app-secondary">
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

      <!-- Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button
          v-for="category in categories"
          :key="category"
          @click="activeFilter = category"
          class="px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
          :class="activeFilter === category 
            ? 'bg-gradient-to-r from-electric-600 to-mystic-600 text-white shadow-lg' 
            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-md'"
        >
          {{ t.categories[category] }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          class="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-105"
          :style="{ animationDelay: `${index * 0.1}s` }"
          :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
        >
          <!-- Project Image -->
          <div class="relative overflow-hidden h-48 bg-gradient-to-br from-electric-100 to-mystic-100 dark:from-electric-900/20 dark:to-mystic-900/20">
            <!-- Image or Initials -->
            <div v-if="project.image" class="w-full h-full">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                @error="handleImageError"
              />
            </div>
            <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-electric-200 to-mystic-200 dark:from-electric-800 dark:to-mystic-800">
              <span class="text-4xl font-bold text-electric-700 dark:text-electric-300">
                {{ getProjectInitials(project.title) }}
              </span>
            </div>

            <!-- Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <!-- Category Badge -->
            <div class="absolute top-4 left-4">
              <span class="px-3 py-1 bg-white/90 dark:bg-gray-800/90 text-xs font-semibold rounded-full text-gray-800 dark:text-gray-200">
                {{ t.categories[project.category] }}
              </span>
            </div>

            <!-- Project Links -->
            <div class="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
              >
                <UIcon name="i-heroicons-eye" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </a>
              <button
                v-if="project.githubUrl && !project.isPrivate"
                @click="openProject(project.githubUrl)"
                class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
              >
                <UIcon name="i-heroicons-code-bracket" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                v-if="project.isPrivate"
                @click="showPrivateAlert(project.title)"
                class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
              >
                <UIcon name="i-heroicons-lock-closed" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          </div>

          <!-- Project Content -->
          <div class="p-6">
            <!-- Project Title -->
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors duration-300">
              {{ project.title }}
            </h3>

            <!-- Project Description -->
            <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
              {{ project.description }}
            </p>

            <!-- Tech Stack -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-2 py-1 bg-electric-100 dark:bg-electric-900/30 text-electric-700 dark:text-electric-300 text-xs font-medium rounded-md"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Project Stats -->
            <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <div class="flex items-center space-x-4">
                <span v-if="project.status" class="flex items-center">
                  <div class="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  {{ t.status[project.status] }}
                </span>
                <span v-if="project.year">{{ project.year }}</span>
              </div>
              
              <!-- Project Actions -->
              <div class="flex space-x-2">
                <button
                  v-if="project.liveUrl"
                  @click="openProject(project.liveUrl)"
                  class="text-electric-600 dark:text-electric-400 hover:text-electric-700 dark:hover:text-electric-300 transition-colors duration-200"
                >
                  {{ t.viewProject }}
                </button>
                <button
                  v-if="project.githubUrl && !project.isPrivate"
                  @click="openProject(project.githubUrl)"
                  class="text-mystic-600 dark:text-mystic-400 hover:text-mystic-700 dark:hover:text-mystic-300 transition-colors duration-200"
                >
                  {{ t.viewCode }}
                </button>
                <button
                  v-if="project.isPrivate"
                  @click="showPrivateAlert(project.title)"
                  class="text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                >
                  {{ t.privateCode }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProjects.length === 0" class="text-center py-16">
        <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <UIcon name="i-heroicons-folder-open" class="w-12 h-12 text-gray-400" />
        </div>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {{ t.emptyState.title }}
        </h3>
        <p class="text-gray-600 dark:text-gray-300">
          {{ t.emptyState.description }}
        </p>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-16" v-if="filteredProjects.length > 0">
        <p class="text-lg text-gray-600 dark:text-gray-300 mb-6">
          {{ t.cta.text }}
        </p>
        
        <UButton 
          size="lg"
          class="bg-gradient-to-r from-electric-600 to-mystic-600 hover:from-electric-700 hover:to-mystic-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          @click="scrollToSection('contact')"
        >
          <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5 mr-2" />
          {{ t.cta.button }}
        </UButton>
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

// Tipos TypeScript
type ProjectCategory = 'all' | 'web' | 'mobile' | 'fullstack' | 'blockchain' | 'ai'
type ProjectStatus = 'completed' | 'in-progress' | 'planning'

interface Project {
  id: number
  title: string
  description: string
  image?: string
  category: ProjectCategory
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  isPrivate?: boolean
  status: ProjectStatus
  year: string
}

// Estados reactivos
const isVisible = ref(false)
const activeFilter = ref<ProjectCategory>('all')

// Categorías de filtros
const categories: ProjectCategory[] = ['all', 'web', 'mobile', 'fullstack', 'blockchain', 'ai']

// Datos de proyectos con traducciones
const projectsData = {
  es: [
    {
      id: 1,
      title: 'FireSparx Website',
      description: 'Sitio web corporativo desarrollado para FireSparx, empresa de servicios de bomberos en Australia. Incluye diseño responsive, optimización SEO y formularios de contacto.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed',
      year: '2022'
    },
    {
      id: 2,
      title: 'Sitio Web Portfolio',
      description: 'Sitio web personal con diseño moderno, animaciones suaves y optimizado para SEO. Completamente responsive.',
      category: 'web',
      technologies: ['Nuxt.js', 'Tailwind', 'TypeScript'],
      status: 'in-progress',
      year: '2024'
    },
    {
      id: 3,
      title: 'Generador de Imágenes IA',
      description: 'Aplicación web que utiliza inteligencia artificial para generar imágenes a partir de descripciones de texto con interfaz intuitiva.',
      category: 'ai',
      technologies: ['Python', 'Flask', 'OpenAI', 'React'],
      status: 'completed',
      year: '2024'
    }
  ],
  en: [
    {
      id: 1,
      title: 'FireSparx Website',
      description: 'Corporate website developed for FireSparx, a fire services company in Australia. Includes responsive design, SEO optimization and contact forms.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed',
      year: '2022'
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'Personal website with modern design, smooth animations and SEO optimized. Fully responsive design.',
      category: 'web',
      technologies: ['Nuxt.js', 'Tailwind', 'TypeScript'],
      status: 'in-progress',
      year: '2024'
    },
    {
      id: 3,
      title: 'AI Image Generator',
      description: 'Web application that uses artificial intelligence to generate images from text descriptions with intuitive interface.',
      category: 'ai',
      technologies: ['Python', 'Flask', 'OpenAI', 'React'],
      status: 'completed',
      year: '2024'
    }
  ]
}

// Traducciones
const translations = {
  es: {
    title: 'Mis Proyectos',
    subtitle: 'Una selección de proyectos en los que he trabajado, desde aplicaciones web hasta soluciones de inteligencia artificial',
    categories: {
      all: 'Todos',
      web: 'Web',
      mobile: 'Móvil',
      fullstack: 'Full Stack',
      blockchain: 'Blockchain',
      ai: 'Inteligencia Artificial'
    } as Record<ProjectCategory, string>,
    status: {
      completed: 'Completado',
      'in-progress': 'En progreso',
      planning: 'Planificación'
    } as Record<ProjectStatus, string>,
    viewProject: 'Ver Proyecto',
    viewCode: 'Ver Código',
    privateCode: 'Código Privado',
    emptyState: {
      title: 'No hay proyectos',
      description: 'No se encontraron proyectos para esta categoría.'
    },
    cta: {
      text: '¿Tienes un proyecto en mente?',
      button: 'Trabajemos Juntos'
    },
    privateAlert: {
      title: 'Código Privado',
      message: 'Lo siento, no puedo mostrar el código de este proyecto porque fue desarrollado para una empresa privada y está bajo confidencialidad.'
    }
  },
  en: {
    title: 'My Projects',
    subtitle: 'A selection of projects I have worked on, from web applications to artificial intelligence solutions',
    categories: {
      all: 'All',
      web: 'Web',
      mobile: 'Mobile',
      fullstack: 'Full Stack',
      blockchain: 'Blockchain',
      ai: 'Artificial Intelligence'
    } as Record<ProjectCategory, string>,
    status: {
      completed: 'Completed',
      'in-progress': 'In Progress',
      planning: 'Planning'
    } as Record<ProjectStatus, string>,
    viewProject: 'View Project',
    viewCode: 'View Code',
    privateCode: 'Private Code',
    emptyState: {
      title: 'No projects found',
      description: 'No projects were found for this category.'
    },
    cta: {
      text: 'Have a project in mind?',
      button: 'Let\'s Work Together'
    },
    privateAlert: {
      title: 'Private Code',
      message: 'Sorry, I cannot show the code for this project because it was developed for a private company and is under confidentiality.'
    }
  }
}

// Computed properties
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

const projects = computed(() => projectsData[props.lang as keyof typeof projectsData] || projectsData.es)

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return projects.value
  }
  return projects.value.filter(project => project.category === activeFilter.value)
})

// Methods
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

const openProject = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const getProjectInitials = (title: string): string => {
  return title
    .split(' ')
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join('')
}

const showPrivateAlert = (projectTitle: string) => {
  alert(`${t.value.privateAlert.title}: ${t.value.privateAlert.message}`)
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
  const parent = img.parentElement
  if (parent) {
    parent.innerHTML = `
      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-electric-200 to-mystic-200 dark:from-electric-800 dark:to-mystic-800">
        <span class="text-4xl font-bold text-electric-700 dark:text-electric-300">
          ${getProjectInitials(img.alt)}
        </span>
      </div>
    `
  }
}

// Intersection Observer para animaciones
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

  const projectsSection = document.getElementById('projects')
  if (projectsSection) {
    observer.observe(projectsSection)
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

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>