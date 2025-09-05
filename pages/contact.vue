<template>
  <div class="min-h-screen">
    <!-- Extra contacts + map -->
    <section class="py-10 sm:py-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- More emails -->
          <div class="space-y-5">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Additional Contacts</h3>
            <ul class="space-y-3">
              <li v-for="e in extraEmails" :key="e.address" class="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-gray-800 shadow">
                <UIcon name="i-heroicons-envelope" class="w-6 h-6 text-my-red-500" />
                <div>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ e.label }}</p>
                  <a :href="`mailto:${e.address}`" class="text-my-red-600 dark:text-white hover:underline">{{ e.address }}</a>
                </div>
              </li>
            </ul>
          </div>

          <!-- Map -->
          <div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">Our Location</h3>
            <ClientOnly>
              <div class="h-72 w-full overflow-hidden rounded-xl">
                <l-map :zoom="mapZoom" :center="mapCenter" :use-global-leaflet="false" style="height: 100%; width: 100%;">
                  <l-tile-layer :url="tileUrl" :attribution="attribution" />
                  <l-marker :lat-lng="mapCenter" >
                    <l-tooltip :permanent="false" :sticky="true">3b Newstead St, Caulfield VIC 3162</l-tooltip>
                  </l-marker>
                </l-map>
              </div>
            </ClientOnly>
            <div class="mt-3">
              <a
                href="https://www.google.com/maps?q=3b%20Newstead%20St%2C%20Caulfield%20VIC%203162"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-my-red-600 dark:text-white hover:underline"
              >
                <UIcon name="i-heroicons-map-pin" class="w-5 h-5" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ContactSection :lang="currentLang" :content="getCurrentContent.contact" />
  </div>
  
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { LMap, LTileLayer, LMarker, LTooltip } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const { currentLang, getCurrentContent, initFromStorage } = useOrganization()

// Fix Leaflet default icon assets when bundling
delete (L as any).Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

// Simple contact list (edit as needed)
const extraEmails = ref([
  { label: 'General', address: 'admin@firesparx.com.au' },
  { label: 'Accounts', address: 'accounts@firesparx.com.au' },
  { label: 'Projects', address: 'projects@firesparx.com.au' },
  { label: 'Support', address: 'support@firesparx.com.au' },
])

// Map config for 3b Newstead St, Caulfield VIC 3162
const mapCenter = ref<[number, number]>([-37.8789, 145.0247])
const mapZoom = ref(16)
const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const attribution = '© OpenStreetMap contributors'

onMounted(() => {
  initFromStorage()
})
</script>
