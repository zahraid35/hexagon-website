<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-[100] mt-4 md:mt-8 mx-4 md:mx-8 lg:mx-[120px] px-4 md:px-8 h-[60px] md:h-[80px] font-sans
           transition-all duration-500 rounded-[20px] md:rounded-[32px] border flex items-center justify-between shadow-2xl transform-gpu isolate
           dark:bg-[#050B15]/40 bg-[#A5B5ED]/40 backdrop-blur-xl 
           dark:border-white/10 border-black/10 text-slate-900 dark:text-white"
    data-aos="fade-down"
    data-aos-delay="100"
  >
    
    <div class="flex items-center">
      <RouterLink to="/">
        <img src="/images/Logo.png" alt="Logo" 
             class="h-[25px] md:h-[35px] w-auto object-contain transition-all duration-500"
             :class="!isDark ? 'brightness-0' : ''" /> 
      </RouterLink>
    </div>

    <div class="hidden lg:flex items-center gap-10">
      <div v-for="link in menuLinks" :key="link.path" 
           class="relative py-6"
           @mouseenter="link.name === 'Service' ? openMenu('services') : link.name === 'About Us' ? openMenu('about') : null"
           @mouseleave="closeMenu">
        
        <RouterLink :to="link.path" 
          class="text-sm font-sans-medium transition-all relative flex items-center gap-1 group"
          :class="isDark ? 'text-gray-400 hover:text-white' : 'text-white hover:text-blue-600'"
          active-class="!text-blue-500">
          {{ link.name }}

          <svg v-if="link.name === 'Service' || link.name === 'About Us'" 
               class="w-3 h-3 transition-transform duration-300"
               :class="{'rotate-180 text-blue-500': (link.name === 'Service' && activeMenu === 'services') || (link.name === 'About Us' && activeMenu === 'about')}"
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </RouterLink>

        <Transition name="fade-slide">
          <div v-if="link.name === 'Service' && activeMenu === 'services'" 
               class="absolute top-[100%] left-1/2 -translate-x-1/2 pt-4 z-[110]">
            <ServiceCard />
          </div>
        </Transition>

        <Transition name="fade-slide">
          <div v-if="link.name === 'About Us' && activeMenu === 'about'" 
               class="absolute top-[100%] right-0 pt-4 z-[110]">
            <AboutCard />
          </div>
        </Transition>
      </div>
    </div>

    <div class="flex items-center gap-3 md:gap-5">
      <ThemeToggleComponent />
      
      <button class="hidden md:block bg-[#2D63ED] hover:bg-blue-600 px-5 md:px-7 py-2 md:py-2.5 rounded-[12px] text-xs md:text-sm font-sans-medium text-white transition-all shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95">
        Lets Connect
      </button>

      <button @click="toggleMobileMenu" class="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all">
        <svg class="w-6 h-6 transition-transform duration-300" :class="{ 'rotate-90': isMobileMenuOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </nav>

  <Transition enter-active-class="transition-opacity duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100" leave-active-class="transition-opacity duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0">
    <div v-if="isMobileMenuOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden" @click="toggleMobileMenu"></div>
  </Transition>

  <Transition enter-active-class="transition-transform duration-300 ease-out" enter-from-class="translate-x-full" enter-to-class="translate-x-0" leave-active-class="transition-transform duration-300 ease-in" leave-from-class="translate-x-0" leave-to-class="translate-x-full">
    <div v-if="isMobileMenuOpen" class="fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] z-[95] lg:hidden dark:bg-[#050B15]/95 bg-[#A5B5ED]/95 backdrop-blur-xl border-l dark:border-white/10 border-black/10 shadow-2xl overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-8">
          <img src="/images/Logo.png" alt="Logo" class="h-[30px] w-auto object-contain transition-all duration-500" :class="!isDark ? 'brightness-0' : ''" />
          <button @click="toggleMobileMenu" class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        
        <nav class="space-y-2">
          <div v-for="link in menuLinks" :key="link.path" class="group">
            <div 
              class="flex items-center justify-between rounded-xl transition-all"
              :class="[
                isDark ? 'hover:bg-white/5' : 'hover:bg-black/5',
                activeSubMenu === link.name ? 'bg-blue-500/10' : ''
              ]"
            >
              <RouterLink 
                :to="link.path"
                @click="toggleMobileMenu"
                class="flex-grow px-4 py-3 text-base font-medium transition-all"
                :class="[
                  isDark ? 'text-gray-300 group-hover:text-white' : 'text-slate-800 group-hover:text-blue-600',
                  $route.path === link.path ? 'text-blue-500' : ''
                ]"
              >
                {{ link.name }}
              </RouterLink>

              <div 
                v-if="link.name === 'Service' || link.name === 'About Us'"
                @click.stop="toggleSubMenu(link.name)"
                class="px-5 py-3 cursor-pointer border-l transition-colors hover:bg-blue-500/20"
                :class="isDark ? 'border-white/5' : 'border-black/5'"
              >
                <svg 
                  class="w-4 h-4 transition-transform duration-300"
                  :class="[
                    {'rotate-180 !text-blue-500': activeSubMenu === link.name},
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  ]"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>

            <Transition name="expand">
              <div v-if="activeSubMenu === link.name" class="ml-6 mt-1 space-y-1 overflow-hidden border-l-2 border-blue-500/30">
                <template v-if="link.name === 'Service'">
                  <RouterLink to="/career" @click="toggleMobileMenu" class="block p-3 text-sm transition-colors"
                              :class="isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'">
                    Careers
                  </RouterLink>
                  <RouterLink to="/contact" @click="toggleMobileMenu" class="block p-3 text-sm transition-colors"
                              :class="isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'">
                    Contact Us
                  </RouterLink>
                </template>
                
                <template v-else-if="link.name === 'About Us'">
                  <RouterLink to="/our-team" @click="toggleMobileMenu" class="block p-3 text-sm transition-colors"
                              :class="isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'">
                    Our Team
                  </RouterLink>
                </template>
              </div>
            </Transition>
          </div>
        </nav>

        <div class="mt-8 pt-6 border-t dark:border-white/10 border-black/10">
          <button class="w-full bg-[#2D63ED] hover:bg-blue-600 px-6 py-3 rounded-xl text-sm font-medium text-white transition-all shadow-lg shadow-blue-500/30">
            Lets Connect
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ref, onMounted, watch } from 'vue'
import ThemeToggleComponent from '../ThemeToggle.vue'
import ServiceCard from './ServiceCard.vue' 
import AboutCard from './AboutCard.vue'

const $route = useRoute()
const $router = useRouter()
const isDark = ref(true)
const isMobileMenuOpen = ref(false)

// State untuk Megamenu & Mobile Accordion
const activeMenu = ref(null)
const activeSubMenu = ref(null)
let timer = null

const menuLinks = [
  { name: 'Service', path: '/service' },
  { name: 'Portofolio', path: '/portofolio' },
  { name: 'News', path: '/news' },
  { name: 'About Us', path: '/about' }
]

const openMenu = (menu) => {
  if (timer) clearTimeout(timer)
  activeMenu.value = menu
}

const closeMenu = () => {
  timer = setTimeout(() => { activeMenu.value = null }, 300)
}

const toggleSubMenu = (name) => {
  activeSubMenu.value = activeSubMenu.value === name ? null : name
}

const goTo = (path) => {
  $router.push(path)
  toggleMobileMenu()
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
  if (!isMobileMenuOpen.value) activeSubMenu.value = null
}

const updateThemeStatus = () => {
  isDark.value = document.documentElement.classList.contains('dark')
}

watch(() => $route.path, () => {
  if (isMobileMenuOpen.value) toggleMobileMenu()
  activeMenu.value = null
})

onMounted(() => {
  updateThemeStatus()
  const observer = new MutationObserver(updateThemeStatus)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})
</script>

<style scoped>
/* Animasi Khusus Megamenu */
.fade-slide-enter-active, .fade-slide-leave-active {
  transition: all 0.3s ease-out;
}
.fade-slide-enter-from, .fade-slide-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

/* Animasi Expand Accordion Mobile */
.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease-in-out;
  max-height: 200px;
}
.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 4px; }
</style>