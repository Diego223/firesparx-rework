<template>
  <section id="contact" class="min-h-screen py-20 bg-app-secondary">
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

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Information -->
        <div class="space-y-8" :class="isVisible ? 'animate-fade-in-left' : 'opacity-0'">
          <div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {{ t.getInTouch }}
            </h3>
            <p class="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {{ t.description }}
            </p>
          </div>

          <!-- Contact Cards -->
          <div class="space-y-6">
            <!-- Email -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-electric-500 to-electric-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-envelope" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{{ t.contact.email.title }}</h4>
                <a 
                  :href="`mailto:${contactEmail}`"
                  class="text-electric-600 dark:text-electric-400 hover:text-electric-700 dark:hover:text-electric-300 transition-colors"
                >
                  {{ contactEmail }}
                </a>
              </div>
            </div>

            <!-- Phone -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-mystic-500 to-mystic-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-phone" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{{ t.contact.phone.title }}</h4>
                <a 
                  href="tel:+50241160135"
                  class="text-mystic-600 dark:text-mystic-400 hover:text-mystic-700 dark:hover:text-mystic-300 transition-colors"
                >
                  +502 4116-0135
                </a>
              </div>
            </div>

            <!-- Location -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-energy-500 to-energy-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-map-pin" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{{ t.contact.location.title }}</h4>
                <p class="text-energy-600 dark:text-energy-400">Guatemala</p>
              </div>
            </div>

            <!-- LinkedIn -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-user-group" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">LinkedIn</h4>
                <a 
                  href="https://www.linkedin.com/in/diego-crespo-b06592214"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  diego-crespo-b06592214
                </a>
              </div>
            </div>
          </div>

          <!-- Social Links -->
          <div class="pt-8">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {{ t.followMe }}
            </h4>
            <div class="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/diego-crespo-b06592214"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <UIcon name="i-heroicons-user-group" class="w-6 h-6" />
              </a>
              <a
                href="https://github.com/Diego223"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-gray-800 hover:bg-gray-900 text-white rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <UIcon name="i-heroicons-code-bracket" class="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="space-y-8" :class="isVisible ? 'animate-fade-in-right' : 'opacity-0'">
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {{ t.sendMessage }}
            </h3>

            <!-- Success Message -->
            <div v-if="showSuccess" class="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
              <div class="flex items-center">
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                <p class="text-green-800 dark:text-green-200">{{ t.successMessage }}</p>
              </div>
            </div>

            <!-- Error Message -->
            <div v-if="showError" class="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <div class="flex items-center">
                <UIcon name="i-heroicons-x-circle" class="w-5 h-5 text-red-600 dark:text-red-400 mr-3" />
                <p class="text-red-800 dark:text-red-200">{{ t.errorMessage }}</p>
              </div>
            </div>

            <form @submit.prevent="sendEmail" class="space-y-6">
              <!-- Name -->
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.name }} *
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-500 dark:bg-gray-700 dark:text-white transition-colors"
                  :placeholder="t.form.namePlaceholder"
                />
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.email }} *
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-500 dark:bg-gray-700 dark:text-white transition-colors"
                  :placeholder="t.form.emailPlaceholder"
                />
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.subject }} *
                </label>
                <input
                  id="subject"
                  v-model="form.subject"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-500 dark:bg-gray-700 dark:text-white transition-colors"
                  :placeholder="t.form.subjectPlaceholder"
                />
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.message }} *
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="5"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-500 dark:bg-gray-700 dark:text-white transition-colors resize-none"
                  :placeholder="t.form.messagePlaceholder"
                ></textarea>
              </div>

              <div class="w-full flex justify-center">
                <UButton
                  type="submit"
                  size="lg"
                  :disabled="isSubmitting"
                  class="bg-gradient-to-r from-electric-600 to-mystic-600 hover:from-electric-700 hover:to-mystic-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <UIcon 
                    :name="isSubmitting ? 'i-heroicons-arrow-path' : 'i-heroicons-paper-airplane'" 
                    class="w-5 h-5 mr-2" 
                    :class="{ 'animate-spin': isSubmitting }"
                  />
                  {{ isSubmitting ? t.form.sending : t.form.send }}
                </UButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import emailjs from '@emailjs/browser'

// Props para recibir el idioma desde el componente padre
interface Props {
  lang?: string
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'es'
})

// Configuración usando variables de entorno
const config = useRuntimeConfig()

// Estados reactivos
const isVisible = ref(false)
const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

// Variables de configuración desde el entorno
const emailjsConfig = {
  serviceId: config.public.emailjsServiceId,
  templateId: config.public.emailjsTemplateId,
  publicKey: config.public.emailjsPublicKey
}

const contactEmail = config.public.contactEmail

// Formulario
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

// Traducciones
const translations = {
  es: {
    title: 'Contacto',
    subtitle: 'Estoy siempre interesado en nuevas oportunidades y proyectos emocionantes. ¡Hablemos!',
    getInTouch: 'Ponte en Contacto',
    description: 'Ya sea que tengas una pregunta, una propuesta de proyecto, o simplemente quieras saludar, me encantaría escuchar de ti. Respondo a todos los mensajes dentro de 24 horas.',
    sendMessage: 'Enviar Mensaje',
    followMe: 'Sígueme',
    contact: {
      email: {
        title: 'Correo Electrónico'
      },
      phone: {
        title: 'Teléfono'
      },
      location: {
        title: 'Ubicación'
      }
    },
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre completo',
      email: 'Correo Electrónico',
      emailPlaceholder: 'tu@email.com',
      subject: 'Asunto',
      subjectPlaceholder: '¿De qué se trata tu mensaje?',
      message: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre tu proyecto o pregunta...',
      send: 'Enviar Mensaje',
      sending: 'Enviando...'
    },
    successMessage: '¡Mensaje enviado exitosamente! Te responderé pronto.',
    errorMessage: 'Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.'
  },
  en: {
    title: 'Contact',
    subtitle: 'I\'m always interested in new opportunities and exciting projects. Let\'s talk!',
    getInTouch: 'Get in Touch',
    description: 'Whether you have a question, a project proposal, or just want to say hello, I\'d love to hear from you. I respond to all messages within 24 hours.',
    sendMessage: 'Send Message',
    followMe: 'Follow Me',
    contact: {
      email: {
        title: 'Email'
      },
      phone: {
        title: 'Phone'
      },
      location: {
        title: 'Location'
      }
    },
    form: {
      name: 'Name',
      namePlaceholder: 'Your full name',
      email: 'Email',
      emailPlaceholder: 'your@email.com',
      subject: 'Subject',
      subjectPlaceholder: 'What is your message about?',
      message: 'Message',
      messagePlaceholder: 'Tell me about your project or question...',
      send: 'Send Message',
      sending: 'Sending...'
    },
    successMessage: 'Message sent successfully! I\'ll get back to you soon.',
    errorMessage: 'There was an error sending the message. Please try again.'
  }
}

// Computed para obtener las traducciones según el idioma
const t = computed(() => translations[props.lang as keyof typeof translations] || translations.es)

// Función para enviar email usando EmailJS
const sendEmail = async () => {
  // Verificar que las variables de entorno estén configuradas
  if (!emailjsConfig.serviceId || !emailjsConfig.templateId || !emailjsConfig.publicKey) {
    console.error('EmailJS configuration is missing. Please check your environment variables.')
    showError.value = true
    setTimeout(() => showError.value = false, 5000)
    return
  }

  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false

  try {
    console.log('Iniciando envío de email...')
    
    // Parámetros del template
    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject,
      message: form.message,
      to_email: contactEmail,
      reply_to: form.email
    }

    console.log('Enviando con configuración segura...')

    // Enviar email usando las variables de entorno
    const response = await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      templateParams,
      emailjsConfig.publicKey
    )

    console.log('Email enviado exitosamente:', response)
    showSuccess.value = true
    
    // Limpiar formulario
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    
    // Ocultar mensaje de éxito después de 5 segundos
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
    
  } catch (error) {
    console.error('Error detallado:', error)
    showError.value = true
    
    // Ocultar mensaje de error después de 5 segundos
    setTimeout(() => {
      showError.value = false
    }, 5000)
  } finally {
    isSubmitting.value = false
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

  const contactSection = document.getElementById('contact')
  if (contactSection) {
    observer.observe(contactSection)
  }

  onUnmounted(() => {
    observer.disconnect()
  })
})
</script>

<style scoped>
@keyframes fade-in-left {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fade-in-right {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-fade-in-left {
  animation: fade-in-left 0.6s ease-out forwards;
}

.animate-fade-in-right {
  animation: fade-in-right 0.6s ease-out forwards;
}
</style>