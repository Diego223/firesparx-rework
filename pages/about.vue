<template>
  <div class="min-h-screen pt-16">
    <AboutSection :lang="currentLang" :content="getCurrentContent.about" />
  </div>
</template>

<script setup lang="ts">
const { currentLang, getCurrentContent, initFromStorage } = useOrganization()

onMounted(() => {
  initFromStorage()
})
</script>