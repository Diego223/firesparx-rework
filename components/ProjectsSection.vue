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
      description: 'Sitio web corporativo desarrollado para FireSparx, empresa de servicios de bomberos en Australia.',
      fullDescription: 'Sitio web corporativo desarrollado para FireSparx, empresa de servicios de bomberos en Australia. Incluye diseño responsive optimizado para todos los dispositivos, implementación completa de SEO técnico y semántico, formularios de contacto con validación en tiempo real, integración con sistemas de gestión de contenido, y módulos de cotización automatizada. El proyecto incluye un panel de administración personalizado para la gestión de servicios, galería de proyectos completados, sistema de testimonios de clientes, y optimización de velocidad de carga que resultó en un 40% de mejora en Core Web Vitals.',
      category: 'web' as ProjectCategory,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2022'
    },
    {
      id: 2,
      title: 'SimplCare',
      description: 'Plataforma digital de salud que conecta pacientes con profesionales médicos.',
      fullDescription: 'Plataforma digital de salud que conecta pacientes con profesionales médicos a través de un sistema completo de gestión de citas, historiales médicos digitales y telemedicina. La aplicación incluye funcionalidades avanzadas como videollamadas HD integradas, sistema de notificaciones push en tiempo real, gestión de recetas médicas digitales, integración con laboratorios para resultados automáticos, dashboard analítico para profesionales de la salud, sistema de facturación automática, y cumplimiento completo con regulaciones HIPAA. El backend maneja más de 10,000 usuarios activos con arquitectura escalable y redundancia de datos.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Express'],
      liveUrl: 'https://simplcare.info/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2023'
    },
    {
      id: 3,
      title: 'RC Analytic',
      description: 'Sistema avanzado de análisis de datos y business intelligence.',
      fullDescription: 'Sistema avanzado de análisis de datos y business intelligence con dashboard interactivo que procesa métricas en tiempo real y genera reportes automatizados. La plataforma integra múltiples fuentes de datos, algoritmos de machine learning para predicciones, visualizaciones dinámicas con D3.js, sistema de alertas automáticas, exportación de reportes en múltiples formatos, API RESTful para integración con sistemas externos, y módulos de análisis predictivo. Incluye procesamiento de Big Data con capacidad para manejar millones de registros, sistema de caché distribuido para optimización de rendimiento, y dashboards personalizables por usuario con más de 50 tipos de gráficos disponibles.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'Python', 'Django', 'Chart.js', 'Redis'],
      liveUrl: 'https://rcanalytic.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2023'
    },
    {
      id: 4,
      title: 'Grupo PDC',
      description: 'Aplicación de ventas masivas de promociones y descuentos.',
      fullDescription: 'Aplicación móvil nativa para ventas masivas de promociones y descuentos con sistema completo de gestión de campañas, catálogo de productos dinámico y análisis de ventas en tiempo real. La app incluye funcionalidades como geolocalización para ofertas locales, sistema de puntos de fidelidad, notificaciones push personalizadas, integración con múltiples pasarelas de pago, sistema de referidos con bonificaciones, scanner de códigos QR para promociones exclusivas, chat en vivo con soporte al cliente, y panel de vendedores con estadísticas detalladas. El backend procesa más de 100,000 transacciones diarias con integración completa a sistemas ERP y CRM existentes.',
      category: 'mobile' as ProjectCategory,
      technologies: ['React Native', 'Laravel', 'MySQL', 'AWS'],
      liveUrl: 'https://grupopdc.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 5,
      title: 'GymGuard',
      description: 'Sistema de seguridad y gestión para gimnasios.',
      fullDescription: 'Sistema integral de seguridad y gestión para gimnasios que combina control de acceso biométrico, monitoreo en tiempo real con cámaras IP, y gestión completa de membresías con tecnología IoT. El sistema incluye dispositivos de acceso con reconocimiento facial, sensores de ocupación en tiempo real, aplicación móvil para miembros con reserva de clases, sistema de facturación automática con recordatorios, análisis de uso de equipos mediante sensores IoT, dashboard para administradores con métricas detalladas, integración con wearables para tracking de ejercicios, sistema de emergencias con botón de pánico, y módulo de mantenimiento predictivo de equipos. La plataforma maneja múltiples ubicaciones simultáneamente con sincronización en la nube.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Socket.io', 'IoT'],
      liveUrl: 'https://gymguard.io/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 6,
      title: 'Sitio Web Portfolio',
      description: 'Sitio web personal con diseño moderno, animaciones suaves y optimizado para SEO.',
      fullDescription: 'Sitio web personal desarrollado con tecnologías de vanguardia, featuring diseño moderno y minimalista, animaciones CSS y JavaScript fluidas, optimización completa para motores de búsqueda, diseño completamente responsive que se adapta a todos los dispositivos, modo oscuro/claro con persistencia de preferencias, lazy loading de imágenes, optimización de Core Web Vitals con puntuación perfecta en Lighthouse, integración con Google Analytics y Search Console, formulario de contacto con validación avanzada y protección anti-spam, blog integrado con sistema de comentarios, galería de proyectos con filtros dinámicos, y sistema de internacionalización para múltiples idiomas. Implementa las mejores prácticas de accesibilidad web (WCAG 2.1 AA).',
      category: 'web' as ProjectCategory,
      technologies: ['Nuxt.js', 'Tailwind', 'TypeScript'],
      status: 'completed' as ProjectStatus,
      year: '2025'
    },
    {
      id: 7,
      title: 'Generador de Imágenes IA',
      description: 'Aplicación web que utiliza inteligencia artificial para generar imágenes a partir de descripciones de texto.',
      fullDescription: 'Aplicación web avanzada que utiliza modelos de inteligencia artificial de última generación para generar imágenes realistas y artísticas a partir de descripciones de texto en lenguaje natural. La plataforma incluye múltiples modelos de IA (DALL-E, Stable Diffusion, Midjourney API), interfaz intuitiva con editor de prompts asistido por IA, galería personal para guardar creaciones, sistema de estilos predefinidos (fotorrealista, artístico, anime, etc.), ajustes avanzados de resolución y calidad, batch processing para múltiples imágenes, integración con redes sociales para compartir, marketplace para vender creaciones, sistema de créditos y suscripciones, API pública para desarrolladores, y módulo de upscaling con IA para mejorar resolución. Procesa más de 50,000 imágenes diarias con tiempo de respuesta promedio de 15 segundos.',
      category: 'ai' as ProjectCategory,
      technologies: ['Python', 'Flask', 'OpenAI', 'React'],
      status: 'completed' as ProjectStatus,
      year: '2024'
    }
  ],
  en: [
    {
      id: 1,
      title: 'FireSparx Website',
      description: 'Corporate website developed for FireSparx, a fire services company in Australia.',
      fullDescription: 'Corporate website developed for FireSparx, a fire services company in Australia. Features responsive design optimized for all devices, complete technical and semantic SEO implementation, real-time contact form validation, content management system integration, and automated quote modules. The project includes a custom admin panel for service management, completed projects gallery, customer testimonials system, and loading speed optimization that resulted in 40% improvement in Core Web Vitals performance.',
      category: 'web' as ProjectCategory,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      liveUrl: 'https://firesparx.com.au/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2022'
    },
    {
      id: 2,
      title: 'SimplCare',
      description: 'Digital health platform that connects patients with medical professionals.',
      fullDescription: 'Digital health platform that connects patients with medical professionals through a complete system for appointment management, digital medical records and telemedicine. The application includes advanced features like integrated HD video calls, real-time push notification system, digital prescription management, automatic laboratory integration for results, analytics dashboard for healthcare professionals, automatic billing system, and full HIPAA compliance. The backend handles over 10,000 active users with scalable architecture and data redundancy.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Express'],
      liveUrl: 'https://simplcare.info/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2023'
    },
    {
      id: 3,
      title: 'RC Analytic',
      description: 'Advanced data analysis and business intelligence system.',
      fullDescription: 'Advanced data analysis and business intelligence system with interactive dashboard that processes real-time metrics and generates automated reports. The platform integrates multiple data sources, machine learning algorithms for predictions, dynamic visualizations with D3.js, automatic alert system, multi-format report export, RESTful API for external system integration, and predictive analysis modules. Includes Big Data processing with capacity to handle millions of records, distributed cache system for performance optimization, and user-customizable dashboards with over 50 available chart types.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Vue.js', 'Python', 'Django', 'Chart.js', 'Redis'],
      liveUrl: 'https://rcanalytic.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2023'
    },
    {
      id: 4,
      title: 'Grupo PDC',
      description: 'Mass sales application for promotions and discounts.',
      fullDescription: 'Native mobile application for mass sales of promotions and discounts with complete campaign management system, dynamic product catalog and real-time sales analysis. The app includes features like geolocation for local offers, loyalty points system, personalized push notifications, multiple payment gateway integration, referral system with bonuses, QR code scanner for exclusive promotions, live customer support chat, and seller panel with detailed statistics. The backend processes over 100,000 daily transactions with complete integration to existing ERP and CRM systems.',
      category: 'mobile' as ProjectCategory,
      technologies: ['React Native', 'Laravel', 'MySQL', 'AWS'],
      liveUrl: 'https://grupopdc.com/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 5,
      title: 'GymGuard',
      description: 'Security and management system for gyms.',
      fullDescription: 'Comprehensive security and management system for gyms that combines biometric access control, real-time monitoring with IP cameras, and complete membership management with IoT technology. The system includes facial recognition access devices, real-time occupancy sensors, member mobile app with class booking, automatic billing system with reminders, equipment usage analysis through IoT sensors, admin dashboard with detailed metrics, wearable integration for exercise tracking, emergency system with panic button, and predictive equipment maintenance module. The platform handles multiple locations simultaneously with cloud synchronization.',
      category: 'fullstack' as ProjectCategory,
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Socket.io', 'IoT'],
      liveUrl: 'https://gymguard.io/',
      isPrivate: true,
      status: 'completed' as ProjectStatus,
      year: '2024'
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'Personal website with modern design, smooth animations and SEO optimized.',
      fullDescription: 'Personal website developed with cutting-edge technologies, featuring modern and minimalist design, smooth CSS and JavaScript animations, complete search engine optimization, fully responsive design that adapts to all devices, dark/light mode with preference persistence, image lazy loading, Core Web Vitals optimization with perfect Lighthouse score, Google Analytics and Search Console integration, contact form with advanced validation and anti-spam protection, integrated blog with comment system, project gallery with dynamic filters, and internationalization system for multiple languages. Implements web accessibility best practices (WCAG 2.1 AA).',
      category: 'web' as ProjectCategory,
      technologies: ['Nuxt.js', 'Tailwind', 'TypeScript'],
      status: 'completed' as ProjectStatus,
      year: '2025'
    },
    {
      id: 7,
      title: 'AI Image Generator',
      description: 'Web application that uses artificial intelligence to generate images from text descriptions.',
      fullDescription: 'Advanced web application that uses cutting-edge artificial intelligence models to generate realistic and artistic images from natural language text descriptions. The platform includes multiple AI models (DALL-E, Stable Diffusion, Midjourney API), intuitive interface with AI-assisted prompt editor, personal gallery to save creations, predefined style system (photorealistic, artistic, anime, etc.), advanced resolution and quality settings, batch processing for multiple images, social media integration for sharing, marketplace to sell creations, credits and subscription system, public API for developers, and AI upscaling module to improve resolution. Processes over 50,000 images daily with average response time of 15 seconds.',
      category: 'ai' as ProjectCategory,
      technologies: ['Python', 'Flask', 'OpenAI', 'React'],
      status: 'completed' as ProjectStatus,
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