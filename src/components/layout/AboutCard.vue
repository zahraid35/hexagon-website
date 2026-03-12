<template>
  <div class="w-[600px] flex rounded-2xl overflow-hidden shadow-2xl border transition-all duration-300
              dark:bg-[#111827]/95 bg-white/95 backdrop-blur-xl dark:border-white/10 border-black/10">
    
    <div class="w-2/5 relative p-8 flex flex-col justify-end border-r dark:border-white/5 border-black/5 dark:bg-[#1A2333] bg-[#F0F4FF]">
      <div class="absolute inset-0 opacity-40">
        <img src="/images/Group 14.png" class="w-full h-full object-cover" alt="Visual Decor" />
      </div>
      
      <h3 class="relative z-10 text-2xl font-bold dark:text-white text-slate-900 leading-tight">
        About<br>Hexagon <span class="text-blue-500">→</span>
      </h3>
    </div>

    <div class="w-3/5 p-8 flex flex-col justify-center">
      <RouterLink 
        to="/our-team" 
        class="group p-5 rounded-xl hover:bg-blue-500/10 transition-all border border-transparent hover:border-blue-500/20"
      >
        <div class="flex items-center justify-between mb-2">
          <h4 class="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest text-xs">
            Our Team
          </h4>
          <svg class="w-4 h-4 text-blue-500 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
        <p class="text-sm dark:text-slate-400 text-slate-600 group-hover:dark:text-white group-hover:text-slate-900 leading-relaxed">
          The brilliant minds behind our success. Get to know the experts driving innovation at Hexagon Inc.
        </p>
      </RouterLink>
      
      </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
/* Tambahan style jika diperlukan */
</style>