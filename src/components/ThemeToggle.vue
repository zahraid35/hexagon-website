<template>
  <button 
    @click="toggleTheme"
    class="relative inline-flex h-9 w-16 items-center rounded-full transition-all duration-300 border-2 px-1 shadow-inner"
    :class="isDark ? 'bg-[#0F1B29]/40 border-white/10' : 'bg-gray-200 border-gray-300'"
  >
    <div
      class="flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ease-in-out shadow-lg z-10"
      :class="isDark ? 'translate-x-7 bg-[#1E293B]' : 'translate-x-0 bg-white'"
    >
      <MoonIcon v-if="isDark" class="h-4 w-4 text-white" />
      <SunIcon v-else class="h-4 w-4 text-blue-600" />
    </div>

    <SunIcon v-if="isDark" class="absolute left-2 h-4 w-4 text-white/20" />
    <MoonIcon v-if="!isDark" class="absolute right-2 h-4 w-4 text-gray-400/50" />
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { SunIcon, MoonIcon } from '@heroicons/vue/24/solid' 

const isDark = ref(true)

const toggleTheme = () => {
  isDark.value = !isDark.value
  
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light') {
    isDark.value = false
    document.documentElement.classList.remove('dark')
  } else {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})
</script>