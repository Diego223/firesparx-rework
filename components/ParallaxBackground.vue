<!-- ParallaxBackground.vue - Componente global de fondo -->
<template>
  <div class="parallax-background-container">
    <!-- Fondo base con gradiente animado -->
    <div 
      class="parallax-layer base-layer"
      :style="{ transform: `translateY(${parallaxOffset * 0.1}px)` }"
    >
      <div class="animated-gradient-bg"></div>
    </div>
    
    <!-- Capa 1: Formas geométricas grandes (velocidad lenta) -->
    <div 
      class="parallax-layer geometric-shapes"
      :style="{ transform: `translateY(${parallaxOffset * 0.2}px)` }"
    >
      <!-- Círculos grandes -->
      <div class="floating-shape circle-1"></div>
      <div class="floating-shape circle-2"></div>
      <div class="floating-shape circle-3"></div>
      
      <!-- Triángulos -->
      <div class="floating-shape triangle-1"></div>
      <div class="floating-shape triangle-2"></div>
      
      <!-- Hexágonos -->
      <div class="floating-shape hexagon-1"></div>
      <div class="floating-shape hexagon-2"></div>
    </div>
    
    <!-- Capa 2: Elementos medianos (velocidad media) -->
    <div 
      class="parallax-layer medium-elements"
      :style="{ transform: `translateY(${parallaxOffset * 0.4}px)` }"
    >
      <!-- Ondas flotantes -->
      <div class="wave-container wave-1">
        <svg viewBox="0 0 200 100" class="wave-svg">
          <path d="M0,50 Q50,20 100,50 T200,50 L200,100 L0,100 Z" fill="url(#waveGradient1)" />
        </svg>
      </div>
      
      <div class="wave-container wave-2">
        <svg viewBox="0 0 200 100" class="wave-svg">
          <path d="M0,30 Q50,60 100,30 T200,30 L200,100 L0,100 Z" fill="url(#waveGradient2)" />
        </svg>
      </div>
      
      <!-- Cuadrados rotativos -->
      <div class="rotating-squares squares-group-1">
        <div class="square square-1"></div>
        <div class="square square-2"></div>
        <div class="square square-3"></div>
        <div class="square square-4"></div>
      </div>
      
      <div class="rotating-squares squares-group-2">
        <div class="square square-5"></div>
        <div class="square square-6"></div>
      </div>
    </div>
    
    <!-- Capa 3: Partículas pequeñas (velocidad rápida) -->
    <div 
      class="parallax-layer particles-layer"
      :style="{ transform: `translateY(${parallaxOffset * 0.6}px)` }"
    >
      <!-- Partículas flotantes generadas dinámicamente -->
      <div 
        v-for="n in particleCount" 
        :key="`particle-${n}`"
        class="floating-particle"
        :class="getParticleClass(n)"
        :style="getParticleStyle(n)"
      ></div>
    </div>
    
    <!-- Capa 4: Elementos glassmorphism (velocidad muy rápida) -->
    <div 
      class="parallax-layer glass-elements"
      :style="{ transform: `translateY(${parallaxOffset * 0.8}px)` }"
    >
      <div class="glass-card glass-card-1"></div>
      <div class="glass-card glass-card-2"></div>
      <div class="glass-card glass-card-3"></div>
      <div class="glass-card glass-card-4"></div>
      <div class="glass-card glass-card-5"></div>
    </div>
    
    <!-- Capa 5: Líneas conectoras animadas -->
    <div 
      class="parallax-layer lines-layer"
      :style="{ transform: `translateY(${parallaxOffset * 0.3}px)` }"
    >
      <svg class="lines-svg">
        <line x1="10%" y1="20%" x2="40%" y2="80%" stroke="url(#lineGradient1)" stroke-width="1" class="animated-line line-1" />
        <line x1="60%" y1="30%" x2="90%" y2="70%" stroke="url(#lineGradient2)" stroke-width="1" class="animated-line line-2" />
        <line x1="20%" y1="60%" x2="70%" y2="20%" stroke="url(#lineGradient3)" stroke-width="1" class="animated-line line-3" />
        <line x1="80%" y1="10%" x2="30%" y2="90%" stroke="url(#lineGradient4)" stroke-width="1" class="animated-line line-4" />
        <line x1="5%" y1="80%" x2="85%" y2="30%" stroke="url(#lineGradient5)" stroke-width="1" class="animated-line line-5" />
      </svg>
    </div>
    
    <!-- Grid pattern sutil -->
    <div 
      class="parallax-layer grid-pattern"
      :style="{ transform: `translateY(${parallaxOffset * 0.15}px)` }"
    ></div>
    
    <!-- SVG Definitions -->
    <svg class="svg-defs">
      <defs>
        <!-- Wave gradients -->
        <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:0.3" />
          <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0.1" />
        </linearGradient>
        <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#10B981;stop-opacity:0.3" />
          <stop offset="100%" style="stop-color:#3B82F6;stop-opacity:0.1" />
        </linearGradient>
        
        <!-- Line gradients -->
        <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0" />
        </linearGradient>
        <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#10B981;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#3B82F6;stop-opacity:0" />
        </linearGradient>
        <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#F59E0B;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#EF4444;stop-opacity:0" />
        </linearGradient>
        <linearGradient id="lineGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#EC4899;stop-opacity:0" />
        </linearGradient>
        <linearGradient id="lineGradient5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#06B6D4;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#10B981;stop-opacity:0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const parallaxOffset = ref(0)
const particleCount = ref(50)

// Función para el efecto parallax
const handleScroll = () => {
  if (typeof window !== 'undefined') {
    parallaxOffset.value = window.pageYOffset
  }
}

// Funciones para generar estilos de partículas dinámicamente
const getParticleClass = (index: number): string => {
  const colors = ['electric', 'purple', 'blue', 'green', 'orange']
  return `particle-${colors[index % colors.length]}`
}

const getParticleStyle = (index: number) => {
  const size = Math.random() * 4 + 2
  const delay = Math.random() * 20
  const duration = Math.random() * 10 + 15
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`
  }
}

// Lifecycle hooks
onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
/* Container principal */
.parallax-background-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
}

/* Capas base */
.parallax-layer {
  position: absolute;
  inset: 0;
  will-change: transform;
}

/* Fondo base */
.base-layer {
  z-index: 1;
}

.animated-gradient-bg {
  width: 100%;
  height: 300vh; /* Más alto para cubrir todo el scroll */
  background: linear-gradient(
    45deg,
    rgba(59, 130, 246, 0.05),
    rgba(139, 92, 246, 0.05),
    rgba(16, 185, 129, 0.05),
    rgba(245, 158, 11, 0.05),
    rgba(239, 68, 68, 0.05)
  );
  background-size: 400% 400%;
  animation: gradientShift 20s ease infinite;
}

.dark .animated-gradient-bg {
  background: linear-gradient(
    45deg,
    rgba(59, 130, 246, 0.02),
    rgba(139, 92, 246, 0.02),
    rgba(16, 185, 129, 0.02),
    rgba(245, 158, 11, 0.02),
    rgba(239, 68, 68, 0.02)
  );
}

/* Formas geométricas */
.geometric-shapes {
  z-index: 2;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.4;
}

.dark .floating-shape {
  opacity: 0.2;
}

/* Círculos */
.circle-1 {
  width: 400px;
  height: 400px;
  background: linear-gradient(45deg, #3B82F6, #8B5CF6);
  top: 10%;
  left: 10%;
  animation: float 25s ease-in-out infinite;
}

.circle-2 {
  width: 300px;
  height: 300px;
  background: linear-gradient(45deg, #10B981, #06B6D4);
  top: 60%;
  right: 15%;
  animation: float 30s ease-in-out infinite reverse;
}

.circle-3 {
  width: 250px;
  height: 250px;
  background: linear-gradient(45deg, #F59E0B, #EF4444);
  bottom: 20%;
  left: 60%;
  animation: float 35s ease-in-out infinite;
  animation-delay: -10s;
}

/* Triángulos */
.triangle-1 {
  width: 200px;
  height: 200px;
  background: linear-gradient(45deg, #8B5CF6, #EC4899);
  top: 30%;
  right: 40%;
  transform: rotate(45deg);
  border-radius: 20%;
  animation: floatRotate 40s linear infinite;
}

.triangle-2 {
  width: 150px;
  height: 150px;
  background: linear-gradient(45deg, #06B6D4, #3B82F6);
  bottom: 40%;
  left: 20%;
  transform: rotate(-30deg);
  border-radius: 30%;
  animation: floatRotate 45s linear infinite reverse;
}

/* Hexágonos */
.hexagon-1 {
  width: 180px;
  height: 180px;
  background: linear-gradient(45deg, #10B981, #F59E0B);
  top: 70%;
  left: 80%;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  animation: float 20s ease-in-out infinite;
  animation-delay: -5s;
}

.hexagon-2 {
  width: 120px;
  height: 120px;
  background: linear-gradient(45deg, #EF4444, #8B5CF6);
  top: 20%;
  left: 50%;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  animation: float 28s ease-in-out infinite reverse;
}

/* Elementos medianos */
.medium-elements {
  z-index: 3;
}

/* Ondas */
.wave-container {
  position: absolute;
  opacity: 0.3;
}

.dark .wave-container {
  opacity: 0.15;
}

.wave-1 {
  width: 300px;
  height: 150px;
  top: 25%;
  right: 20%;
  animation: wave 8s ease-in-out infinite;
}

.wave-2 {
  width: 250px;
  height: 120px;
  bottom: 30%;
  left: 15%;
  animation: wave 12s ease-in-out infinite reverse;
  animation-delay: -4s;
}

.wave-svg {
  width: 100%;
  height: 100%;
}

/* Cuadrados rotativos */
.rotating-squares {
  position: absolute;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.squares-group-1 {
  top: 40%;
  right: 10%;
  width: 60px;
  height: 60px;
}

.squares-group-2 {
  bottom: 20%;
  left: 70%;
  width: 40px;
  height: 20px;
  grid-template-columns: repeat(2, 1fr);
}

.square {
  width: 100%;
  height: 100%;
  opacity: 0.3;
  border-radius: 4px;
}

.dark .square {
  opacity: 0.15;
}

.square-1 { background: #3B82F6; animation: spin 15s linear infinite; }
.square-2 { background: #8B5CF6; animation: spin 18s linear infinite reverse; }
.square-3 { background: #10B981; animation: spin 12s linear infinite; }
.square-4 { background: #F59E0B; animation: spin 20s linear infinite reverse; }
.square-5 { background: #EF4444; animation: spin 16s linear infinite; }
.square-6 { background: #06B6D4; animation: spin 14s linear infinite reverse; }

/* Partículas */
.particles-layer {
  z-index: 4;
}

.floating-particle {
  position: absolute;
  border-radius: 50%;
  animation: particleFloat 20s ease-in-out infinite;
}

.particle-electric { background: rgba(59, 130, 246, 0.6); }
.particle-purple { background: rgba(139, 92, 246, 0.6); }
.particle-blue { background: rgba(6, 182, 212, 0.6); }
.particle-green { background: rgba(16, 185, 129, 0.6); }
.particle-orange { background: rgba(245, 158, 11, 0.6); }

.dark .floating-particle {
  opacity: 0.4;
}

/* Elementos glass */
.glass-elements {
  z-index: 5;
}

.glass-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  animation: floatGlass 15s ease-in-out infinite;
}

.dark .glass-card {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.1);
}

.glass-card-1 {
  width: 120px;
  height: 80px;
  top: 15%;
  left: 5%;
  animation-delay: 0s;
}

.glass-card-2 {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  top: 50%;
  right: 5%;
  animation-delay: -3s;
}

.glass-card-3 {
  width: 80px;
  height: 120px;
  bottom: 25%;
  left: 80%;
  animation-delay: -6s;
}

.glass-card-4 {
  width: 140px;
  height: 60px;
  top: 80%;
  left: 30%;
  animation-delay: -9s;
}

.glass-card-5 {
  width: 90px;
  height: 90px;
  top: 35%;
  left: 75%;
  animation-delay: -12s;
}

/* Líneas */
.lines-layer {
  z-index: 6;
}

.lines-svg {
  width: 100%;
  height: 200vh;
  opacity: 0.4;
}

.dark .lines-svg {
  opacity: 0.2;
}

.animated-line {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawLine 8s ease-in-out infinite;
}

.line-1 { animation-delay: 0s; }
.line-2 { animation-delay: -2s; }
.line-3 { animation-delay: -4s; }
.line-4 { animation-delay: -6s; }
.line-5 { animation-delay: -8s; }

/* Grid pattern */
.grid-pattern {
  z-index: 1;
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  opacity: 0.3;
  height: 200vh;
}

.dark .grid-pattern {
  opacity: 0.1;
  background-image: 
    linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px);
}

/* SVG oculto para definiciones */
.svg-defs {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

/* Animaciones */
@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes float {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg); 
  }
  33% { 
    transform: translateY(-30px) rotate(120deg); 
  }
  66% { 
    transform: translateY(15px) rotate(240deg); 
  }
}

@keyframes floatRotate {
  0% { 
    transform: translateY(0px) rotate(0deg); 
  }
  25% { 
    transform: translateY(-20px) rotate(90deg); 
  }
  50% { 
    transform: translateY(0px) rotate(180deg); 
  }
  75% { 
    transform: translateY(20px) rotate(270deg); 
  }
  100% { 
    transform: translateY(0px) rotate(360deg); 
  }
}

@keyframes wave {
  0%, 100% {
    transform: translateX(0) scaleY(1);
  }
  25% {
    transform: translateX(10px) scaleY(1.1);
  }
  50% {
    transform: translateX(-5px) scaleY(0.9);
  }
  75% {
    transform: translateX(-10px) scaleY(1.05);
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes particleFloat {
  0%, 100% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) translateX(15px) scale(1.2);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-40px) translateX(-10px) scale(0.8);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-20px) translateX(-20px) scale(1.1);
    opacity: 0.9;
  }
}

@keyframes floatGlass {
  0%, 100% {
    transform: translateY(0) rotateX(0) rotateY(0);
  }
  33% {
    transform: translateY(-15px) rotateX(5deg) rotateY(5deg);
  }
  66% {
    transform: translateY(10px) rotateX(-3deg) rotateY(-3deg);
  }
}

@keyframes drawLine {
  0%, 20% {
    stroke-dashoffset: 1000;
    opacity: 0;
  }
  40%, 80% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  100% {
    stroke-dashoffset: -1000;
    opacity: 0;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .floating-shape {
    filter: blur(30px);
  }
  
  .circle-1, .circle-2, .circle-3 {
    width: 200px;
    height: 200px;
  }
  
  .triangle-1, .triangle-2 {
    width: 100px;
    height: 100px;
  }
  
  .wave-container {
    width: 200px;
    height: 100px;
  }
  
  .glass-card {
    width: 60px !important;
    height: 60px !important;
  }
}

@media (max-width: 480px) {
  .floating-shape {
    filter: blur(20px);
    opacity: 0.2;
  }
  
  .dark .floating-shape {
    opacity: 0.1;
  }
  
  .lines-svg {
    display: none;
  }
}</style>