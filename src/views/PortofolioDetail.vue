<template>
  <div v-if="project" class="min-h-screen bg-transparent transition-colors duration-500">
    
    <section class="relative pt-32 pb-16 px-6 md:px-12 lg:px-20">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
          {{ project.title }}
        </h1>
        <p class="text-slate-600 dark:text-slate-400 max-w-3xl text-sm md:text-base leading-relaxed mb-12">
          {{ project.subtitle }}
        </p>

        <div class="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/5">
          <img :src="project.mainImage" :alt="project.title" class="w-full h-auto object-cover" />
        </div>
      </div>
    </section>

    <section class="pb-24 px-6 md:px-12 lg:px-20">
      <div class="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        <aside class="w-full lg:w-1/4">
          <div class="sticky top-32 p-6 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <h4 class="text-slate-900 dark:text-white font-bold mb-4 text-xs uppercase tracking-widest">Content</h4>
            <ul class="space-y-3">
              <li v-for="(content, idx) in project.sections" :key="idx" 
                  class="text-slate-500 dark:text-slate-400 text-xs md:text-sm hover:text-blue-500 transition-colors cursor-pointer">
                {{ content.heading }}
              </li>
            </ul>
          </div>
        </aside>

        <div class="w-full lg:w-3/4 space-y-12">
          <div v-for="(section, idx) in project.sections" :key="idx" class="group">
            <h2 class="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {{ section.heading }}
            </h2>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              {{ section.text }}
            </p>
          </div>
        </div>

      </div>
    </section>

    <header class="relative z-10 px-6 md:px-12 lg:px-20 overflow-hidden mb-10 pt-20 border-t border-slate-100 dark:border-white/5">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col lg:grid lg:grid-cols-2 lg:items-end justify-between gap-8 md:gap-16 border-b border-slate-100 dark:border-white/5 pb-12">
          <div class="max-w-2xl">
            <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block uppercase">
              Value Added
            </span>
            <h2 class="text-2xl md:text-4xl lg:text-4xl font-semibold text-slate-900 dark:text-white leading-[1.1]">
              Robust Infrastructure, Future- <br />
              <span class="text-blue-600">Ready Results</span>
            </h2>
          </div>
          <div class="max-w-xl lg:pb-2">
            <p class="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              Kami tidak hanya membangun sistem; kami memberikan aset digital yang mampu meningkatkan performa bisnis Anda secara keseluruhan.
            </p>
          </div>
        </div>
      </div>
    </header>

    <section class="relative z-10 py-10 px-6 md:px-12 lg:px-20">
      <div class="max-w-7xl mx-auto">
        <div class="bg-slate-50 dark:bg-[#0F172A] rounded-[40px] p-6 md:p-16 border border-slate-200 dark:border-white/5 relative overflow-hidden shadow-sm dark:shadow-2xl">
          <div class="relative z-10">
            <div class="flex flex-nowrap overflow-x-auto gap-6 pb-12 lg:flex-row lg:overflow-visible lg:justify-between scrollbar-hide snap-x snap-mandatory">
              
              <div class="flex-column-container">
                <div v-for="item in col1" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
              </div>

              <div class="flex-column-container lg:mt-24">
                <div v-for="item in col2" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
              </div>

              <div class="flex-column-container lg:mt-48">
                <div v-for="item in col3" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto py-24 px-6 md:px-12 lg:px-24 border-t border-slate-100 dark:border-slate-800/50">
      <div class="mb-20">
        <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block">
          Explore More
        </span>
        <h2 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
          See more <span class="text-blue-600">Portfolio</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        <router-link 
          v-for="(item, index) in limitedPortfolios" 
          :key="item.slug"
          :to="'/portfolio/' + item.slug"
          class="group"
          :class="[ index === 1 ? 'lg:mt-16' : '', index === 2 ? 'lg:mt-32' : '' ]"
        >
          <div class="bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 rounded-[24px] p-5 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-2">
            <div class="relative aspect-[4/3] overflow-hidden rounded-[18px] mb-6">
              <img :src="item.mainImage" :alt="item.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div class="flex justify-between items-center px-2">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
              <div class="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-slate-500 dark:text-slate-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="mt-32 flex justify-center">
        <router-link to="/portfolio" class="flex items-center gap-4 font-bold text-slate-900 dark:text-white group hover:text-blue-600 transition-all">
          Check All Portfolio
          <span class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg shadow-black/5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </router-link>
      </div>
    </section>
  </div>

  <div v-else class="h-screen flex items-center justify-center dark:bg-[#0A0F1C]">
     <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed, onMounted, watch } from 'vue'
import { portfolios } from '@/data/portfolioData'

const route = useRoute()

// 1. Ambil data project utama
const project = computed(() => {
  return portfolios.find(p => p.slug === route.params.slug)
})

// 2. Logic Berurutan (3 Project Setelah Project Ini)
const limitedPortfolios = computed(() => {
  const currentIndex = portfolios.findIndex(p => p.slug === route.params.slug);
  const result = [];
  for (let i = 1; i <= 3; i++) {
    const nextIndex = (currentIndex + i) % portfolios.length;
    result.push(portfolios[nextIndex]);
  }
  return result;
});

// 3. Scroll ke atas saat ganti project
watch(() => route.params.slug, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

onMounted(() => {
  window.scrollTo(0, 0)
})

// Data Services
const col1 = [
  { title: 'High-Scalability Systems', desc: 'Arsitektur perangkat lunak yang dirancang untuk tumbuh bersama bisnis Anda.' },
  { title: 'Optimized Business Workflow', desc: 'Otomatisasi proses manual yang memangkas waktu operasional.' }
];
const col2 = [
  { title: 'Full Data Sovereignty', desc: 'Kepemilikan penuh atas kode sumber dan basis data perusahaan.' },
  { title: 'Long-term Maintenance', desc: 'Jaminan performa sistem tetap prima melalui pemeliharaan berkala.' }
];
const col3 = [
  { title: 'Seamless Integration', desc: 'Sistem yang dapat terhubung sempurna dengan aplikasi pihak ketiga.' }
];
</script>

<style scoped>
.flex-column-container {
  @apply flex flex-col gap-6 md:gap-8 w-[280px] md:w-[340px] flex-shrink-0 snap-start lg:w-[31%] lg:flex-shrink;
}
.service-card {
  @apply p-8 bg-white dark:bg-[#1E293B]/50 border border-slate-200 dark:border-white/5 rounded-[28px] hover:border-blue-500/40 transition-all duration-500;
}
.dot-icon {
  @apply w-3 h-3 bg-blue-600 rounded-full mb-8 shadow-[0_0_15px_rgba(37,99,235,0.4)];
}
.card-title {
  @apply text-slate-900 dark:text-white font-bold text-xl mb-4 group-hover:text-blue-600 transition-colors;
}
.card-desc {
  @apply text-slate-600 dark:text-slate-400 text-sm leading-relaxed;
}
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>