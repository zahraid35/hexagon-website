<template>
  <div class="w-[850px] flex rounded-2xl overflow-hidden shadow-2xl border transition-all duration-300
              dark:bg-[#111827]/95 bg-white/95 backdrop-blur-xl dark:border-white/10 border-black/10">
    
    <div class="w-1/3 relative p-8 flex flex-col justify-end border-r dark:border-white/5 border-black/5 dark:bg-[#1A2333] bg-[#F0F4FF]">
      <div class="absolute inset-0 opacity-40">
        <img src="/images/Group 14.png" class="w-full h-full object-cover" />
      </div>
      <h3 class="relative z-10 text-3xl font-bold dark:text-white text-slate-900 leading-tight">
        Our<br>Services <span class="text-blue-500">→</span>
      </h3>
    </div>

    <div class="w-2/3 p-10 grid grid-cols-2 gap-8">
      <RouterLink to="/career" class="group p-4 rounded-xl hover:bg-blue-500/10 transition-all border border-transparent hover:border-blue-500/20">
        <h4 class="text-blue-600 dark:text-blue-400 font-bold mb-2 uppercase tracking-widest text-xs">Career</h4>
        <p class="text-sm dark:text-slate-400 text-slate-600 group-hover:dark:text-white group-hover:text-slate-900">
          Join our team and build the future of Hexagon Inc.
        </p>
      </RouterLink>

      <RouterLink to="/contact" class="group p-4 rounded-xl hover:bg-blue-500/10 transition-all border border-transparent hover:border-blue-500/20">
        <h4 class="text-blue-600 dark:text-blue-400 font-bold mb-2 uppercase tracking-widest text-xs">Contact Us</h4>
        <p class="text-sm dark:text-slate-400 text-slate-600 group-hover:dark:text-white group-hover:text-slate-900">
          Have a project in mind? Let's talk about your ideas.
        </p>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
const serviceData = [
  { title: 'Enterprise IT', items: ['Custom Software', 'Edutech Systems', 'Mobile App'] },
  { title: 'Cloud & Security', items: ['Infrastructure', 'Cybersecurity', 'Data Analytics'] },
  { title: 'Digital Transformation', items: ['IT Consulting', 'UI/UX Strategy'] }
]
</script>