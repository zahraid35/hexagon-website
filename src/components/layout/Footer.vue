<template>
  <footer class="custom-footer relative w-full pt-16 md:pt-32 transition-colors duration-500 overflow-visible">
    <div class="relative max-w-5xl mx-auto px-4 md:px-6 font-sans overflow-visible">
      <div class="absolute -top-48 left-1/2 -translate-x-1/2 w-[130%] h-[180%] bg-blue-600/40 dark:bg-blue-900/10 blur-[160px] rounded-full -z-0 transition-colors"></div>

      <div 
        class="elips-section relative w-[120%] -ml-[10%] sm:w-full sm:ml-0 aspect-[1.4/1] sm:aspect-[1.8/1] md:aspect-[2/1] rounded-t-full flex flex-col items-center justify-end pb-8 sm:pb-12 md:pb-16 lg:pb-24 text-center overflow-visible z-10 border-t border-x border-white/30 dark:border-blue-500/20 shadow-[0_-25px_60px_-15px_rgba(52,89,214,0.6)] dark:shadow-none transition-all duration-500 px-4"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <div class="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none dark:opacity-0"></div>
        
        <span class="px-3 md:px-4 py-1 rounded-full bg-white/20 dark:bg-blue-500/10 border border-white/30 dark:border-blue-500/20 text-white dark:text-blue-400 text-[9px] md:text-[10px] mb-3 md:mb-6 backdrop-blur-md transition-colors">
          Review
        </span>
        
        <h2 class="text-white text-base sm:text-xl md:text-3xl lg:text-4xl font-bold leading-tight mb-4 sm:mb-6 md:mb-10 max-w-2xl px-2 md:px-4 drop-shadow-2xl transition-colors">
          Build the Future with Us! <br /> Start Your Partnership Now!
        </h2>
        
        <div class="flex flex-col sm:flex-row gap-2.5 sm:gap-3 md:gap-4 w-full max-w-md px-4 sm:px-0">
          <button class="w-full sm:w-auto px-6 md:px-10 py-2.5 md:py-3 rounded-xl bg-[#2563EB] text-white font-medium text-sm md:text-base shadow-2xl hover:bg-blue-700 transition-all border border-white/10">
            Lets Chat!
          </button>
          <button class="w-full sm:w-auto px-6 md:px-10 py-2.5 md:py-3 rounded-xl bg-white/10 backdrop-blur-md text-white font-medium text-sm md:text-base border border-white/20 hover:bg-white/20 transition-all">
            Request a Consultation
          </button>
        </div>
      </div>
    </div>

    <!-- Divider Line -->
    <div class="relative w-full h-[1px] bg-[#617EDF] dark:bg-blue-500/30 shadow-[0_0_60px_15px_rgba(97,126,223,0.9)] dark:shadow-[0_0_20px_2px_rgba(59,130,246,0.3)] z-20"></div>

    <!-- Footer Content -->
    <div class="footer-bottom relative pt-12 md:pt-20 pb-8 md:pb-12 transition-all duration-500">
      <div class="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <!-- Logo -->
        <div class="mb-16" data-aos="fade-up">
          <img src="/images/Logo.png" class="h-8" alt="Hexagon Inc Logo" />
        </div>

        <!-- Clients & Partnerships Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 lg:gap-24 mb-20 pb-20 border-b border-white/10 dark:border-white/5">
          
          <!-- Our Clients with Marquee -->
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 class="text-white dark:text-white/90 text-xl md:text-2xl font-light mb-8">Our Clients:</h3>
            <div class="relative overflow-hidden">
              <div class="flex animate-marquee hover:[animation-play-state:paused]">
                <!-- First set -->
                <div class="flex items-center gap-8 md:gap-12 shrink-0">
                  <img 
                    v-for="(tool, index) in tools" 
                    :key="`first-${index}`"
                    :src="tool.icon" 
                    class="h-8 md:h-10 opacity-80 hover:opacity-100 transition-opacity" 
                    alt="Client Logo" 
                  />
                </div>
                <!-- Duplicate set for seamless loop -->
                <div class="flex items-center gap-8 md:gap-12 shrink-0 ml-8 md:ml-12">
                  <img 
                    v-for="(tool, index) in tools" 
                    :key="`second-${index}`"
                    :src="tool.icon" 
                    class="h-8 md:h-10 opacity-80 hover:opacity-100 transition-opacity" 
                    alt="Client Logo" 
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Partnerships -->
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 class="text-white dark:text-white/90 text-xl md:text-2xl font-light mb-8">Partnerships:</h3>
            <div class="flex flex-wrap items-center gap-8 md:gap-12">
              <img src="/images/image 50.png" class="h-10 md:h-12 opacity-80 hover:opacity-100 transition-opacity" alt="Partnership 1" />
              <img src="/images/image 51.png" class="h-10 md:h-12 opacity-80 hover:opacity-100 transition-opacity" alt="Partnership 2" />
              <img src="/images/image 52.png" class="h-10 md:h-12 opacity-80 hover:opacity-100 transition-opacity" alt="Vokasi Indonesia" />
            </div>
          </div>
        </div>

        <!-- Footer Bottom Section -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 lg:gap-24">
          
          <!-- Company Info -->
          <div data-aos="fade-up" data-aos-delay="300">
            <h4 class="text-white dark:text-white/90 text-lg md:text-xl font-semibold mb-6">Hexagon Inc</h4>
            <div class="space-y-4 text-white/70 dark:text-white/60 text-sm md:text-base mb-8">
              <p>Jl. Abdul Halim No. 128,<br />Cimahi Tengah, Kota Cimahi 40522</p>
              <p class="underline underline-offset-4">(+62) 812 2218 1823</p>
              <a href="mailto:contact@hexagon.co.id" class="block underline underline-offset-4 hover:text-white transition-colors">
                contact@hexagon.co.id
              </a>
            </div>
            
            <!-- Social Icons -->
            <div class="flex gap-4">
              <a 
                v-for="icon in socialIcons" 
                :key="icon.name" 
                href="#" 
                class="w-10 h-10 rounded-full border border-white/30 dark:border-white/20 flex items-center justify-center hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
              >
                <img :src="icon.src" class="w-5 h-5" :alt="icon.name" />
              </a>
            </div>
          </div>

          <!-- Newsletter -->
          <div data-aos="fade-up" data-aos-delay="400">
            <h4 class="text-white dark:text-white/90 text-xl md:text-2xl font-light mb-3">Next in Commerce Newsletter</h4>
            <p class="text-white/70 dark:text-white/60 text-sm md:text-base mb-6">Trends & insights for commerce leaders</p>
            <button class="w-full max-w-md bg-[#1D47D1] hover:bg-[#5179F1] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg transition-colors">
              Subscribe
            </button>
          </div>

        </div>

        <!-- Copyright -->
        <div class="mt-16 pt-8 border-t border-white/10 dark:border-white/5">
          <p class="text-white/40 dark:text-white/30 text-xs md:text-sm">@2026 Hexagon Inc. All right Reserved</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const socialIcons = [
  { name: 'IG', src: '/images/chat.png' },
  { name: 'FB', src: '/images/facebook.png' },
  { name: 'BE', src: '/images/be.png' },
  { name: 'YT', src: '/images/youtube.png' },
  { name: 'DR', src: '/images/dribble.png' }
]

const tools = ref([
  { icon: '/images/client1.png'},
  { icon: '/images/client2.png' },
  { icon: '/images/client3.png'},
  { icon: '/images/client4.png' },
  { icon: '/images/client5.png' },
  { icon: '/images/client6.png' },
  { icon: '/images/client7.png' },
  { icon: '/images/client8.png' },
  { icon: '/images/client9.png' },
  { icon: '/images/client10.png' },
  { icon: '/images/client11.png' }
])
</script>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 30s linear infinite;
}

/* LIGHT MODE - Gradasi Biru */
.elips-section {
  background: linear-gradient(180deg, #3459D6 0%, #617EDF 100%);
}

.footer-bottom {
  background: linear-gradient(180deg, #617EDF 0%, #3459D6 100%);
}

/* DARK MODE - Gelap */
.dark .elips-section {
  background: linear-gradient(180deg, #050B15 0%, #0A1628 100%);
}

.dark .footer-bottom {
  background: linear-gradient(180deg, #0A1628 0%, #050B15 100%);
}
</style>