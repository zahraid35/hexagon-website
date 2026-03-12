<template>
  <div class="min-h-screen bg-transparent transition-colors duration-300 overflow-x-hidden">
    <section class="relative z-10 flex flex-col items-center pt-20 pb-20 md:pt-32 md:pb-24 px-8 md:px-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full max-w-6xl mx-auto">
        <div class="order-2 lg:order-1 flex flex-col items-start">
          <h1 class="text-4xl md:text-5xl lg:text-5xl font-semibold leading-tight text-slate-900 dark:text-white mb-6" data-aos="fade-up">
            Be the best partner to <br>
            <span class="text-blue-600">create solutions together.</span>
          </h1>
          <p class="text-slate-500 dark:text-slate-400 md:text-lg max-w-md leading-relaxed mb-8" data-aos="fade-up" data-aos-delay="200">
            Come on, to see our other world of ideas & we will work as a great team.
          </p>
        </div>
        <div class="order-1 lg:order-2 flex justify-center lg:justify-end relative" data-aos="zoom-in" data-aos-delay="300">
          <img src="/images/lebah.png" alt="Bee" class="relative z-10 w-[300px] md:w-[450px] h-auto object-contain animate-float" />
        </div>
      </div>
    </section>

    <section class="py-24 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto">
        <div class="mb-16" data-aos="fade-up">
          <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block tracking-wider">
            Our Teams
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Meet the Minds Behind <br />
            <span class="text-blue-600">the Innovation.</span>
          </h2>
        </div>

        <div v-for="(category, index) in teamCategories" :key="index" class="mb-20 last:mb-0">
          <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-10 border-l-4 border-blue-600 pl-4">
            {{ category.name }}
          </h3>

          <div class="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 md:gap-6 pb-8 snap-x snap-mandatory scrollbar-hide">
            <div 
              v-for="(member, mIndex) in category.members" 
              :key="mIndex"
              class="flex-none w-[180px] sm:w-[240px] lg:w-full snap-start rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              data-aos="fade-up"
              :data-aos-delay="mIndex * 100"
            >
              <img 
                :src="member.image" 
                :alt="member.name + ' - ' + member.role" 
                class="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="w-full py-20 space-y-4 overflow-hidden bg-transparent">
      <div class="flex gap-4 animate-scroll-left whitespace-nowrap">
        <div v-for="i in 10" :key="'r1-'+i" class="flex gap-4">
          <div class="flex-shrink-0 w-[250px] md:w-[350px] h-[180px] md:h-[240px] rounded-3xl overflow-hidden shadow-lg">
            <img :src="`/images/foto${(i % 6) + 1}.png`" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      <div class="flex gap-4 animate-scroll-right whitespace-nowrap">
        <div v-for="i in 10" :key="'r2-'+i" class="flex gap-4">
          <div class="flex-shrink-0 w-[250px] md:w-[350px] h-[180px] md:h-[240px] rounded-3xl overflow-hidden shadow-lg">
            <img :src="`/images/foto${((i+3) % 6) + 1}.png`" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const teamCategories = ref([
  {
    name: 'Business',
    members: [
      { name: 'Maulis Taufik K. Purwadinata', role: 'CEO', image: '/images/Rectangle 11875.png' },
      { name: 'Ghiar Andriani', role: 'CFO', image: '/images/Rectangle 11876.png' },
      { name: 'Endar Suhendar', role: 'COO', image: '/images/Rectangle 11877.png' },
      { name: 'Dherri Syalman F.', role: 'Creative Director', image: '/images/Rectangle 11878.png' },
    ]
  },
  {
    name: 'IT',
    members: [
      { name: 'Maulis Taufik K. Purwadinata', role: 'CEO', image: '/images/Rectangle 11875.png' },
      { name: 'Ghiar Andriani', role: 'CFO', image: '/images/Rectangle 11876.png' },
      { name: 'Endar Suhendar', role: 'COO', image: '/images/Rectangle 11877.png' },
      { name: 'Dherri Syalman F.', role: 'Creative Director', image: '/images/Rectangle 11878.png' },
    ]
  },
  {
    name: 'Creative',
    members: [
      { name: 'Maulis Taufik K. Purwadinata', role: 'CEO', image: '/images/Rectangle 11875.png' },
      { name: 'Ghiar Andriani', role: 'CFO', image: '/images/Rectangle 11876.png' },
      { name: 'Endar Suhendar', role: 'COO', image: '/images/Rectangle 11877.png' },
      { name: 'Dherri Syalman F.', role: 'Creative Director', image: '/images/Rectangle 11878.png' },
    ]
  }
])
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
.animate-float {
  animation: float 6s ease-in-out infinite;
}

@keyframes scrollLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes scrollRight {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

.scrollbar-hide::-webkit-scrollbar {
  display: none; 
}

.scrollbar-hide {
  -ms-overflow-style: none;  
  scrollbar-width: none; 
}

.animate-scroll-left {
  animation: scrollLeft 40s linear infinite;
}

.animate-scroll-right {
  animation: scrollRight 40s linear infinite;
}

.animate-scroll-left:hover,
.animate-scroll-right:hover {
  animation-play-state: paused;
}
</style>