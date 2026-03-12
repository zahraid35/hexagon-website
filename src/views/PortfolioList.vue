<template>
  <div class="bg-transparent min-h-screen pt-32 pb-20 transition-colors duration-500">
    <div class="max-w-7xl mx-auto px-6">
      
      <div class="mb-16">
        <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Our Portfolio</h1>
        <p class="text-slate-500 dark:text-slate-400">Explore our latest digital transformation projects.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="item in portfolios" :key="item.id" 
             class="group bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-white/5 rounded-[32px] p-5 hover:border-blue-500/30 transition-all duration-500">
          
          <div class="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6 bg-slate-200 dark:bg-slate-800">
            <img :src="item.mainImage" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>

          <div class="px-2">
            <span class="text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest">{{ item.category }}</span>
            <h3 class="text-slate-900 dark:text-white font-bold text-xl mt-2 mb-6 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {{ item.title }}
            </h3>

            <router-link 
              :to="'/portfolio/' + item.slug" 
              class="inline-flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm"
            >
              View Case Study 
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </router-link>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { portfolios } from '@/data/portfolioData'; // Ambil dari data terpusat
</script>