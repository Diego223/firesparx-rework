<template>
  <div>
    <!-- Hero Section Component -->
    <HeroSection :lang="currentLang" />

    <AboutSection :lang="currentLang" />

    <SkillsSection :lang="currentLang" />

    <ProjectsSection :lang="currentLang" />

    <ExperienceSection :lang="currentLang" />

    <ContactSection :lang="currentLang" />

  </div>
</template>

<script setup lang="ts">
// Estado reactivo para el idioma actual
const currentLang = ref('es')

// Función para detectar cambios de idioma desde localStorage
const updateLanguage = () => {
  const savedLang = localStorage.getItem('lang') || 'es'
  currentLang.value = savedLang
}

// Escuchar cambios en localStorage (cuando la navbar cambie el idioma)
const handleStorageChange = (e: StorageEvent) => {
  if (e.key === 'lang') {
    currentLang.value = e.newValue || 'es'
  }
}

onMounted(() => {
  // Obtener idioma inicial
  updateLanguage()
  
  // Escuchar cambios en localStorage
  window.addEventListener('storage', handleStorageChange)
  
  // También podemos usar un interval para detectar cambios
  // (útil si el cambio viene de la misma pestaña)
  const checkLangInterval = setInterval(() => {
    const savedLang = localStorage.getItem('lang') || 'es'
    if (savedLang !== currentLang.value) {
      currentLang.value = savedLang
    }
  }, 100)
  
  // Cleanup
  onUnmounted(() => {
    window.removeEventListener('storage', handleStorageChange)
    clearInterval(checkLangInterval)
  })
})
</script>