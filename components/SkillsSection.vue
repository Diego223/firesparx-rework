<template>
  <section id="skills" class="min-h-screen py-20 bg-app-accent relative overflow-hidden">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 class="text-center text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {{ t.title }}
        </h2>
        <div class="text-center mb-16">
        <h1 class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
           :class="isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'">
          {{ t.subtitle }}
        </h1>
      </div>

      <!-- Skills Categories con cards uniformes -->
      <div class="space-y-24">
        <!-- Frontend Skills -->
        <div class="skills-category">
          <div class="category-header" :class="isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-10'">
            <div class="category-icon-container">
              <UIcon name="i-heroicons-computer-desktop" class="category-icon text-electric-600" />
            </div>
            <h3 class="category-title">{{ t.categories.frontend.title }}</h3>
            <div class="category-decoration"></div>
          </div>
          
          <div class="skills-grid-uniform">
            <div 
              v-for="(skill, index) in t.categories.frontend.skills" 
              :key="skill.name"
              class="skill-item-uniform frontend"
              :style="{ animationDelay: `${index * 0.05}s` }"
              :class="isVisible ? 'animate-skill-float' : 'opacity-0 scale-50'"
              @mouseenter="playHoverSound"
            >
              <div class="skill-inner-uniform">
                <div class="skill-logo-wrapper-uniform">
                  <img 
                    :src="skill.logo" 
                    :alt="`${skill.name} logo`"
                    class="skill-logo-uniform"
                    @error="(e) => handleImageError(e, skill.name)"
                    @load="handleImageLoad"
                  />
                  <div class="skill-fallback-uniform frontend-fallback">
                    {{ getInitials(skill.name) }}
                  </div>
                </div>
                <span class="skill-name-uniform">{{ skill.name }}</span>
                <div class="skill-hover-effect-uniform frontend-hover"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Backend Skills -->
        <div class="skills-category">
          <div class="category-header" :class="isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-10'">
            <div class="category-decoration right"></div>
            <h3 class="category-title">{{ t.categories.backend.title }}</h3>
            <div class="category-icon-container">
              <UIcon name="i-heroicons-server" class="category-icon text-mystic-600" />
            </div>
          </div>
          
          <div class="skills-grid-uniform">
            <div 
              v-for="(skill, index) in t.categories.backend.skills" 
              :key="skill.name"
              class="skill-item-uniform backend"
              :style="{ animationDelay: `${(index + 4) * 0.05}s` }"
              :class="isVisible ? 'animate-skill-float' : 'opacity-0 scale-50'"
              @mouseenter="playHoverSound"
            >
              <div class="skill-inner-uniform">
                <div class="skill-logo-wrapper-uniform">
                  <img 
                    :src="skill.logo" 
                    :alt="`${skill.name} logo`"
                    class="skill-logo-uniform"
                    @error="(e) => handleImageError(e, skill.name)"
                    @load="handleImageLoad"
                  />
                  <div class="skill-fallback-uniform backend-fallback">
                    {{ getInitials(skill.name) }}
                  </div>
                </div>
                <span class="skill-name-uniform">{{ skill.name }}</span>
                <div class="skill-hover-effect-uniform backend-hover"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tools & Technologies -->
        <div class="tools-section">
          <div class="category-header centered" :class="isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'">
            <div class="category-icon-container">
              <UIcon name="i-heroicons-wrench-screwdriver" class="category-icon text-energy-600" />
            </div>
            <h3 class="category-title">{{ t.categories.tools.title }}</h3>
          </div>
          
          <!-- Tools Grid usando el mismo estilo -->
          <div class="skills-grid-uniform">
            <div 
              v-for="(tool, index) in t.categories.tools.items" 
              :key="tool.name"
              class="skill-item-uniform tools"
              :style="{ animationDelay: `${(index + 8) * 0.05}s` }"
              :class="isVisible ? 'animate-skill-float' : 'opacity-0 scale-50'"
              @mouseenter="playToolHover"
            >
              <div class="skill-inner-uniform">
                <div class="skill-logo-wrapper-uniform">
                  <img 
                    :src="tool.logo" 
                    :alt="`${tool.name} logo`"
                    class="skill-logo-uniform"
                    @error="(e) => handleImageError(e, tool.name)"
                    @load="handleImageLoad"
                  />
                  <div class="skill-fallback-uniform tools-fallback">
                    {{ getInitials(tool.name) }}
                  </div>
                </div>
                <span class="skill-name-uniform">{{ tool.name }}</span>
                <div class="skill-hover-effect-uniform tools-hover"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Additional Skills mejorado -->
        <div class="additional-skills-section" :class="isVisible ? 'animate-fade-in-up' : 'opacity-0'">
          <div class="glass-container">
            <div class="glass-header">
              <h3 class="glass-title">{{ t.additionalSkills.title }}</h3>
            </div>
            
            <div class="additional-skills-grid">
              <div 
                v-for="(category, index) in t.additionalSkills.categories" 
                :key="category.name"
                class="skill-category-card"
                :style="{ animationDelay: `${(index + 12) * 0.2}s` }"
                :class="isVisible ? 'animate-card-rise' : 'opacity-0 translate-y-8'"
              >
                <div class="category-card-inner">
                  <div class="category-header-mini">
                    <div class="mini-icon-wrapper">
                      <UIcon :name="category.icon" class="mini-icon" />
                    </div>
                    <h4 class="category-name">{{ category.name }}</h4>
                  </div>
                  
                  <div class="skills-list">
                    <div 
                      v-for="(skill, skillIndex) in category.skills" 
                      :key="skill"
                      class="skill-item"
                      :style="{ animationDelay: `${(index * 4 + skillIndex) * 0.1}s` }"
                    >
                      <div class="skill-bullet"></div>
                      <span class="skill-text">{{ skill }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Call to Action mejorado -->
        <div class="cta-section" :class="isVisible ? 'animate-cta-reveal' : 'opacity-0'">
          <div class="cta-content">
            <p class="cta-text">{{ t.cta.text }}</p>
            
            <div class="cta-button-wrapper">
              <UButton 
                size="lg"
                class="cta-button"
                @click="scrollToSection('projects')"
                @mouseenter="playButtonHover"
              >
                <div class="button-content">
                  <UIcon name="i-heroicons-eye" class="button-icon" />
                  <span>{{ t.cta.button }}</span>
                  <div class="button-shine"></div>
                </div>
              </UButton>
              
              <!-- Efectos de partículas en el botón -->
              <div class="button-particles">
                <div v-for="i in 6" :key="i" class="button-particle" :style="getButtonParticleStyle(i)"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  lang?: string
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'es'
})

const isVisible = ref(false)

// Traducciones (mantengo las mismas que tenías)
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
    cta: {
      text: 'Want to see these skills in action?',
      button: 'View My Projects'
    }
  }
}

const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

// Funciones de utilidad
const getInitials = (name: string): string => {
  return name
    .split(/[\s\.\-\/]/)
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2)
}

const handleImageLoad = (event: Event) => {
  const img = event.target as HTMLImageElement
  const fallback = img.nextElementSibling as HTMLElement
  if (fallback) {
    fallback.style.opacity = '0'
  }
}

const handleImageError = (event: Event, skillName: string) => {
  const img = event.target as HTMLImageElement
  const fallback = img.nextElementSibling as HTMLElement
  
  if (fallback) {
    img.style.opacity = '0'
    fallback.style.opacity = '1'
  }
}

// Funciones para efectos de botón
const getButtonParticleStyle = (index: number) => {
  const angle = (index * 60) + Math.random() * 30
  const delay = index * 0.1
  
  return {
    '--angle': `${angle}deg`,
    animationDelay: `${delay}s`
  }
}

// Funciones de sonido/feedback (opcional)
const playHoverSound = () => {
  // Aquí podrías agregar efectos de sonido
}

const playToolHover = () => {
  // Efecto específico para herramientas
}

const playButtonHover = () => {
  // Efecto para el botón
}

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

// Intersection Observer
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
/* Animaciones de título */
.skill-title-container {
  perspective: 1000px;
}

.animated-gradient {
  background: linear-gradient(
    45deg,
    var(--color-tech-500),
    var(--color-electric-500),
    var(--color-mystic-500),
    var(--color-energy-500),
    var(--color-tech-500)
  );
  background-size: 300% 300%;
  animation: gradientShift 4s ease-in-out infinite;
}

.title-underline {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background: var(--color-electric-500);
  animation: underlineExpand 1s ease-out 0.5s forwards;
}

.animated-bar {
  transition: transform 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Categorías de habilidades */
.skills-category {
  margin-bottom: 4rem;
}

.category-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
  gap: 1rem;
  position: relative;
}

.category-header.centered {
  justify-content: center;
}

.category-icon-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-icon {
  width: 2.5rem;
  height: 2.5rem;
  z-index: 2;
  position: relative;
}

.category-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  text-align: center;
}

.dark .category-title {
  color: white;
}

.category-decoration {
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-electric-500), transparent);
  animation: decorationSlide 3s ease-in-out infinite;
}

.category-decoration {
  left: 0;
  width: 200px;
}

.category-decoration.right {
  right: 0;
  width: 200px;
}

/* Grid uniforme para todas las skills */
.skills-grid-uniform {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.skill-item-uniform {
  position: relative;
  height: 120px;
}

.skill-inner-uniform {
  position: relative;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(255, 255, 255, 0.3);
  overflow: hidden;
}

.dark .skill-inner-uniform {
  background: rgba(55, 65, 81, 0.9);
  border-color: rgba(75, 85, 99, 0.3);
}

.skill-item-uniform:hover .skill-inner-uniform {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

.skill-logo-wrapper-uniform {
  position: relative;
  width: 40px;
  height: 40px;
}

.skill-logo-uniform {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: all 0.3s ease;
}

.skill-fallback-uniform {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.frontend-fallback {
  background: linear-gradient(135deg, var(--color-electric-500), var(--color-tech-500));
}

.backend-fallback {
  background: linear-gradient(135deg, var(--color-mystic-500), var(--color-energy-500));
}

.tools-fallback {
  background: linear-gradient(135deg, var(--color-energy-500), var(--color-electric-500));
}

.skill-name-uniform {
  font-size: 0.75rem;
  font-weight: 500;
  color: #4b5563;
  text-align: center;
  transition: color 0.3s ease;
  line-height: 1.2;
}

.dark .skill-name-uniform {
  color: #d1d5db;
}

.skill-item-uniform:hover .skill-name-uniform {
  color: #1f2937;
}

.dark .skill-item-uniform:hover .skill-name-uniform {
  color: white;
}

.skill-hover-effect-uniform {
  position: absolute;
  inset: 0;
  opacity: 0;
  border-radius: 1rem;
  transition: opacity 0.3s ease;
}

.skill-item-uniform:hover .skill-hover-effect-uniform {
  opacity: 0.1;
}

.frontend-hover {
  background: linear-gradient(45deg, var(--color-electric-500), var(--color-tech-500));
}

.backend-hover {
  background: linear-gradient(45deg, var(--color-mystic-500), var(--color-energy-500));
}

.tools-hover {
  background: linear-gradient(45deg, var(--color-energy-500), var(--color-electric-500));
}

/* Tools section styling */
.tools-section {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  backdrop-filter: blur(10px);
  border-radius: 2rem;
  padding: 3rem 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark .tools-section {
  background: linear-gradient(135deg, rgba(31, 41, 55, 0.8), rgba(31, 41, 55, 0.4));
  border-color: rgba(75, 85, 99, 0.3);
}

/* Additional Skills Glass Container */
.additional-skills-section {
  margin-top: 4rem;
}

.glass-container {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.25),
    rgba(255, 255, 255, 0.1)
  );
  backdrop-filter: blur(20px);
  border-radius: 2rem;
  padding: 3rem 2rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
}

.dark .glass-container {
  background: linear-gradient(135deg, 
    rgba(31, 41, 55, 0.8),
    rgba(31, 41, 55, 0.4)
  );
  border-color: rgba(75, 85, 99, 0.3);
}

.glass-header {
  text-align: center;
  margin-bottom: 2.5rem;
  position: relative;
}

.glass-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  position: relative;
  display: inline-block;
}

.dark .glass-title {
  color: white;
}

.additional-skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.skill-category-card {
  position: relative;
}

.category-card-inner {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.4);
  transition: all 0.4s ease;
  height: 100%;
}

.dark .category-card-inner {
  background: rgba(55, 65, 81, 0.6);
  border-color: rgba(75, 85, 99, 0.4);
}

.skill-category-card:hover .category-card-inner {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.category-header-mini {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.mini-icon-wrapper {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-electric-500), var(--color-mystic-500));
  border-radius: 0.75rem;
}

.mini-icon {
  width: 24px;
  height: 24px;
  color: white;
  z-index: 2;
}

.category-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
}

.dark .category-name {
  color: white;
}

.skills-list {
  space-y: 0.75rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  opacity: 0;
  animation: skillItemFadeIn 0.6s ease-out forwards;
}

.skill-bullet {
  width: 6px;
  height: 6px;
  background: var(--color-electric-500);
  border-radius: 50%;
  flex-shrink: 0;
  position: relative;
}

.skill-bullet::before {
  content: '';
  position: absolute;
  inset: -3px;
  background: var(--color-electric-500);
  border-radius: 50%;
  opacity: 0.3;
  animation: bulletPulse 2s ease-in-out infinite;
}

.skill-text {
  color: #4b5563;
  font-size: 0.95rem;
  transition: color 0.3s ease;
}

.dark .skill-text {
  color: #d1d5db;
}

.skill-category-card:hover .skill-text {
  color: #1f2937;
}

.dark .skill-category-card:hover .skill-text {
  color: white;
}

/* CTA Section */
.cta-section {
  text-align: center;
  margin-top: 4rem;
  position: relative;
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
}

.cta-text {
  font-size: 1.5rem;
  color: #4b5563;
  margin-bottom: 2rem;
  font-weight: 500;
}

.dark .cta-text {
  color: #d1d5db;
}

.cta-button-wrapper {
  position: relative;
  display: inline-block;
}

.cta-button {
  background: linear-gradient(135deg, var(--color-electric-600), var(--color-mystic-600));
  border: none;
  padding: 1rem 2.5rem;
  border-radius: 3rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
  box-shadow: 
    0 10px 30px rgba(59, 130, 246, 0.3),
    0 5px 15px rgba(139, 92, 246, 0.2);
}

.cta-button:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 
    0 20px 40px rgba(59, 130, 246, 0.4),
    0 10px 20px rgba(139, 92, 246, 0.3);
}

.button-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  position: relative;
  z-index: 2;
}

.button-icon {
  width: 1.25rem;
  height: 1.25rem;
  transition: transform 0.3s ease;
}

.cta-button:hover .button-icon {
  transform: scale(1.2);
}

.button-shine {
  position: absolute;
  top: -100%;
  left: -100%;
  width: 300%;
  height: 300%;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 70%
  );
  transition: transform 0.6s ease;
  transform: translateX(-100%) translateY(-100%);
}

.cta-button:hover .button-shine {
  transform: translateX(100%) translateY(100%);
}

.button-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.button-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: var(--color-electric-400);
  border-radius: 50%;
  opacity: 0;
  animation: buttonParticle 2s ease-out infinite;
}

/* Animaciones */
@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes underlineExpand {
  from { width: 0; }
  to { width: 60px; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

@keyframes decorationSlide {
  0%, 100% { transform: translateX(-50px); opacity: 0; }
  50% { transform: translateX(0); opacity: 1; }
}

@keyframes skillItemFadeIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes bulletPulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.5); opacity: 0.6; }
}

@keyframes buttonParticle {
  0% {
    opacity: 0;
    transform: rotate(var(--angle)) translateY(0) scale(0);
  }
  50% {
    opacity: 1;
    transform: rotate(var(--angle)) translateY(-30px) scale(1);
  }
  100% {
    opacity: 0;
    transform: rotate(var(--angle)) translateY(-60px) scale(0);
  }
}

/* Animaciones de entrada */
@keyframes animate-fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes animate-slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes animate-slide-in-right {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes animate-skill-float {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.5);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes animate-card-rise {
  from {
    opacity: 0;
    transform: translateY(40px) rotateX(10deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0);
  }
}

@keyframes animate-cta-reveal {
  from {
    opacity: 0;
    transform: translateY(50px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Clases de animación */
.animate-fade-in-up {
  animation: animate-fade-in-up 0.8s ease-out forwards;
}

.animate-slide-in-left {
  animation: animate-slide-in-left 0.8s ease-out forwards;
}

.animate-slide-in-right {
  animation: animate-slide-in-right 0.8s ease-out forwards;
}

.animate-skill-float {
  animation: animate-skill-float 0.5s ease-out forwards;
}

.animate-card-rise {
  animation: animate-card-rise 0.7s ease-out forwards;
}

.animate-cta-reveal {
  animation: animate-cta-reveal 1s ease-out forwards;
}

/* Delays para efectos escalonados */
.delay-300 { animation-delay: 0.3s; }

/* Responsive */
@media (max-width: 768px) {
  .skills-grid-uniform {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 1rem;
  }
  
  .additional-skills-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .category-header {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .category-decoration {
    display: none;
  }
  
  .glass-container {
    padding: 2rem 1rem;
  }
  
  .skill-item-uniform {
    height: 100px;
  }
  
  .skill-logo-wrapper-uniform {
    width: 32px;
    height: 32px;
  }
}

@media (max-width: 480px) {
  .skills-grid-uniform {
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  }
  
  .skill-item-uniform {
    height: 90px;
  }
  
  .skill-logo-wrapper-uniform {
    width: 28px;
    height: 28px;
  }
  
  .skill-name-uniform {
    font-size: 0.7rem;
  }
}
</style>