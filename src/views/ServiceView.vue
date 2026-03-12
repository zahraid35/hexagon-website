<template>
  <div class="min-h-screen transition-colors duration-500 text-slate-900 dark:text-white font-sans selection:bg-blue-500 relative">

    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div class="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/5 dark:bg-blue-900/20 blur-[120px] rounded-full"></div>
      <div class="absolute bottom-40 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-indigo-600/5 dark:bg-indigo-900/10 blur-[100px] rounded-full"></div>
    </div>

    <!-- Hero Section - Responsive -->
    <section class="relative z-10 flex flex-col items-center pt-[20px] pb-20 md:pt-[105px] md:pb-24 px-6">      
      <div class="flex flex-wrap justify-center gap-3 mb-6 md:mb-8" data-aos="fade-down">
        <span class="px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 backdrop-blur-md text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400">
          Our Service
        </span>
      </div>

      <h1 class="text-center text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight mb-5 md:mb-6 leading-tight text-slate-900 dark:text-white transition-colors" data-aos="fade-up" data-aos-delay="100">
        Empowering your business <br />
        with <span class="text-blue-600 dark:text-blue-500 font-semibold">smart solutions.</span>
      </h1>

      <p class="text-slate-500 dark:text-gray-400 text-sm md:text-base lg:text-lg xl:text-xl text-center max-w-2xl mb-12 md:mb-16 transition-colors" data-aos="fade-up" data-aos-delay="200">
        We Provide Perfect IT Solutions For Your Business
      </p>

      <!-- Statistics Cards - Responsive -->
      <div :class="['max-w-6xl w-full mb-24 md:mb-32', 'md:grid md:grid-cols-3 md:gap-8', 'overflow-x-auto scrollbar-hide -mx-6 px-6 md:overflow-visible md:mx-0 md:px-0']">
        <div :class="['flex md:contents gap-4 md:gap-0 pb-4 md:pb-0']" :style="'width: max-content;'">
          <div 
            v-for="(stat, index) in statistics" 
            :key="index"
            ref="cardRefs"
            @mousemove="handleMouseMove($event, index)"
            @mouseleave="handleMouseLeave(index)"
            data-aos="zoom-in"
            :data-aos-delay="index * 150"
            class="relative p-[3px] md:p-[4px] rounded-[20px] md:rounded-[36px] overflow-hidden group transition-all duration-300 bg-slate-200 dark:bg-white/10 shadow-xl dark:shadow-none w-[75vw] md:w-auto flex-shrink-0 md:flex-shrink"
          >
            <div class="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" :style="glowStyles[index]">
              <div class="w-80 h-80 bg-blue-500 dark:bg-blue-400 blur-[40px] rounded-full opacity-90"></div>
            </div>

            <div class="relative z-10 p-5 md:p-8 rounded-[18px] md:rounded-[32px] h-full flex flex-col justify-between min-h-[160px] md:min-h-[220px] bg-white dark:bg-[#0f1419] transition-colors">
              <p class="text-slate-500 dark:text-gray-400 text-[10px] md:text-sm leading-relaxed mb-4 md:mb-8 group-hover:text-slate-900 dark:group-hover:text-gray-200 transition-colors">
                {{ stat.description }}
              </p>
              <div class="flex items-center justify-between w-full">
                <div class="w-10 h-10 md:w-14 md:h-14 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <component :is="stat.icon" class="w-5 h-5 md:w-7 md:h-7 text-blue-600 dark:text-blue-400" stroke-width="1.5" />
                </div>
                <h2 class="text-3xl md:text-5xl font-bold text-blue-600 dark:text-blue-500 tracking-tight">
                  {{ stat.count }}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="relative z-10 py-16 md:py-24 px-6 md:px-12 lg:px-20 font-sans transition-colors duration-500 bg-transparent">
      <div class="max-w-7xl mx-auto">
        <div class="mb-12 md:mb-16" data-aos="fade-up">
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6 leading-tight">
            Synergizing Logic and Creativity<br class="hidden md:block"/>
            to <span class="text-blue-600 dark:text-blue-400">Scale Your Business</span>
          </h2>
          <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base lg:text-lg max-w-3xl leading-relaxed">
            At Hexagon Inc., we merge strategic insight with cutting-edge technology to deliver solutions that drive your business forward.
          </p>
        </div>

        <div class="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl lg:rounded-[48px] p-8 md:p-12 lg:p-20 shadow-xl shadow-blue-500/5" data-aos="fade-up">
          
          <div class="mb-12 md:mb-20">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start">
              <h3 class="text-xl md:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                Enterprise IT Solutions: Building Scalable Architecture for Modern Organizations.
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                Kami membantu perusahaan mengubah kompleksitas teknis menjadi keunggulan operasional. Fokus pada skalabilitas dan keamanan tinggi untuk mendukung pertumbuhan bisnis Anda.
              </p>
            </div>
          </div>

          <div class="border-t border-slate-200 dark:border-slate-800 mb-12 md:mb-20"></div>

          <div class="mb-12 md:mb-20">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start">
              <h3 class="text-xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Custom Software Development
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                Sistem efisien, otomasi alur kerja, dan kepemilikan penuh atas aset digital tanpa batasan lisensi pihak ketiga.
              </p>
            </div>
          </div>

          <div class="border-t border-slate-200 dark:border-slate-800 mb-12 md:mb-20"></div>

          <div class="mb-12 md:mb-20">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start mb-10 md:mb-16">
              <h3 class="text-xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Digital Transformation Case Studies
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                Transformasi sistem logistik manual ke platform terintegrasi, mengurangi human error hingga 40%.
              </p>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-10">
              <div v-for="i in 3" :key="i" class="group relative overflow-hidden rounded-2xl md:rounded-[32px] bg-slate-200 dark:bg-slate-800" :class="i === 3 ? 'hidden lg:block' : ''">
                <img src="/images/image2.png" alt="Application" class="w-full h-full object-cover opacity-90 dark:opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              </div>
            </div>

            <router-link to="/portofolio" class="flex items-center gap-3 text-slate-900 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold group">
              Check All Portfolio
              <svg class="w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </router-link>
          </div>

          <div class="border-t border-slate-200 dark:border-slate-800 mb-12 md:mb-20"></div>

          <div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start mb-12 md:mb-16">
              <h3 class="text-xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Accelerate Innovation with Structured Roadmap
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                Kolaborasi terbuka melalui setiap tahap transformasi digital untuk memastikan keselarasan strategi.
              </p>
            </div>

            <div class="flex overflow-x-auto lg:grid lg:grid-cols-3 gap-6 pb-6 scrollbar-hide -mx-2 px-2">
              <div v-for="step in roadmapSteps" :key="step.number" class="min-w-[80vw] md:min-w-[45vw] lg:min-w-0 bg-white dark:bg-slate-800/40 rounded-3xl p-8 border border-slate-200 dark:border-slate-700/50 hover:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-blue-500/10">
                <div class="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-6">
                  <div class="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                </div>
                <h4 class="text-5xl font-black text-slate-200 dark:text-slate-700 mb-4 transition-colors group-hover:text-blue-500/20">{{ step.number }}</h4>
                <h5 class="text-lg font-bold text-slate-900 dark:text-white mb-3">{{ step.title }}</h5>
                <p class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{{ step.description }}</p>
              </div>
            </div>

            <div class="w-full flex justify-center mt-20 md:mt-32">
              <router-link to="/service-detail" class="flex items-center gap-3 text-slate-900 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold group">
                Check All Services
                <svg class="w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Reviews Section - Responsive -->
    <section class="relative z-10 py-24 md:py-32 flex flex-col items-center w-full px-6 font-sans overflow-hidden">
      <img src="/images/Assets 3 1.png" alt="Deco" class="absolute right-2 bottom-12 w-full h-auto object-contain pointer-events-none -z-10 transition-opacity" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[400px] md:h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div class="w-full max-w-6xl relative z-10">
        <div class="flex flex-col items-center mb-12 md:mb-16" data-aos="fade-down">
          <span class="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400 mb-5 md:mb-6 backdrop-blur-sm">
            Review
          </span>
          <h2 class="text-center text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 dark:text-white leading-tight transition-colors">
            Verify our track record, scale with <br class="hidden md:block">peace of mind.
          </h2>
        </div>
        
        <div class="flex lg:grid lg:grid-cols-3 gap-5 md:gap-6 overflow-x-auto lg:overflow-visible pb-10 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide snap-x snap-mandatory">
          
          <div 
            v-for="(review, index) in reviews" 
            :key="index" 
            data-aos="fade-up"
            :data-aos-delay="index * 150"
            class="group relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-full snap-center"
          >
            <div class="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-[28px] md:rounded-[32px] opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
            
            <div class="relative bg-white dark:bg-slate-900 backdrop-blur-2xl p-6 md:p-8 rounded-[28px] md:rounded-[32px] border border-slate-200 dark:border-slate-700/50 group-hover:border-blue-500/50 transition-all duration-500 h-full flex flex-col shadow-2xl">
              
              <div class="relative mb-5 md:mb-6">
                <div class="relative p-3 md:p-4 bg-blue-500/10 rounded-xl md:rounded-2xl border border-blue-500/20 inline-block group-hover:scale-110 transition-transform duration-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="md:w-7 md:h-7 text-blue-500 dark:text-blue-400">
                    <path d="M10 11L8 17H5L7 11H5V7H11V11H10ZM18 11L16 17H13L15 11H13V7H19V11H18Z" fill="currentColor"/>
                  </svg>
                </div>
              </div>

              <p class="text-slate-700 dark:text-slate-300 leading-relaxed mb-6 md:mb-8 flex-grow text-xs md:text-sm lg:text-base transition-colors">
                {{ review.comment }}
              </p>

              <div class="relative h-[1px] w-full mb-5 md:mb-6 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700/50 to-transparent"></div>
              </div>

              <div class="flex items-center gap-3 md:gap-4">
                <div class="relative flex-shrink-0">
                  <div class="relative p-[2px] rounded-full bg-gradient-to-tr from-blue-500 to-blue-400">
                    <img :src="review.avatar" class="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-2 ring-white dark:ring-slate-900" :alt="review.name" />
                  </div>
                  <div class="absolute bottom-0 right-0 w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="text-slate-900 dark:text-white font-bold text-sm md:text-base truncate">{{ review.name }}</h4>
                  <p class="text-slate-600 dark:text-slate-500 text-[10px] md:text-xs font-medium tracking-wider flex items-center gap-1">
                    {{ review.role }}
                    <svg class="w-3 h-3 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                    </svg>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { AcademicCapIcon, BookOpenIcon, TrophyIcon } from '@heroicons/vue/24/outline'

const hoveredIndex = ref(null)
const cardRefs = ref([])

const roadmapSteps = [
  {
    number: '01',
    title: 'Define the Core of Your System',
    description: 'Mengidentifikasi dan menetapkan elemen dasar yang akan mendorong bisnis Anda maju, menetapkan landasan untuk pertumbuhan yang berkelanjutan.'
  },
  {
    number: '02',
    title: 'System Development & UI Design',
    description: 'Membangun sistem yang berpusat pada pengguna dengan antarmuka intuitif yang meningkatkan pengalaman pengguna dan efisiensi operasional.'
  },
  {
    number: '03',
    title: 'Testing & Iterative Development',
    description: 'Pengujian ketat memastikan kualitas dan keandalan, dengan peningkatan berkelanjutan berdasarkan umpan balik dunia nyata.'
  },
  {
    number: '04',
    title: 'Quality Assurance & Stress Testing',
    description: 'Pengujian komprehensif di berbagai kondisi untuk menjamin kinerja dan stabilitas.'
  },
  {
    number: '05',
    title: 'Implementation & Continuous Support',
    description: 'Penerapan yang mulus dengan dukungan berkelanjutan untuk memastikan kesuksesan jangka panjang dan kemampuan beradaptasi.'
  }
]

const statistics = ref([
  { description: 'The number of companies that trust and choose Hexagon Inc.', count: '+100', icon: TrophyIcon },
  { description: 'Number of integrated media', count: '+100', icon: BookOpenIcon },
  { description: 'Number of vocational schools established in Indonesia', count: '+50', icon: AcademicCapIcon }
])

const glowStyles = reactive(statistics.value.map(() => ({
  left: '0px',
  top: '0px'
})))

const handleMouseMove = (event, index) => {
  const card = cardRefs.value[index]
  if (!card) return
  const rect = card.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  
  glowStyles[index] = {
    left: `${x - 160}px`,
    top: `${y - 160}px`,
    transition: 'none'
  }
}

const handleMouseLeave = (index) => {
  // handled by CSS group-hover
}

const services = ref([
  { title: 'Digital Solutions for<br/>Your Business', description: 'Develop custom digital products to drive growth and efficiency.', image: '/images/Group 14.png' },
  { title: 'Digital Marketing', description: 'Lead more quick & smart solution.', image: '/images/Group 13.png' },
  { title: 'Media Consultant', description: 'Expert thinking of developing and making your brands.', image: '/images/Group 15.png' },
  { title: 'Strategic Guide for<br/>Market Excellence', description: 'Using content as a vehicle, we strengthen your presence.', image: '/images/Group 16.png' }
])

const features = ref([
  { title: 'The Right Solution', desc: 'We understand that every business has unique needs. That\'s why our services are flexible.', image: '/images/4-35.png' },
  { title: 'Latest Technology', desc: 'We integrate cutting-edge technology to give optimal, effective, and efficient solutions.', image: '/images/r8.png' },
  { title: 'Always Ahead', desc: 'We don\'t just wait for opportunities—we create them. Our proactive approach keeps you ahead.', image: '/images/Rectangle 34.png' },
  { title: 'Efficient & Affordable', desc: 'We offer high-quality solutions at reasonable prices, maximizing your ROI.', image: '/images/Rectangle 48.png' },
  { title: 'Experienced Team', desc: 'Our professionals are deeply committed to helping your business succeed.', image: '/images/cyan_pink-View 3.png' }
])

const reviews = ref([
  { name: 'Dr. Agus Santoso', role: 'RSU Harapan Bunda', avatar: 'https://placehold.co/150?text=Dr.+Agus', comment: 'Hexagon Karyatama Indonesia membantu transformasi digital rumah sakit kami dengan sangat profesional. Mulai dari audit sistem hingga implementasi telemedicine, semua berjalan lancar dan tepat waktu.' },
  { name: 'Ibu Rina Maharani', role: 'PT. Prima Manufacturing', avatar: 'https://placehold.co/150?text=Ibu+Rina', comment: 'Tim Hexagon tidak hanya tanggap, tetapi juga proaktif dalam memberikan solusi IT yang sesuai kebutuhan industri manufaktur kami. Hasilnya, efisiensi produksi meningkat hingga 25 %.' },
  { name: 'Bapak Arif Nugroho', role: 'PT. Global Finance', avatar: 'https://placehold.co/150?text=Bapak+Arif', comment: 'Implementasi sistem keamanan data dan backup berbasis cloud dari Hexagon Karyatama sangat membantu kami menjaga kontinuitas bisnis. Support-nya cepat dan dokumentasinya lengkap.' },
])
</script>

<style scoped>
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>