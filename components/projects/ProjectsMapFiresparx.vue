<template>
  <section class="min-h-[calc(100vh-75px)] pt-8">
    <div class="max-w-6xl mx-auto px-4">
      <h2 class="text-3xl font-bold mb-4">Projects — FireSparx</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Click on a pin to see project details. 
      </p>
    </div>

    <ClientOnly>
      <div class="h-[70vh] w-full">
        <l-map
          :zoom="zoom"
          :center="center"
          :use-global-leaflet="false"
          style="height: 100%; width: 100%;"
        >
          <l-tile-layer :url="tileUrl" :attribution="attribution" />
          <l-marker
            v-for="p in projects"
            :key="p.id"
            :lat-lng="[p.lat, p.lng]"
            :icon="pinIcon"
            @click="open(p)"
          >
            <l-tooltip :permanent="false" :sticky="true">
              {{ p.title }}
            </l-tooltip>
          </l-marker>
        </l-map>
      </div>
    </ClientOnly>

    <!-- MODAL SUPERPUESTO (teleport al body) -->
    <Teleport to="body">
      <transition name="fade" appear>
        <div
          v-if="show"
          class="fixed inset-0 z-[10000] flex items-center justify-center"
          aria-modal="true"
          role="dialog"
          @keydown.esc="close"
        >
          <!-- Overlay -->
          <div class="absolute inset-0 bg-black/60" @click="close" />

          <!-- Panel -->
          <div
            class="relative z-[10001] w-[92vw] max-w-5xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-black/5 overflow-hidden"
            @click.stop
            tabindex="0"
            ref="panel"
          >
            <!-- Header -->
            <div class="flex items-start gap-3 p-4 border-b border-black/10 dark:border-white/10">
              <div class="flex-1 pr-10">
                <h3 class="text-xl font-semibold leading-tight text-black">
                  {{ selected?.title }}
                </h3>
                <p v-if="selected?.location" class="text-sm text-my-red-500">
                  {{ selected?.location }}
                </p>
              </div>
              <!-- X de cierre en my-red-500 -->
              <button
                class="absolute right-3 top-3 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                @click="close"
                aria-label="Cerrar"
                title="Cerrar"
              >
                <UIcon name="i-heroicons-x-mark-20-solid" class="w-6 h-6 text-my-red-500" />
              </button>
            </div>

            <!-- Body -->
            <div class="p-4 space-y-5">
              <!-- Viewer principal -->
              <div
                class="relative w-full aspect-video bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden select-none outline-none"
                @keydown.left.prevent="prev"
                @keydown.right.prevent="next"
                tabindex="0"
                ref="viewer"
              >
                <img
                  v-if="currentImage"
                  :src="currentImage"
                  class="h-full w-full object-cover"
                  :alt="selected?.title || 'Project image'"
                  draggable="false"
                />
                <!-- Botón circular con icono de flecha IZQ -->
                <button
                  v-if="(selected?.images?.length || 0) > 1"
                  class="absolute inset-y-0 left-0 px-2 sm:px-3 flex items-center"
                  @click="prev"
                  aria-label="Anterior"
                >
                  <span
                    class="flex items-center justify-center h-10 w-10 sm:h-11 sm:w-11
                           rounded-full bg-white/80 dark:bg-black/40 backdrop-blur
                           shadow hover:bg-white dark:hover:bg-black/60"
                  >
                    <UIcon name="i-heroicons-chevron-left-20-solid" class="w-6 h-6 text-my-red-500" />
                  </span>
                </button>
                <!-- Botón circular con icono de flecha DER -->
                <button
                  v-if="(selected?.images?.length || 0) > 1"
                  class="absolute inset-y-0 right-0 px-2 sm:px-3 flex items-center"
                  @click="next"
                  aria-label="Siguiente"
                >
                  <span
                    class="flex items-center justify-center h-10 w-10 sm:h-11 sm:w-11
                           rounded-full bg-white/80 dark:bg-black/40 backdrop-blur
                           shadow hover:bg-white dark:hover:bg-black/60"
                  >
                    <UIcon name="i-heroicons-chevron-right-20-solid" class="w-6 h-6 text-my-red-500" />
                  </span>
                </button>

                <!-- Indicadores -->
                <div
                  v-if="(selected?.images?.length || 0) > 1"
                  class="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5"
                >
                  <button
                    v-for="(img, i) in selected?.images"
                    :key="i"
                    class="h-2 w-2 rounded-full"
                    :class="i === imageIndex ? 'bg-white' : 'bg-white/50'"
                    @click="imageIndex = i"
                    aria-label="Ir a imagen"
                  />
                </div>
              </div>

              <!-- Thumbnails -->
              <div
                v-if="(selected?.images?.length || 0) > 1"
                class="flex gap-3 overflow-x-auto pb-1"
              >
                <button
                  v-for="(img, i) in selected?.images"
                  :key="i"
                  class="shrink-0 w-24 h-16 rounded-lg overflow-hidden ring-2"
                  :class="i === imageIndex ? 'ring-my-red-500' : 'ring-transparent'"
                  @click="imageIndex = i"
                >
                  <img :src="img" class="w-full h-full object-cover" alt="" />
                </button>
              </div>

              <!-- Descripción -->
              <p class="text-gray-700 dark:text-gray-200 whitespace-pre-line">
                {{ selected?.description }}
              </p>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import { LMap, LTileLayer, LMarker, LTooltip } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

/* Fix iconos Leaflet por Vite/Nuxt */
delete (L as any).Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

interface ProjectPin {
  id: string
  title: string
  location?: string
  description?: string
  lat: number
  lng: number
  images?: string[]
  link?: string
}

const projects = ref<ProjectPin[]>([
  {
    id: '1',
    title: '17-22 Grattan Street',
    location: 'Melbourne, Australia',
    description: `17-22 Grattan Street is a stunning building that has won numerous awards for its architecture. In order to ensure the safety and protection of the building and its occupants, Firesparx was contracted to install a fire alarm and occupant warning system. Our team of experienced technicians worked closely with the Builder and architects to design and install a system that met the specific needs of the building. The system we installed is designed to detect the presence of fire and alert building occupants, helping to ensure the safety and timely evacuation of the premises. Since the installation of the fire alarm and occupant warning system, Firesparx has continued to maintain the building to ensure that all safety systems are in optimal working condition. We are proud to have played a role in the safety and protection of such a prestigious and award-winning building.`,
    lat: -37.8006, lng: 144.9631,
    images: [
      '/assets/projects/Grattan.jpg',
    ]
  },
  {
    id: '2',
    title: '88 Langridge Street',
    location: 'Collingwood, Melbourne, Australia',
    description: `At 88 Langridge Street, Firesparx/Epsilon was contracted to install a comprehensive fire safety system, including a fire detection and EWIS (Emergency Warning & Intercommunication Systems) system, as well as some wireless smoke detection units. Our team of experienced technicians worked closely with the Builder and other industry professionals to ensure that the installation was completed smoothly and efficiently. The fire safety system we installed at 88 Langridge Street is designed to detect the presence of fire and alert building occupants, helping to ensure the safety and timely evacuation of the premises. 88 Langridge Street is a prominent commercial building in Collingwood, featuring over 6,000 square meters of office space and ground floor hospitality and wellness amenities. With the installation of the fire safety system by Firesparx, 88 Langridge Street is well-equipped to ensure the safety and protection of its occupants.`,
    lat: -37.8027, lng: 144.9888,
    images: [
      '/assets/projects/88 Langridge Street.jpg',
    ]
  },
  {
    id: '3',
    title: '835 High St Armadale',
    location: 'Armadale, Melbourne, Australia',
    description: `At 835 High Street Armadale, Firesparx/Epsilon was proud to have been contracted to install and maintain a fire safety system as part of the Art of Fine Living development. This luxurious residential building features 26 spacious apartments, including two rooftop penthouses, and was designed by Carr Design, one of Australia’s most respected and influential design firms. Our team of experienced technicians worked closely with the Builder and design team to ensure that the fire safety system met the highest standards of performance and aesthetics. We are proud to have played a role in the creation of such a beautiful and luxurious development, and we are dedicated to ensuring the safety and protection of the building and its occupants.`,
    lat: -37.8561, lng: 145.0193,
    images: [
      '/assets/projects/835 High St Armadale.jpg',    ]
  },
  {
    id: '4',
    title: 'Finery Apartments Lygon St, Brunswick',
    location: 'Brunswick East, Melbourne, Australia',
    description: `At Finery in Brunswick East, Firesparx installed a fire alarm and detection system to ensure the safety of the building’s residents. This luxurious residential development features two and three-bedroom apartments with open floor plans and functional amenities, designed with a focus on style and comfort. The building is located in the heart of Brunswick East’s old fabric and textiles village, surrounded by parklands, local shops, transport, and schools. It features opulent amenities and architecture, including large communal rooftop social areas and a hotel-style lobby that encourage a sense of community for residents. The interior spaces at Finery are carefully designed to encourage balance between work, socializing, and relaxation, and feature highly functional designs with a seductive aesthetic quality. Our team worked closely with the building owners to ensure a smooth and efficient installation.`,
    lat: -37.7705, lng: 144.9783,
    images: [
      '/assets/projects/Finery Apartments Lygon St, Brunswick.jpg',
    ]
  },
  {
    id: '5',
    title: '15-19 Service St, Sunshine',
    location: 'Sunshine, Melbourne, Australia',
    description: `15-19 Service St is a mixed-use development in the thriving Sunshine neighborhood, featuring retail spaces, apartments, offices, and specialized care facilities. Recognizing the unique needs of the occupants, Firesparx was contracted to install a Fusion Fire & EWIS (Emergency Warning & Intercommunication Systems) System, along with Alarm Calm, a false alarm management system. Our skilled technicians collaborated closely with the builder and architects to design and install a system that accommodated the specific needs of the complex, ensuring the safety and protection of all occupants. The fire safety system at 15-19 Service St is designed to detect the presence of fire and alert building occupants, facilitating a safe and timely evacuation of the premises.`,
    lat: -37.7815, lng: 144.8321,
    images: [
      '/assets/projects/15-19 Service St, Sunshine.jpg',
    ]
  },
  {
    id: '6',
    title: '151 Toorak Rd',
    location: 'South Yarra, Melbourne, Australia',
    description: `151 Toorak Rd is an elegant building in the heart of South Yarra, offering a variety of retail and office tenancies. To ensure the safety and protection of the occupants, Firesparx was contracted to provide a comprehensive fire safety system, including the Fusion Fire System and Occupant Warning System. Our team of experienced technicians worked closely with the builder, architects, and other industry professionals to guarantee a seamless and efficient installation process. The fire safety system at 151 Toorak Rd is designed to detect the presence of fire and notify building occupants, ensuring the safety and timely evacuation of the premises. With the installation of the advanced fire safety system by Firesparx, 151 Toorak Rd provides a secure and comfortable environment for its tenants and visitors.`,
    lat: -37.8380, lng: 144.9937,
    images: [
      '/assets/projects/151 Toorak Rd, South Yarra.webp',
    ]
  },
  {
    id: '7',
    title: 'Halcyon Village Stage 1/3',
    location: 'Queensland, Australia',
    description: `Halcyon Village Stage 1/3 is a senior citizens liveable housing development designed to provide a comfortable and safe living experience for its residents. To safeguard the community and its occupants, Firesparx was contracted to install a Fusion Fire System, Occupant Warning System, and a Securitron ASD (Aspirating Smoke Detection) system. Our team of skilled technicians collaborated closely with the builder, architects, and environmental consultants to design and implement a system that aligns with the developments sustainable goals and the specific needs of its senior residents. The fire safety system at Halcyon Village Stage 1/3 is designed to detect the presence of fire and alert residents, ensuring the safety and timely evacuation of the premises. Since the installation, Firesparx has continued to maintain and service the fire safety system, guaranteeing that all components are in optimal working condition. We are proud to be a part of the safety and protection of this compassionate and innovative community.`,
    lat: -27.4689, lng: 153.0251,
    images: [
      '/assets/projects/Halcyon Village Stage.jpg',    ]
  },
  {
    id: '8',
    title: '116 Rokeby St Collingwood',
    location: 'Collingwood, Melbourne, Australia',
    description: `116 Rokeby, Collingwood. Firesparx, in collaboration with Figurehead and Carr, completed a groundbreaking project including the largest Fusion Fire wireless project in Victoria. Systems include Taurus Wireless Smoke Detection and an EWIS system, ensuring state-of-the-art safety measures. The innovative design integrates sustainability and Collingwood’s industrial aesthetic.`,
    lat: -37.8053, lng: 144.9870,
    images: [
      '/assets/projects/116 Rokeby St Collingwood.jpg',
    ]
  },
  {
    id: '9',
    title: '18 - 22 Thomson St, South Melbourne',
    location: 'South Melbourne, Australia',
    description: `Installed: Fusion Axis Fire Detection & Occupant Warning System. Picture exclusive boutiques on the ground level, ascending to five stories of cutting-edge office spaces. Crowned with a beautifully appointed rooftop garden, the building is enhanced by top-notch end-of-trip amenities reminiscent of a luxurious resort.`,
    lat: -37.8332, lng: 144.9580,
    images: [
     '/assets/projects/18 - 22 Thomson st, South Melbourne.jpg',
    ]
  },
  {
    id: '10',
    title: 'E.S. Smith at 368–374 Smith Street',
    location: 'Collingwood, Melbourne, Australia',
    description: `Installed: Fusion Axis Fire Detection & Occupant Warning System. E.S. Smith at 368 – 374 Smith Street, Collingwood, a transformative space seamlessly blending retail, hospitality, commercial offices, and 41 residences across eight levels. Heritage façade retained and restored with ornate masonry and arcade-style glazing.`,
    lat: -37.8036, lng: 144.9844,
    images: [
     '/assets/projects/E.S. Smith at 368 – 374 Smith Street, Collingwood.jpg',
    ]
  },
  {
    id: '11',
    title: 'George Street Apartments',
    location: 'Fitzroy, Melbourne, Australia',
    description: `Installed: Fusion Axis Fire Detection & Occupant Warning System. George Street Apartments, nestled in the suburb’s heart. Signature rose-tinted concrete façade, 15 homes with intelligent architecture and inspiring outdoor spaces, epitome of modern Fitzroy living.`,
    lat: -37.8009, lng: 144.9784,
    images: [
      '/assets/projects/363 George St Fitzroy.jpg',    ]
  },
  {
    id: '12',
    title: 'Osprey, Martha Cove Marina',
    location: 'Victoria, Australia',
    description: `Installed: Fusion Axis Fire Detection & Occupant Warning System. Collaboration between Aperture Projects and Wolveridge Architects. Osprey redefines beach house-inspired living near Martha’s Table. Features breezeway entry, concrete construction, basement parking, and modern kitchens.`,
    lat: -38.3642, lng: 145.0026,
    images: [
     '/assets/projects/Osprey.jpg',
    ]
  },
])



/* Centro del mapa */
const center = computed<[number, number]>(() => {
  if (!projects.value.length) return [14.6349, -90.5069]
  const lat = projects.value.reduce((s, p) => s + p.lat, 0) / projects.value.length
  const lng = projects.value.reduce((s, p) => s + p.lng, 0) / projects.value.length
  return [lat, lng]
})

const zoom = ref(8)
const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const attribution = '© OpenStreetMap contributors'

/* Modal + slider */
const show = ref(false)
const selected = ref<ProjectPin | null>(null)
const imageIndex = ref(0)
const panel = ref<HTMLElement | null>(null)

const currentImage = computed(() =>
  selected.value?.images?.length ? selected.value.images[imageIndex.value] : undefined
)

function open(p: ProjectPin) {
  selected.value = p
  imageIndex.value = 0
  show.value = true
  nextTick(() => panel.value?.focus())
}
function close() { show.value = false }
function next() {
  if (!selected.value?.images?.length) return
  imageIndex.value = (imageIndex.value + 1) % selected.value.images.length
}
function prev() {
  if (!selected.value?.images?.length) return
  imageIndex.value =
    (imageIndex.value - 1 + selected.value.images.length) % selected.value.images.length
}

/* Bloquear scroll de body mientras el modal está abierto */
watch(show, (v) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = v ? 'hidden' : ''
})

/* Cerrar con ESC global si el foco no está en el panel */
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && show.value) close()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

/* PIN ROJO (my-red-500) */
const pinIcon = ref<L.Icon | null>(null)
function getCssColorFromClass(className: string) {
  const el = document.createElement('span')
  el.className = `hidden ${className}`
  document.body.appendChild(el)
  const color = getComputedStyle(el).color || 'rgb(239,68,68)'
  document.body.removeChild(el)
  return color
}
function makeSvgPinIcon(color: string): L.Icon {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="44" viewBox="0 0 32 44">
    <defs><filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="rgba(0,0,0,0.25)" />
    </filter></defs>
    <g filter="url(#shadow)">
      <path d="M16 2C9.372 2 4 7.372 4 14c0 8.4 12 20 12 20s12-11.6 12-20C28 7.372 22.628 2 16 2z" fill="${color}" stroke="white" stroke-width="2"/>
      <circle cx="16" cy="14" r="4.2" fill="white" />
    </g>
  </svg>`
  const url = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
  return L.icon({
    iconUrl: url,
    iconRetinaUrl: url,
    iconSize: [32, 44],
    iconAnchor: [16, 42],
    popupAnchor: [0, -36],
  })
}
onMounted(() => {
  const color = getCssColorFromClass('text-my-red-500')
  pinIcon.value = makeSvgPinIcon(color)
})
</script>

<style scoped>
/* Transición suave del modal */
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Asegurar que el mapa no se superponga al modal */
:global(.leaflet-pane),
:global(.leaflet-top),
:global(.leaflet-bottom) {
  z-index: 0 !important;
}
</style>
