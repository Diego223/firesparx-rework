<template>
  <section id="experience" class="min-h-screen py-20 bg-app-accent relative overflow-hidden">
    <!-- Parallax Geometric Background -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating Geometric Shapes -->
      <div class="absolute w-32 h-32 opacity-10 dark:opacity-5" 
           :style="{ transform: `translateY(${parallaxOffset * 0.3}px) rotate(${parallaxOffset * 0.1}deg)` }"
           style="top: 10%; left: 5%;">
        <div class="w-full h-full bg-gradient-to-br from-electric-400 to-mystic-500 rounded-3xl transform rotate-12"></div>
      </div>
      
      <div class="absolute w-24 h-24 opacity-15 dark:opacity-8" 
           :style="{ transform: `translateY(${parallaxOffset * -0.2}px) rotate(${-parallaxOffset * 0.05}deg)` }"
           style="top: 20%; right: 8%;">
        <div class="w-full h-full bg-gradient-to-tr from-energy-400 to-electric-500 clip-triangle"></div>
      </div>
      
      <div class="absolute w-40 h-40 opacity-8 dark:opacity-4" 
           :style="{ transform: `translateY(${parallaxOffset * 0.4}px) rotate(${parallaxOffset * 0.08}deg)` }"
           style="top: 35%; left: 85%;">
        <div class="w-full h-full bg-gradient-to-bl from-mystic-400 to-energy-500 rounded-full"></div>
      </div>
      
      <div class="absolute w-28 h-28 opacity-12 dark:opacity-6" 
           :style="{ transform: `translateY(${parallaxOffset * -0.25}px) rotate(${parallaxOffset * 0.12}deg)` }"
           style="top: 50%; left: 3%;">
        <div class="w-full h-full bg-gradient-to-tr from-electric-500 to-mystic-400 clip-hexagon"></div>
      </div>
      
      <div class="absolute w-36 h-36 opacity-10 dark:opacity-5" 
           :style="{ transform: `translateY(${parallaxOffset * 0.35}px) rotate(${-parallaxOffset * 0.06}deg)` }"
           style="top: 65%; right: 12%;">
        <div class="w-full h-full bg-gradient-to-bl from-energy-400 to-electric-600 transform rotate-45 rounded-2xl"></div>
      </div>
      
      <div class="absolute w-20 h-20 opacity-20 dark:opacity-10" 
           :style="{ transform: `translateY(${parallaxOffset * -0.15}px) rotate(${parallaxOffset * 0.15}deg)` }"
           style="top: 75%; left: 15%;">
        <div class="w-full h-full bg-gradient-to-r from-mystic-500 to-energy-500 clip-diamond"></div>
      </div>
      
      <div class="absolute w-44 h-44 opacity-6 dark:opacity-3" 
           :style="{ transform: `translateY(${parallaxOffset * 0.45}px) rotate(${parallaxOffset * 0.04}deg)` }"
           style="top: 80%; right: 5%;">
        <div class="w-full h-full bg-gradient-to-tr from-electric-400 to-energy-500 rounded-full opacity-50"></div>
      </div>
      
      <!-- Small floating dots -->
      <div class="absolute w-3 h-3 bg-electric-500 rounded-full opacity-30 dark:opacity-15 animate-float"
           :style="{ transform: `translateY(${parallaxOffset * -0.1}px)` }"
           style="top: 15%; left: 25%;"></div>
      
      <div class="absolute w-2 h-2 bg-mystic-500 rounded-full opacity-40 dark:opacity-20 animate-float-delay"
           :style="{ transform: `translateY(${parallaxOffset * 0.15}px)` }"
           style="top: 30%; right: 30%;"></div>
      
      <div class="absolute w-4 h-4 bg-energy-500 rounded-full opacity-25 dark:opacity-12 animate-float"
           :style="{ transform: `translateY(${parallaxOffset * -0.08}px)` }"
           style="top: 60%; left: 70%;"></div>
      
      <div class="absolute w-2 h-2 bg-electric-600 rounded-full opacity-35 dark:opacity-18 animate-float-delay"
           :style="{ transform: `translateY(${parallaxOffset * 0.12}px)` }"
           style="top: 85%; left: 80%;"></div>
      
      <!-- Grid pattern overlay -->
      <div class="absolute inset-0 opacity-5 dark:opacity-2"
           :style="{ transform: `translateY(${parallaxOffset * 0.05}px)` }"
           style="background-image: radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.3) 1px, transparent 0); background-size: 20px 20px;"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

      <!-- Timeline Container -->
      <div class="relative">
        <!-- Timeline Line -->
        <div class="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-electric-600 via-mystic-600 to-energy-600 rounded-full h-full hidden lg:block"></div>

        <!-- Experience Items -->
        <div class="space-y-12">
          <div
            v-for="(experience, index) in experiences"
            :key="experience.id"
            class="relative flex items-center justify-center"
            :style="{ animationDelay: `${index * 0.2}s` }"
            :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'"
          >
            <!-- Timeline Dot -->
            <div class="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white dark:bg-gray-800 border-4 border-electric-600 rounded-full z-10 hidden lg:block">
              <div class="absolute inset-1 bg-electric-600 rounded-full animate-pulse"></div>
            </div>

            <!-- Experience Card -->
            <div 
              class="w-full lg:w-5/12 group"
              :class="index % 2 === 0 ? 'lg:mr-auto lg:pr-8' : 'lg:ml-auto lg:pl-8'"
            >
              <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 transform group-hover:scale-105 relative border border-white/20 dark:border-gray-700/20">
                <!-- Status Badge -->
                <div class="absolute -top-3 -right-3">
                  <span 
                    v-if="experience.current"
                    class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                  >
                    <div class="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    {{ t.current }}
                  </span>
                </div>

                <!-- Company Logo/Icon -->
                <div class="flex items-start space-x-4 mb-4">
                  <div class="w-16 h-16 bg-gradient-to-br from-electric-500 to-mystic-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {{ experience.company.charAt(0) }}
                  </div>
                  
                  <div class="flex-1">
                    <!-- Job Title -->
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors duration-300">
                      {{ experience.title }}
                    </h3>
                    
                    <!-- Company & Location -->
                    <div class="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-600 dark:text-gray-300">
                      <div class="flex items-center space-x-2">
                        <UIcon name="i-heroicons-building-office" class="w-4 h-4" />
                        <span class="font-medium">{{ experience.company }}</span>
                      </div>
                      <div class="flex items-center space-x-2">
                        <UIcon name="i-heroicons-map-pin" class="w-4 h-4" />
                        <span>{{ experience.location }}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Duration -->
                <div class="flex items-center space-x-2 text-sm text-electric-600 dark:text-electric-400 font-medium mb-4">
                  <UIcon name="i-heroicons-calendar-days" class="w-4 h-4" />
                  <span>{{ experience.duration }}</span>
                  <span class="text-gray-400">•</span>
                  <span>{{ experience.period }}</span>
                </div>

                <!-- Description -->
                <p class="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {{ experience.description }}
                </p>

                <!-- Key Achievements -->
                <div class="mb-4">
                  <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    {{ t.keyAchievements }}:
                  </h4>
                  <ul class="space-y-2">
                    <li 
                      v-for="achievement in experience.achievements"
                      :key="achievement"
                      class="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300"
                    >
                      <div class="w-1.5 h-1.5 bg-electric-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{{ achievement }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Technologies -->
                <div>
                  <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    {{ t.technologies }}:
                  </h4>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="tech in experience.technologies"
                      :key="tech"
                      class="px-2 py-1 bg-mystic-100 dark:bg-mystic-900/30 text-mystic-700 dark:text-mystic-300 text-xs font-medium rounded-md"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>

                <!-- Arrow for desktop -->
                <div 
                  class="absolute top-8 w-4 h-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-700 transform rotate-45 hidden lg:block"
                  :class="index % 2 === 0 ? '-right-2' : '-left-2'"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Education Section -->
      <div class="mt-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 dark:border-gray-700/20">
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
          {{ t.education.title }}
        </h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Education Info -->
          <div class="space-y-4">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-gradient-to-br from-energy-500 to-energy-600 rounded-lg flex items-center justify-center text-white font-bold">
                <UIcon name="i-heroicons-academic-cap" class="w-6 h-6" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ t.education.degree }}
                </h4>
                <p class="text-gray-600 dark:text-gray-300">
                  {{ t.education.university }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ t.education.period }}
                </p>
              </div>
            </div>
            
            <div class="pl-16">
              <p class="text-gray-600 dark:text-gray-300 mb-2">
                <strong>{{ t.education.specialization }}:</strong> {{ t.education.spec }}
              </p>
              <p class="text-gray-600 dark:text-gray-300">
                <strong>{{ t.education.thesis }}:</strong> {{ t.education.thesisTitle }}
              </p>
            </div>
          </div>

          <!-- Certifications -->
          <div class="space-y-4">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <UIcon name="i-heroicons-trophy" class="w-5 h-5 mr-2 text-electric-600" />
              {{ t.certifications.title }}
            </h4>
            <div class="space-y-3">
              <div class="flex items-start space-x-3">
                <div class="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p class="text-gray-900 dark:text-white font-medium">
                    {{ t.certifications.ethereum }}
                  </p>
                  <p class="text-sm text-green-600 dark:text-green-400">{{ t.certifications.completed }}</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-2 h-2 bg-yellow-500 rounded-full mt-2 animate-pulse"></div>
                <div>
                  <p class="text-gray-900 dark:text-white font-medium">
                    {{ t.certifications.aws }}
                  </p>
                  <p class="text-sm text-yellow-600 dark:text-yellow-400">{{ t.certifications.inProgress }}</p>
                </div>
              </div>
            </div>
          </div>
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
          @click="scrollToSection('contact')"
        >
          <UIcon name="i-heroicons-envelope" class="w-5 h-5 mr-2" />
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

// Estado para animaciones y parallax
const isVisible = ref(false)
const parallaxOffset = ref(0)

// Datos de experiencia laboral con traducciones
const experiencesData = {
  es: [
    {
      id: 1,
      title: 'Lead Developer',
      company: 'Relational Coordination Analytics (RCA)',
      location: 'USA',
      duration: 'Mayo 2025 - Presente',
      period: '2+ meses',
      current: true,
      description: 'Lidero integralmente el desarrollo de software para la plataforma de análisis de coordinación relacional, desde la concepción hasta la implementación y operación.',
      achievements: [
        'Responsable total del ciclo de vida del software, incluyendo planificación, arquitectura, desarrollo front-end y back-end, QA y DevOps.',
        'Diseño e implementación de soluciones escalables, asegurando la robustez y eficiencia de la plataforma.',
        'Manejo directo de la comunicación con el cliente, traduciendo requisitos de negocio en soluciones técnicas.',
        'Definición e implementación de mejores prácticas de código y procesos de desarrollo para el equipo.'
      ],
      technologies: ['Vue.js', 'Nest.js', 'AWS', 'Docker', 'TypeScript', 'PostgreSQL', 'DevOps', 'QA', 'Arquitectura de Software']
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'Hidden Mountain Data',
      location: 'Idaho, USA',
      duration: 'Oct 2024 - Abr 2025',
      period: '6 meses',
      current: false,
      description: 'Gestión de proyectos orientados al cliente, diseño de arquitectura de sistemas y entrega de soluciones personalizadas usando tecnologías web modernas.',
      achievements: [
        'Construcción de soluciones AWS (Lambda, EC2, S3, etc) para optimizar el desarrollo de aplicaciones web.',
        'Trabajo en sistemas legacy y nuevos, asegurando calidad a través de mejores prácticas.',
        'Integración de feedback de clientes y mejoras del sistema.',
        'Implementación de arquitecturas escalables basadas en la nube.'
      ],
      technologies: ['Nuxt.js', 'Vue.js', 'Nest.js', 'Prisma ORM', 'Flutter', 'Vuetify', 'AWS']
    },
    {
      id: 3,
      title: 'Senior Front End Developer',
      company: 'PDC Group',
      location: 'Guatemala',
      duration: 'Jul 2023 - Oct 2024',
      period: '1 año 4 meses',
      current: false,
      description: 'Colaboración con diseñadores y clientes para entregar soluciones UI/UX responsivas y alineadas con el negocio, liderando equipos de desarrollo front-end.',
      achievements: [
        'Ganador del 1er lugar en competencia de la empresa por aplicación basada en IA.',
        'Creación de sistemas de diseño reutilizables para mejorar la eficiencia del desarrollo.',
        'Liderazgo de equipo en la implementación de mejores prácticas y desarrollo enfocado en el negocio.',
        'Entrega de soluciones UI/UX altamente responsivas y que impulsaron los objetivos de negocio.'
      ],
      technologies: ['Angular', 'Flutter', 'Ionic', 'HTML', 'CSS', 'JavaScript']
    },
    {
      id: 4,
      title: 'Freelancer Web - Móvil',
      company: 'Consultor Independiente', // Cambiado a "Consultor Independiente"
      location: 'Guatemala',
      duration: 'Feb 2023 - Presente',
      period: '2 años 1 mes',
      current: true,
      description: 'Creación de soluciones web personalizadas y aplicaciones móviles para diversos clientes, abarcando desde sitios WordPress hasta sistemas empresariales complejos.',
      achievements: [
        'Desarrollo de landing pages en WordPress y soluciones web a medida.',
        'Implementación de un sistema de rendimiento de ventas para Dorada ICE Cervecería.',
        'Creación de un sistema de rifas basado en puntos para mejorar el engagement de clientes.',
        'Entrega de diseños personalizados y funcionales utilizando frameworks modernos.'
      ],
      technologies: ['Angular', 'Spring Boot', 'Tailwind CSS', 'React', 'Flutter', 'WordPress']
    },
    {
      id: 5,
      title: 'Gerente de TI',
      company: 'FC Engineers & Architects',
      location: 'Guatemala',
      duration: 'Jul 2022 - Oct 2022',
      period: '4 meses',
      current: false,
      description: 'Responsable del mantenimiento de código legacy, ejecución de consultas para reportes y gestión integral de la infraestructura de servidores y TI.',
      achievements: [
        'Mantenimiento y mejora de la base de código legacy, optimizando su rendimiento.',
        'Ejecución de consultas complejas para generar reportes de inteligencia de negocios cruciales.',
        'Gestión proactiva de la infraestructura de servidores y administración de sistemas.',
        'Implementación de optimización de bases de datos y estrategias de respaldo para asegurar la continuidad operativa.'
      ],
      technologies: ['React', 'SQL', 'Flask', 'Administración de Servidores', 'Mantenimiento de Bases de Datos']
    }
  ],
  en: [
    {
      id: 1,
      title: 'Lead Developer',
      company: 'Relational Coordination Analytics (RCA)',
      location: 'USA',
      duration: 'May 2025 - Present',
      period: '2+ mos',
      current: true,
      description: 'I comprehensively lead software development for the relational coordination analytics platform, from conception to implementation and operation.',
      achievements: [
        'Full responsibility for the software lifecycle, including planning, architecture, front-end and back-end development, QA, and DevOps.',
        'Designing and implementing scalable solutions, ensuring platform robustness and efficiency.',
        'Directly managing client communication, translating business requirements into technical solutions.',
        'Defining and implementing code best practices and development processes for the team.'
      ],
      technologies: ['Vue.js', 'NestJs', 'AWS', 'Docker', 'TypeScript', 'PostgreSQL', 'DevOps', 'QA', 'Software Architecture']
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'Hidden Mountain Data',
      location: 'Idaho, USA',
      duration: 'Oct 2024 - Apr 2025',
      period: '6 mos',
      current: false,
      description: 'Managed client-facing projects, designing system architecture and delivering tailored solutions using modern web technologies.',
      achievements: [
        'Built AWS solutions (Lambda, EC2, S3, etc) to streamline web app development.',
        'Worked on legacy and new systems, ensuring quality through best practices.',
        'Integrated client feedback and system improvements.',
        'Implemented scalable cloud-based architectures.'
      ],
      technologies: ['Nuxt.js', 'Vue.js', 'NestJs', 'Prisma ORM', 'Flutter', 'Vuetify', 'AWS']
    },
    {
      id: 3,
      title: 'Senior Front End Developer',
      company: 'PDC Group',
      location: 'Guatemala',
      duration: 'Jul 2023 - Oct 2024',
      period: '1 yr 4 mos',
      current: false,
      description: 'Collaborated with designers and clients to deliver responsive, business-aligned UI/UX solutions while leading front-end development teams.',
      achievements: [
        'Won 1st prize in company competition for AI-based application.',
        'Created reusable design systems to improve development efficiency.',
        'Led a team in implementing best practices and business-focused development.',
        'Delivered highly responsive UI/UX solutions that drove business objectives.'
      ],
      technologies: ['Angular', 'Flutter', 'Ionic', 'HTML', 'CSS', 'JavaScript']
    },
    {
      id: 4,
      title: 'Web - Mobile Freelancer',
      company: 'Independent Consultant', // Changed to "Independent Consultant"
      location: 'Guatemala',
      duration: 'Feb 2023 - Present',
      period: '2 yr 1 mos',
      current: true,
      description: 'Created custom web solutions and mobile applications for various clients, ranging from WordPress sites to complex enterprise systems.',
      achievements: [
        'Developed WordPress landing pages and custom web solutions.',
        'Implemented a sales performance system for Dorada ICE Cervecería.',
        'Created a point-based raffle system to enhance client engagement.',
        'Delivered custom and functional designs using modern frameworks.'
      ],
      technologies: ['Angular', 'Spring Boot', 'Tailwind CSS', 'React', 'Flutter', 'WordPress']
    },
    {
      id: 5,
      title: 'IT Manager',
      company: 'FC Engineers & Architects',
      location: 'Guatemala',
      duration: 'Jul 2022 - Oct 2022',
      period: '4 mos',
      current: false,
      description: 'Responsible for maintaining legacy code, executing reporting queries, and comprehensive management of server infrastructure and IT operations.',
      achievements: [
        'Maintained and improved legacy codebase, optimizing its performance.',
        'Executed complex queries to generate crucial business intelligence reports.',
        'Proactively managed server infrastructure and system administration.',
        'Implemented database optimization and backup strategies to ensure operational continuity.'
      ],
      technologies: ['React', 'SQL', 'Flask', 'Server Management', 'Database Maintenance']
    }
  ]
}

// Traducciones
const translations = {
  es: {
    title: 'Experiencia Profesional',
    subtitle: 'Mi trayectoria profesional desarrollando soluciones tecnológicas innovadoras',
    current: 'Actual',
    keyAchievements: 'Logros Clave',
    technologies: 'Tecnologías',
    education: {
      title: 'Educación',
      degree: 'Ingeniería en Ciencias de la Computación y TI',
      university: 'Universidad del Valle de Guatemala',
      period: 'Ene 2019 - Nov 2023 (5 años)',
      specialization: 'Especialización',
      spec: 'Desarrollo de videojuegos',
      thesis: 'Tesis',
      thesisTitle: '"Generador de historias literarias a partir de una imagen" IA - Orientado a UI/UX'
    },
    certifications: {
      title: 'Certificaciones',
      ethereum: 'Ethereum and Solidity: The Complete Developer\'s Guide',
      aws: 'AWS Cloud Architect Certification',
      completed: 'Completado',
      inProgress: 'En progreso'
    },
    cta: {
      text: '¿Interesado en trabajar conmigo?',
      button: 'Contáctame'
    }
  },
  en: {
    title: 'Professional Experience',
    subtitle: 'My professional journey developing innovative technological solutions',
    current: 'Current',
    keyAchievements: 'Key Achievements',
    technologies: 'Technologies',
    education: {
      title: 'Education',
      degree: 'Computer Science and IT Engineering',
      university: 'Universidad del Valle de Guatemala',
      period: 'Jan 2019 - Nov 2023 (5 years)',
      specialization: 'Specialization',
      spec: 'Video game development',
      thesis: 'Thesis',
      thesisTitle: '"Literary story generator from an image" AI - UI/UX Oriented'
    },
    certifications: {
      title: 'Certifications',
      ethereum: 'Ethereum and Solidity: The Complete Developer\'s Guide',
      aws: 'AWS Cloud Architect Certification',
      completed: 'Completed',
      inProgress: 'In Progress'
    },
    cta: {
      text: 'Interested in working with me?',
      button: 'Contact Me'
    }
  }
}

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

const experiences = computed(() => experiencesData[props.lang as keyof typeof experiencesData] || experiencesData.es)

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

// Efecto parallax
const handleScroll = () => {
  const scrolled = window.pageYOffset
  const experienceSection = document.getElementById('experience')
  if (experienceSection) {
    const rect = experienceSection.getBoundingClientRect()
    const sectionTop = window.pageYOffset + rect.top
    const sectionHeight = rect.height
    
    // Calcular el offset basado en la posición de scroll relativa a la sección
    if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
      parallaxOffset.value = (scrolled - sectionTop + window.innerHeight) * 0.5
    }
  }
}

// Intersection Observer para activar animaciones
onMounted(() => {
  // Agregar listener para el efecto parallax
  window.addEventListener('scroll', handleScroll, { passive: true })
  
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

  const experienceSection = document.getElementById('experience')
  if (experienceSection) {
    observer.observe(experienceSection)
  }

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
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

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes float-delay {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delay {
  animation: float-delay 8s ease-in-out infinite;
  animation-delay: 2s;
}

/* Custom clip paths for geometric shapes */
.clip-triangle {
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.clip-hexagon {
  clip-path: polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%);
}

.clip-diamond {
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

/* Glassmorphism effect for cards */
.bg-white\/80 {
  background-color: rgba(255, 255, 255, 0.8);
}

.dark .dark\:bg-gray-800\/80 {
  background-color: rgba(31, 41, 55, 0.8);
}

/* Enhanced backdrop blur */
.backdrop-blur-sm {
  backdrop-filter: blur(8px);
}
</style>