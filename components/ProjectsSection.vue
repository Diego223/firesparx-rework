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
            <!-- Imagen específica del proyecto -->
            <div v-if="project.image" class="w-full h-full">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                @error="handleImageError"
              />
            </div>
            <!-- Captura de pantalla del sitio web -->
            <div v-else-if="project.liveUrl" class="w-full h-full">
              <img
                :src="getScreenshotUrl(project.liveUrl)"
                :alt="`Vista previa de ${project.title}`"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                @error="(event) => handleScreenshotError(event, project)"
                @load="handleScreenshotLoad"
              />
              <!-- Overlay para mejorar legibilidad del texto -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
            </div>
            <!-- Fallback con iniciales -->
            <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-electric-200 to-mystic-200 dark:from-electric-800 dark:to-mystic-800">
              <span class="text-4xl font-bold text-electric-700 dark:text-electric-300">
                {{ getProjectInitials(project.title) }}
              </span>
            </div>

            <!-- Overlay hover adicional -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <!-- Category Badge -->
            <div class="absolute top-4 left-4">
              <span class="px-3 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-800 dark:text-gray-200">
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
                class="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
                :title="t.viewProject"
              >
                <UIcon name="i-heroicons-eye" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </a>
              <button
                v-if="project.githubUrl && !project.isPrivate"
                @click="openProject(project.githubUrl)"
                class="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
                :title="t.viewCode"
              >
                <UIcon name="i-heroicons-code-bracket" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
              <button
                v-if="project.isPrivate"
                @click="showPrivateAlert(project.title)"
                class="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
                :title="t.privateCode"
              >
                <UIcon name="i-heroicons-lock-closed" class="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            <!-- Preview indicator for URL backgrounds -->
            <div 
              v-if="!project.image && project.liveUrl" 
              class="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <span class="px-2 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-medium rounded-md text-gray-700 dark:text-gray-300">
                {{ t.livePreview }}
              </span>
            </div>
          </div>

          <!-- Project Content -->
          <div class="p-6">
            <!-- Project Title -->
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors duration-300">
              {{ project.title }}
            </h3>

            <!-- Project Description with Read More -->
            <div class="mb-4">
              <p 
                class="text-gray-600 dark:text-gray-300 transition-all duration-300"
                :class="expandedProjects.has(project.id) ? '' : 'line-clamp-3'"
              >
                {{ expandedProjects.has(project.id) ? project.fullDescription : project.description }}
              </p>
              
              <!-- Read More / Read Less Button -->
              <button
                v-if="project.fullDescription && project.fullDescription !== project.description"
                @click="toggleProjectDescription(project.id)"
                class="mt-2 text-sm font-medium text-electric-600 dark:text-electric-400 hover:text-electric-700 dark:hover:text-electric-300 transition-colors duration-200 flex items-center group"
              >
                {{ expandedProjects.has(project.id) ? t.readLess : t.readMore }}
                <UIcon 
                  :name="expandedProjects.has(project.id) ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'" 
                  class="w-4 h-4 ml-1 transition-transform duration-200"
                />
              </button>
            </div>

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
                  <div 
                    class="w-2 h-2 rounded-full mr-2"
                    :class="getStatusColor(project.status)"
                  ></div>
                  {{ t.status[project.status] }}
                </span>
                <span v-if="project.year">{{ project.year }}</span>
              </div>
              
              <!-- Project Actions -->
              <div class="flex space-x-2">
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
type ProjectCategory = 'all' | 'web' | 'mobile' | 'fullstack' | 'ai'
type ProjectStatus = 'completed' | 'in-progress' | 'planning'

interface Project {
  id: number
  title: string
  description: string
  fullDescription?: string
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
const expandedProjects = ref(new Set<number>())

// Categorías de filtros
const categories: ProjectCategory[] = ['all', 'web', 'mobile', 'fullstack', 'ai']

// Datos de proyectos con traducciones
const projectsData = {
  es: [
    {
      id: 1,
      title: 'FireSparx Website',
      description: 'Desarrollo web completo para FireSparx, una empresa de artículos antiincendios, incluyendo SEO y configuración de infraestructura de dominio.',
      fullDescription: 'Desarrollé la página web completa para FireSparx, una empresa dedicada a la venta de artículos antiincendios. Mi trabajo abarcó el desarrollo front-end con React y Tailwind CSS, la implementación de HTML y CSS personalizado para asegurar un diseño responsivo y moderno. Además, realicé la optimización SEO integral y me encargué de la configuración del dominio, servidor y DNS, garantizando un lanzamiento exitoso y optimizado para el posicionamiento web.',
      category: 'web' as ProjectCategory,
      technologies: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'SEO', 'DNS Management'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2022'
    },
    {
      id: 2,
      title: 'SimplCare',
      description: 'Contribución full-stack a la plataforma de salud SimplCare, enfocada en soluciones para conectar pacientes con profesionales.',
      fullDescription: 'Durante mi tiempo en Hidden Mountain Data USA, fui programador full-stack clave en el proyecto SimplCare. Aporté soluciones integrales utilizando Vue.js, PostgreSQL para la base de datos, NestJS para el backend, y Nuxt.js junto a Vuetify para el desarrollo front-end. Mi rol implicó trabajar en diversas capas de la aplicación, desde la interfaz de usuario hasta la lógica de negocio y la gestión de datos, contribuyendo significativamente a la evolución de esta plataforma de salud.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'PostgreSQL', 'NestJS', 'Nuxt.js', 'Vuetify'],
      liveUrl: 'https://simplcare.info/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 3,
      title: 'RC Analytic',
      description: 'Sistema de generación y análisis de encuestas con algoritmos personalizados y gráficos dinámicos, actuando como Lead Developer.',
      fullDescription: 'Actualmente, soy el único desarrollador del proyecto RC Analytic, desempeñando un rol de Lead Developer que abarca todas las facetas del ciclo de desarrollo. Este es un sistema avanzado de generación de encuestas con algoritmos personalizados para la toma y análisis de datos. Mi trabajo incluye el desarrollo front-end con Vue.js, Nuxt.js y Vuetify para interfaces de usuario dinámicas, el backend con PostgreSQL, y tareas de DevOps, QA y seguridad. Además, me encargo de la planificación completa del proyecto, asegurando que el sistema no solo funcione eficientemente sino que también proporcione gráficos dinámicos y análisis de datos robustos.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'PostgreSQL', 'Nuxt.js', 'Vuetify', 'DevOps', 'QA', 'Backend', 'Frontend'],
      liveUrl: 'https://rcanalytic.com/',
      isPrivate: true,
      status: 'in-progress' as ProjectStatus,
      year: '2024 - Presente'
    },
    {
      id: 4,
      title: 'Grupo PDC',
      description: 'Aplicación móvil de ventas masivas B2B para clientes mayoristas, con gestión compleja de promociones y descuentos.',
      fullDescription: 'Trabajé en Grupo PDC, donde desarrollé varios proyectos, siendo el más destacado una aplicación móvil de ventas masivas para sus clientes. Esta aplicación permitía a los usuarios comprar por mayoreo, gestionar promociones especiales, aplicar descuentos sobre descuentos y manejar complejas reglas matemáticas de precios. Mi contribución se centró en el desarrollo front-end y la lógica de negocio de la aplicación utilizando Flutter para la interfaz móvil y HTML/CSS para componentes web, sin involucramiento en el backend.',
      category: 'mobile' as ProjectCategory,
      technologies: ['Flutter', 'HTML', 'CSS', 'UI/UX Design'],
      liveUrl: 'https://grupopdc.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 5,
      title: 'GymGuard',
      description: 'Sistema para el control y seguimiento del mantenimiento de equipos en gimnasios, desarrollado durante mi periodo en Hidden Mountain Data.',
      fullDescription: 'Durante mi tiempo en Hidden Mountain Data, contribuí al desarrollo de GymGuard, un sistema para llevar el control del mantenimiento de equipos de gimnasio. La plataforma permite a los usuarios gestionar tickets de mantenimiento, visualizar el estado de equipos por sucursal y realizar un seguimiento detallado de las necesidades de cada maquinaria. Utilicé Vue.js, Nuxt.js, PostgreSQL para la base de datos y NestJS para el backend, asegurando una solución robusta y eficiente para la gestión de activos en gimnasios.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'Nuxt.js', 'PostgreSQL', 'NestJS'],
      liveUrl: 'https://gymguard.io/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 6,
      title: 'Sitio Web Portfolio',
      description: 'Mi portafolio personal, con un diseño moderno, animaciones y optimización SEO, construido con tecnologías de vanguardia.',
      fullDescription: 'Este es mi sitio web de portafolio personal, diseñado y desarrollado para mostrar mis habilidades y proyectos. Fue construido con Nuxt.js y Vue.js para una experiencia de usuario fluida y reactiva, complementado con Tailwind CSS y Nuxt UI para un diseño moderno y altamente personalizable. Incorpora animaciones atractivas y está completamente optimizado para SEO, asegurando una alta visibilidad y un rendimiento excelente.',
      category: 'web' as ProjectCategory,
      technologies: ['Nuxt.js', 'Vue.js', 'Tailwind CSS', 'Nuxt UI', 'SEO', 'Animations'],
      status: 'completed' as ProjectStatus,
      year: '2025'
    },
    {
      id: 7,
      title: 'Generador de Imágenes IA',
      description: 'Mi tesis de grado: una aplicación web full responsive que genera historias literarias a partir de imágenes usando IA.',
      fullDescription: 'Este proyecto es mi tesis de grado, un generador de imágenes basado en inteligencia artificial. Se trata de una aplicación web full responsive diseñada con principios de UI/UX para ser accesible a usuarios con o sin discapacidades. Permite a cualquier usuario subir una imagen y, utilizando Flask para el backend y React para el front-end, junto con varios modelos de IA, genera historias literarias únicas y creativas a partir del contenido visual de la imagen.',
      category: 'ai' as ProjectCategory,
      technologies: ['Python', 'Flask', 'React', 'AI/ML Models', 'UI/UX Principles', 'Accessibility'],
      status: 'completed' as ProjectStatus,
      year: '2023'
    }
  ],
  en: [
    {
      id: 1,
      title: 'FireSparx Website',
      description: 'Comprehensive web development for FireSparx, a fire safety equipment company, including SEO and domain infrastructure setup.',
      fullDescription: 'I developed the complete website for FireSparx, a company specializing in fire safety equipment sales. My work encompassed front-end development using React and Tailwind CSS, along with custom HTML and CSS to ensure a responsive and modern design. Additionally, I performed comprehensive SEO optimization and managed the domain, server, and DNS configuration, ensuring a successful launch and strong web positioning.',
      category: 'web' as ProjectCategory,
      technologies: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'SEO', 'DNS Management'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2022'
    },
    {
      id: 2,
      title: 'SimplCare',
      description: 'Full-stack contribution to the SimplCare health platform, focused on solutions connecting patients with medical professionals.',
      fullDescription: 'During my tenure at Hidden Mountain Data USA, I served as a key full-stack programmer on the SimplCare project. I contributed comprehensive solutions utilizing Vue.js, PostgreSQL for the database, NestJS for the backend, and Nuxt.js alongside Vuetify for front-end development. My role involved working across various application layers, from the user interface to business logic and data management, significantly contributing to the evolution of this health platform.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'PostgreSQL', 'NestJS', 'Nuxt.js', 'Vuetify'],
      liveUrl: 'https://simplcare.info/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 3,
      title: 'RC Analytic',
      description: 'Survey generation and analysis system with custom algorithms and dynamic charts, acting as Lead Developer.',
      fullDescription: 'Currently, I am the sole developer for the RC Analytic project, performing a Lead Developer role that covers all facets of the development cycle. This is an advanced survey generation system with custom algorithms for data collection and analysis. My work includes front-end development with Vue.js, Nuxt.js, and Vuetify for dynamic user interfaces, backend development with PostgreSQL, and tasks related to DevOps, QA, and security. Furthermore, I handle complete project planning, ensuring the system operates efficiently and provides dynamic charts and robust data analysis.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'PostgreSQL', 'Nuxt.js', 'Vuetify', 'DevOps', 'QA', 'Backend', 'Frontend'],
      liveUrl: 'https://rcanalytic.com/',
      isPrivate: true,
      status: 'in-progress' as ProjectStatus,
      year: '2024 - Present'
    },
    {
      id: 4,
      title: 'Grupo PDC',
      description: 'Mass sales B2B mobile application for wholesale clients, featuring complex promotion and discount management.',
      fullDescription: 'I worked at Grupo PDC, where I developed several projects, the most notable being a mass sales mobile application for their clients. This application allowed users to purchase wholesale, manage special promotions, apply discounts on top of discounts, and handle complex pricing mathematical rules. My contribution focused on front-end development and the application\'s business logic using Flutter for the mobile interface and HTML/CSS for web components, with no backend involvement.',
      category: 'mobile' as ProjectCategory,
      technologies: ['Flutter', 'HTML', 'CSS', 'UI/UX Design'],
      liveUrl: 'https://grupopdc.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 5,
      title: 'GymGuard',
      description: 'System for controlling and tracking gym equipment maintenance, developed during my time at Hidden Mountain Data.',
      fullDescription: 'During my time at Hidden Mountain Data, I contributed to the development of GymGuard, a system for controlling gym equipment maintenance. The platform allows users to manage maintenance tickets, view equipment status by branch, and meticulously track the needs of each machine. I utilized Vue.js, Nuxt.js, PostgreSQL for the database, and NestJS for the backend, ensuring a robust and efficient solution for gym asset management.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'Nuxt.js', 'PostgreSQL', 'NestJS'],
      liveUrl: 'https://gymguard.io/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'My personal portfolio website, featuring a modern design, animations, and SEO optimization, built with cutting-edge technologies.',
      fullDescription: 'This is my personal portfolio website, designed and developed to showcase my skills and projects. It was built with Nuxt.js and Vue.js for a fluid and reactive user experience, complemented by Tailwind CSS and Nuxt UI for a modern and highly customizable design. It incorporates attractive animations and is fully SEO optimized, ensuring high visibility and excellent performance.',
      category: 'web' as ProjectCategory,
      technologies: ['Nuxt.js', 'Vue.js', 'Tailwind CSS', 'Nuxt UI', 'SEO', 'Animations'],
      status: 'completed' as ProjectStatus,
      year: '2025'
    },
    {
      id: 7,
      title: 'AI Image Generator',
      description: 'My thesis project: a fully responsive web application that generates literary stories from images using AI.',
      fullDescription: 'This project is my master\'s thesis, an AI-powered image generator. It is a fully responsive web application designed with UI/UX principles to be accessible to users with or without disabilities. It allows any user to upload an image, and using Flask for the backend and React for the front-end, along with various AI models, it generates unique and creative literary stories from the image\'s visual content.',
      category: 'ai' as ProjectCategory,
      technologies: ['Python', 'Flask', 'React', 'AI/ML Models', 'UI/UX Principles', 'Accessibility'],
      status: 'completed' as ProjectStatus,
      year: '2023'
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
    livePreview: 'Vista Previa',
    readMore: 'Leer más',
    readLess: 'Leer menos',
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
    livePreview: 'Live Preview',
    readMore: 'Read more',
    readLess: 'Read less',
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
const toggleProjectDescription = (projectId: number): void => {
  if (expandedProjects.value.has(projectId)) {
    expandedProjects.value.delete(projectId)
  } else {
    expandedProjects.value.add(projectId)
  }
}

const getScreenshotUrl = (url: string): string => {
  // Usar un servicio gratuito de screenshots
  return `https://mini.s-shot.ru/1024x768/JPEG/1024/Z100/?${encodeURIComponent(url)}`
}

const handleScreenshotError = (event: Event, project: Project): void => {
  const img = event.target as HTMLImageElement
  const parent = img.parentElement
  if (parent) {
    // Reemplazar con las iniciales si falla la captura
    parent.innerHTML = `
      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-electric-200 to-mystic-200 dark:from-electric-800 dark:to-mystic-800">
        <span class="text-4xl font-bold text-electric-700 dark:text-electric-300">
          ${getProjectInitials(project.title)}
        </span>
      </div>
    `
  }
}

const handleScreenshotLoad = (): void => {
  // Opcional: añadir alguna lógica cuando la imagen se carga correctamente
  console.log('Screenshot loaded successfully')
}

const getStatusColor = (status: ProjectStatus): string => {
  const colors: Record<ProjectStatus, string> = {
    completed: 'bg-green-500',
    'in-progress': 'bg-yellow-500',
    planning: 'bg-blue-500'
  }
  return colors[status] || 'bg-gray-500'
}

const scrollToSection = (sectionId: string): void => {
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

const openProject = (url: string): void => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const getProjectInitials = (title: string): string => {
  return title
    .split(' ')
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join('')
}

const showPrivateAlert = (projectTitle: string): void => {
  alert(`${t.value.privateAlert.title}: ${t.value.privateAlert.message}`)
}

const handleImageError = (event: Event): void => {
  const img = event.target as HTMLImageElement
  const parent = img.parentElement
  if (parent) {
    // Reemplazar con las iniciales si falla la imagen específica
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

/* Asegurar que las imágenes se carguen suavemente */
.group img {
  transition: transform 0.5s ease, opacity 0.3s ease;
}

.group:hover img {
  transform: scale(1.1);
}

/* Mejorar la carga de screenshots */
img[alt*="Vista previa"] {
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
}

/* Transición suave para el texto expandido */
.group p {
  transition: all 0.3s ease;
}
</style>