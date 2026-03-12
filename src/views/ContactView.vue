<template>
    <section class="bg-transparent py-24 px-6 md:px-12 lg:px-24 transition-colors duration-300">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-20" data-aos="zoom-in">
            <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block tracking-wider">
                Contact
            </span>
            <h2 class="text-3xl md:text-6xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
                Get in Touch With Us!
            </h2>
            <p class="text-slate-600 dark:text-slate-400">Reach out for inquiries, support, or collaborations.</p>
            </div>            
        </div>
    </section>

    <section class="bg-transparent py-24 px-6 md:px-12 lg:px-24 transition-colors duration-300">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div data-aos="fade-right">
                <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block uppercase tracking-wider">
                Our Service
                </span>
                <h3 class="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                Let's Build Something <br />
                <span class="text-blue-600">Meaningful Together</span>
                </h3>
                <p class="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-md">
                Punya ide besar atau proyek yang ingin segera diwujudkan? Isi formulir di bawah ini. Kami akan mempelajari kebutuhan Anda dan kembali dengan solusi digital yang tepat dalam waktu kurang dari 24 jam.
                </p>
            </div>

            <div class="bg-slate-50 dark:bg-[#161D2C] p-8 md:p-10 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-xl" data-aos="fade-left">
                <form @submit.prevent="handleSubmit" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input v-model="contactForm.firstName" type="text" placeholder="First Name" class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                    <input v-model="contactForm.lastName" type="text" placeholder="Last Name" class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                </div>

                <input v-model="contactForm.email" type="email" placeholder="Email Address" class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input v-model="contactForm.phoneNumber" type="tel" placeholder="Phone Number" class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                    <input v-model="contactForm.companyName" type="text" placeholder="Company Name" class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>

                <textarea v-model="contactForm.message" rows="4" placeholder="Tell us about your project..." class="w-full bg-white dark:bg-[#0B0F17] border border-slate-300 dark:border-slate-700 rounded-xl px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"></textarea>

                <div class="space-y-4">
                    <p class="text-sm font-semibold text-slate-700 dark:text-slate-300">What can we help you with?</p>
                    <div class="flex flex-wrap gap-3">
                    <label v-for="service in servicesList" :key="service" class="group flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" :value="service" v-model="contactForm.services" class="hidden peer" />
                        <span class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all">
                        {{ service }}
                        </span>
                    </label>
                    </div>
                </div>

                <button type="submit" class="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]">
                    Submit Message
                </button>
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { AcademicCapIcon, BookOpenIcon, TrophyIcon } from '@heroicons/vue/24/outline'

const hoveredIndex = ref(null)
const cardRefs = ref([])

const contactForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  companyName: '',
  message: '',
  services: [] // Untuk menampung checkbox yang dipilih
})

const servicesList = [
  'Web Development', 'Mobile Development', 'UI/UX Design',
  'Generate AI Development', 'MVP', 'Staff Augmentation', 'Other'
]

const handleSubmit = () => {
  console.log('Form Data:', contactForm)
  alert('Thank you! Your message has been sent.')
  // Di sini kamu bisa tambahkan logic kirim email atau ke API
}
</script>

<style scoped>

</style>