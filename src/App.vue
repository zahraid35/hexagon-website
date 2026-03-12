<template>
  <div
    class="min-h-screen transition-colors duration-500 bg-[#F1F5F9] dark:bg-[#050B15] relative overflow-hidden flex flex-col"
  >
    <!-- ================= BACKGROUND (TETAP ADA) ================= -->
    <transition name="bg-fade">
      <div
        v-show="showBg"
        class="absolute inset-0 z-[1] pointer-events-none"
      >
        <!-- blob kanan -->
        <div
          class="absolute top-[-3%] right-[-20%] w-[500px] md:w-[1550px] h-[500px] md:h-[800px]
                 rounded-full blur-[100px] md:blur-[150px] transition-all duration-700"
          :style="{
            backgroundColor: isDark ? '#2537AB' : '#707BC6',
            opacity: isDark ? '0.25' : '0.35'
          }"
        />

        <!-- blob kiri -->
        <div
          class="absolute bottom-[-10%] left-[-10%] w-[400px] md:w-[700px] h-[400px] md:h-[700px]
                 rounded-full blur-[120px] transition-all duration-700"
          :style="{
            backgroundColor: isDark ? '#000084' : '#FAFAF9',
            opacity: isDark ? '0.2' : '0.3'
          }"
        />

        <!-- mobile bg -->
        <div class="block md:hidden absolute inset-0">
          <div
            class="absolute inset-0 bg-no-repeat"
            :style="{
              backgroundImage: `url('/images/Group.png'),
                               url('/images/Group-2.png'),
                               url('/images/Group-1.png')`,
              backgroundSize: '395px auto, 300px auto, 350px auto',
              opacity: '0.45',
              backgroundPosition: 'right top'
            }"
          />
        </div>

        <!-- desktop bg -->
        <div class="hidden md:block absolute inset-0">
          <div
            class="absolute inset-0 bg-no-repeat"
            :style="{
              backgroundImage: `url('/images/Group.png'),
                               url('/images/Group-2.png'),
                               url('/images/Group-1.png')`,
              backgroundSize: '68%, 47%, 79%',
              opacity: '0.45',
              backgroundPosition: 'right top'
            }"
          />
        </div>
      </div>
    </transition>

    <!-- ================= CONTENT ================= -->
    <div class="relative z-[10] flex flex-col min-h-screen">
      <Navbar />

      <main class="flex-grow pt-[120px] md:pt-[220px] min-h-[60vh]">
        <div class="page-wrapper">
          <div class="page-content" :class="{ hide: isTransitioning }">
            <RouterView />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, nextTick } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const route = useRoute()

const isDark = ref(false)
const showBg = ref(true)
const isTransitioning = ref(false)
let transitionTimeout = null

const checkDarkMode = () => {
  isDark.value = document.documentElement.classList.contains('dark')
}

/* ================= TRANSISI HALAMAN (RASANYA BALIK) ================= */
watch(
  () => route.fullPath,
  async () => {
    clearTimeout(transitionTimeout)

    // 1. FADE OUT DULU (PELAAAAN)
    isTransitioning.value = true

    await new Promise(r => setTimeout(r, 900))

    // 2. BARU SCROLL KE ATAS
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

    await new Promise(r => setTimeout(r, 600))

    // 3. JEDA BIAR TENANG
    await new Promise(r => setTimeout(r, 400))

    // 4. FADE IN
    isTransitioning.value = false

    await nextTick()
    AOS.refreshHard()
  }
)

/* ================= BG FADE (AMAN & STABIL) ================= */
watch(() => route.path, () => {
  showBg.value = false
  setTimeout(() => {
    showBg.value = true
  }, 1600)
})

onMounted(() => {
  checkDarkMode()

  const observer = new MutationObserver(checkDarkMode)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })

  AOS.init({
    duration: 1200,
    once: false,
    easing: 'ease-in-out-sine'
  })
})
</script>

<style>
/* ================= PAGE FADE ================= */
.page-wrapper {
  position: relative;
}

.page-content {
  transition: opacity 0.9s ease;
  will-change: opacity;
}

.page-content.hide {
  opacity: 0;
}

/* ================= BG FADE ================= */
.bg-fade-enter-active {
  transition: opacity 1.5s ease;
}
.bg-fade-leave-active {
  transition: opacity 1.2s ease;
}
.bg-fade-enter-from,
.bg-fade-leave-to {
  opacity: 0;
}
</style>
