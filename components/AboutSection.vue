<template>
  <section id="about" class="min-h-screen py-20 bg-app-secondary">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Title -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {{ t.title }}
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-electric-600 to-mystic-600 mx-auto rounded-full"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left side - Photo and info -->
        <div class="space-y-8">
          <!-- Profile Image -->
          <div class="relative mx-auto lg:mx-0 w-80 h-80">
            <div class="absolute inset-0 bg-gradient-to-br from-electric-600 to-mystic-600 rounded-2xl transform rotate-6"></div>
            <div class="relative bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-xl">
              <img 
                src="~/public/assets/selfie2.jpg" 
                alt="Diego Crespo"
                class="w-full h-75 object-cover rounded-xl"
              />
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="grid grid-cols-2 gap-6">
            <div class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div class="text-2xl font-bold text-electric-600 dark:text-electric-400">{{ t.stats.experience }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">{{ t.stats.experienceLabel }}</div>
            </div>
            <div class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <div class="text-2xl font-bold text-mystic-600 dark:text-mystic-400">{{ t.stats.projects }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">{{ t.stats.projectsLabel }}</div>
            </div>
          </div>
        </div>

        <!-- Right side - Text content -->
        <div class="space-y-6">
          <!-- Main description -->
          <div class="space-y-4">
            <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ t.description.paragraph1 }}
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ t.description.paragraph2 }}
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ t.description.paragraph3 }}
            </p>
          </div>

          <!-- Skills highlights -->
          <div class="space-y-4">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              {{ t.skillsTitle }}
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div 
                v-for="skill in t.skillsList" 
                :key="skill"
                class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
              >
                <div class="w-2 h-2 bg-electric-600 rounded-full"></div>
                <span class="text-gray-700 dark:text-gray-300">{{ skill }}</span>
              </div>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 pt-6">
            <UButton 
              size="lg"
              class="bg-electric-600 hover:bg-electric-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              @click="downloadCV"
              :disabled="isDownloading"
            >
              <UIcon 
                :name="isDownloading ? 'i-heroicons-arrow-path' : 'i-heroicons-arrow-down-tray'" 
                class="w-5 h-5 mr-2" 
                :class="{ 'animate-spin': isDownloading }"
              />
              {{ isDownloading ? t.downloading : t.downloadCV }}
            </UButton>
            
            <UButton 
              variant="outline"
              size="lg"
              class="border-mystic-600 text-mystic-600 hover:bg-mystic-600 hover:text-white dark:border-mystic-400 dark:text-mystic-400 dark:hover:bg-mystic-500 transition-all duration-300"
              @click="scrollToSection('contact')"
            >
              <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5 mr-2" />
              {{ t.letsTalk }}
            </UButton>
          </div>
        </div>
      </div>

      <!-- Values/Principles Section -->
      <div class="mt-20">
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">
          {{ t.valuesTitle }}
        </h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="(value, index) in t.values" 
            :key="index"
            class="text-center p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
          >
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-electric-600 to-mystic-600 rounded-full flex items-center justify-center">
              <UIcon :name="value.icon" class="w-8 h-8 text-white" />
            </div>
            <h4 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {{ value.title }}
            </h4>
            <p class="text-gray-600 dark:text-gray-300">
              {{ value.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Importar el CV desde assets
import cvFile from '~/public/assets/Diego Crespo CV.pdf'

// Props para recibir el idioma desde el componente padre
interface Props {
  lang?: string
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'es'
})

// Estado para el loading de descarga
const isDownloading = ref(false)

// Traducciones de la sección About
const translations = {
  es: {
    title: 'Sobre Mí',
    description: {
      paragraph1: 'Soy Diego Crespo, un desarrollador Full Stack apasionado con experiencia en la creación de aplicaciones web modernas y escalables. Mi enfoque se centra en escribir código limpio, eficiente y mantenible.',
      paragraph2: 'Con sólidos conocimientos en tecnologías frontend y backend, disfruto enfrentándome a nuevos desafíos y aprendiendo continuamente. Me especializo en JavaScript, Python y tecnologías de la nube.',
      paragraph3: 'Cuando no estoy programando, me gusta explorar nuevas tecnologías, contribuir a proyectos de código abierto y compartir conocimientos con la comunidad de desarrolladores.'
    },
    stats: {
      experience: '3+',
      experienceLabel: 'Años de Experiencia',
      projects: '50+',
      projectsLabel: 'Proyectos Completados'
    },
    skillsTitle: 'Especialidades Técnicas',
    skillsList: [
      'Desarrollo Full Stack',
      'Arquitectura de Software',
      'Bases de Datos',
      'DevOps & Cloud',
      'UI/UX Design',
      'Metodologías Ágiles'
    ],
    downloadCV: 'Descargar CV',
    downloading: 'Descargando...',
    letsTalk: 'Hablemos',
    valuesTitle: 'Mis Principios',
    values: [
      {
        icon: 'i-heroicons-code-bracket',
        title: 'Código Limpio',
        description: 'Escribo código que es fácil de leer, mantener y escalar para el futuro.'
      },
      {
        icon: 'i-heroicons-light-bulb',
        title: 'Innovación',
        description: 'Siempre busco soluciones creativas y tecnologías emergentes para resolver problemas.'
      },
      {
        icon: 'i-heroicons-users',
        title: 'Colaboración',
        description: 'Creo en el poder del trabajo en equipo y la comunicación efectiva.'
      }
    ]
  },
  en: {
    title: 'About Me',
    description: {
      paragraph1: 'I\'m Diego Crespo, a passionate Full Stack developer with experience in creating modern and scalable web applications. My focus is on writing clean, efficient, and maintainable code.',
      paragraph2: 'With solid knowledge in frontend and backend technologies, I enjoy facing new challenges and continuously learning. I specialize in JavaScript, Python, and cloud technologies.',
      paragraph3: 'When I\'m not coding, I enjoy exploring new technologies, contributing to open source projects, and sharing knowledge with the developer community.'
    },
    stats: {
      experience: '3+',
      experienceLabel: 'Years of Experience',
      projects: '50+',
      projectsLabel: 'Projects Completed'
    },
    skillsTitle: 'Technical Specialties',
    skillsList: [
      'Full Stack Development',
      'Software Architecture',
      'Databases',
      'DevOps & Cloud',
      'UI/UX Design',
      'Agile Methodologies'
    ],
    downloadCV: 'Download CV',
    downloading: 'Downloading...',
    letsTalk: 'Let\'s Talk',
    valuesTitle: 'My Principles',
    values: [
      {
        icon: 'i-heroicons-code-bracket',
        title: 'Clean Code',
        description: 'I write code that is easy to read, maintain, and scale for the future.'
      },
      {
        icon: 'i-heroicons-light-bulb',
        title: 'Innovation',
        description: 'I always look for creative solutions and emerging technologies to solve problems.'
      },
      {
        icon: 'i-heroicons-users',
        title: 'Collaboration',
        description: 'I believe in the power of teamwork and effective communication.'
      }
    ]
  }
}

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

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

// Función mejorada para descargar CV
const downloadCV = async () => {
  try {
    isDownloading.value = true
    
    // Crear un elemento <a> temporal para la descarga
    const link = document.createElement('a')
    link.href = cvFile
    link.download = 'Diego_Crespo_CV.pdf' // Nombre del archivo al descargar
    link.style.display = 'none'
    
    // Agregar al DOM, hacer click y remover
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Pequeño delay para mejor UX
    await new Promise(resolve => setTimeout(resolve, 1000))
    
  } catch (error) {
    console.error('Error al descargar el CV:', error)
    // Aquí podrías mostrar una notificación de error
    alert('Error al descargar el CV. Por favor, inténtalo de nuevo.')
  } finally {
    isDownloading.value = false
  }
}
</script>