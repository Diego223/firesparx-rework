<template>
  <section id="contact" class="min-h-screen py-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Title -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {{ t.title }}
        </h2>
        <div class="w-24 h-1 bg-my-red-500 mx-auto rounded-full mb-6"></div>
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
                  :href="`mailto:admin@firesparx.com.au`"
                  class="text-my-red-500 dark:text-white hover:text-my-red-700 dark:hover:text-my-red-300 transition-colors"
                >
                  admin@firesparx.com.au
                </a>
              </div>
            </div>

            <!-- Phone -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-my-red-500 to-my-red-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-phone" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{{ t.contact.phone.title }}</h4>
                <a 
                  href="tel:+50241160135"
                  class="text-my-red-500 dark:text-white hover:text-my-red-700 dark:hover:text-my-red-300 transition-colors"
                >
                  1300 228 632
                </a>
              </div>
            </div>

            <!-- Location (opens Google Maps) -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-my-red-500 to-my-red-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-map-pin" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{{ t.contact.location.title }}</h4>
                <a
                  href="https://www.google.com/maps?q=3b%20Newstead%20St%2C%20Caulfield%20VIC%203162"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-my-red-600 dark:text-white hover:text-my-red-700 dark:hover:text-my-red-300 transition-colors"
                >
                  3b Newstead St, Caulfield VIC 3162
                </a>
              </div>
            </div>

            <!-- LinkedIn -->
            <div class="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div class="w-14 h-14 bg-gradient-to-br from-my-red-500 to-my-red-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <UIcon name="i-heroicons-user-group" class="w-7 h-7" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white">LinkedIn</h4>
                <a 
                  href="https://www.linkedin.com/company/firesparxgroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-my-red-600 dark:text-white hover:text-my-red-700 dark:hover:text-my-red-300 transition-colors"
                >
                  Firesparx Group
                </a>
              </div>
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
            <div v-if="isErrorVisible" class="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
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
                <textarea
                  rows="1"
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="resize-none w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white transition-colors placeholder-gray-500 dark:placeholder-white/100"
                  :placeholder="t.form.namePlaceholder"
                />
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.email }} *
                </label>
                <textarea
                  rows="1"
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="resize-none w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white transition-colors placeholder-gray-500 dark:placeholder-white/100"
                  :placeholder="t.form.emailPlaceholder"
                />
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ t.form.subject }} *
                </label>
                <textarea
                  rows="1"
                  id="subject"
                  v-model="form.subject"
                  type="text"
                  required
                  class="resize-none w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white transition-colors placeholder-gray-500 dark:placeholder-white/100"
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
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white transition-colors resize-none placeholder-gray-500 dark:placeholder-white/100"
                  :placeholder="t.form.messagePlaceholder"
                ></textarea>
              </div>

              <div class="w-full flex justify-center">
                <UButton
                  type="submit"
                  size="lg"
                  :disabled="isSubmitting"
                  class="bg-gradient-to-r from-my-red-600 to-my-red-600 hover:from-electric-700 hover:to-my-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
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
import { textarea } from '#build/ui'
import emailjs from '@emailjs/browser'

// Config
const config = useRuntimeConfig()

// State
const isVisible = ref(false)
const isSubmitting = ref(false)
const showSuccess = ref(false)
const isErrorVisible = ref(false)

// EmailJS from env
const emailjsConfig = {
  serviceId: config.public.emailjsServiceId,
  templateId: config.public.emailjsTemplateId,
  publicKey: config.public.emailjsPublicKey
}
const contactEmail = config.public.contactEmail

// Form
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

// Translations (only English)
const t = {
  title: 'Contact Us',
  subtitle: "We’re here to help.",
  getInTouch: 'Contact Us',
  description:
    "If you have any concerns or questions regarding our products and services, do not hesitate to reach out to one of our staff members for assistance. We are always eager to help.",
  sendMessage: 'Contact Us',
  contact: {
    email: { title: 'General Enquiries' },
    phone: { title: 'Phone' },
    location: { title: 'Location' }
  },
  form: {
    name: 'Your Name',
    namePlaceholder: 'Your Name',
    email: 'Your Email',
    emailPlaceholder: 'Your Email',
    subject: 'Your Subject',
    subjectPlaceholder: 'Your Subject',
    message: 'Your Message',
    messagePlaceholder: 'Your Message',
    send: 'Submit',
    sending: 'Sending...'
  },
  successMessage: "Message sent successfully! We'll get back to you soon.",
  errorMessage: 'There was an error sending the message. Please try again.'
}


// Send email
const sendEmail = async () => {
  if (!emailjsConfig.serviceId || !emailjsConfig.templateId || !emailjsConfig.publicKey) {
    console.error('EmailJS configuration is missing. Please check your environment variables.')
    isErrorVisible.value = true
    setTimeout(() => (isErrorVisible.value = false), 5000)
    return
  }

  isSubmitting.value = true
  showSuccess.value = false
  isErrorVisible.value = false

  try {
    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject,
      message: form.message,
      to_email: contactEmail,
      reply_to: form.email
    }

    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      templateParams,
      emailjsConfig.publicKey
    )

    showSuccess.value = true
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''

    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  } catch (error) {
    console.error('Detailed error:', error)
    isErrorVisible.value = true
    setTimeout(() => {
      isErrorVisible.value = false
    }, 5000)
  } finally {
    isSubmitting.value = false
  }
}

// Intersection Observer for animations
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) isVisible.value = true
      })
    },
    { threshold: 0.1 }
  )

  const contactSection = document.getElementById('contact')
  if (contactSection) observer.observe(contactSection)

  onUnmounted(() => observer.disconnect())
})
</script>

<style scoped>
@keyframes fade-in-left {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes fade-in-right {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}
.animate-fade-in-left { animation: fade-in-left 0.6s ease-out forwards; }
.animate-fade-in-right { animation: fade-in-right 0.6s ease-out forwards; }
</style>
