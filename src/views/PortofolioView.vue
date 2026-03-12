<template>
  <div class="min-h-screen text-white font-sans selection:bg-blue-500 relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div class="absolute top-0 right-0 w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-blue-900/20 blur-[100px] md:blur-[120px] rounded-full"></div>
        <div class="absolute bottom-40 left-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-indigo-900/10 blur-[80px] md:blur-[100px] rounded-full"></div>
    </div>

    <!-- Hero Section - Responsive -->
    <section class="relative z-10 flex flex-col items-center pt-[20px] pb-20 md:pt-[105px] md:pb-24 px-6">      
      <div class="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8" data-aos="fade-down">
        <span class="px-3 py-1 md:px-6 md:py-2 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 backdrop-blur-md text-[10px] md:text-sm font-medium text-blue-600 dark:text-blue-400">
          Our Portofolio
        </span>
      </div>

      <h1 class="text-center text-[22px] md:text-4xl lg:text-5xl xl:text-7xl font-semibold tracking-tighter mb-5 md:mb-6 leading-tight text-slate-900 dark:text-white transition-colors max-w-[90vw] md:max-w-4xl mx-auto px-2" data-aos="fade-up" data-aos-delay="100">
        Showcasing the excellence <br class="hidden md:block"> and diversity of our projects.
      </h1>

      <p class="text-slate-500 dark:text-gray-400 text-[11px] md:text-base lg:text-lg xl:text-xl text-center max-w-none mb-12 md:mb-16 transition-colors whitespace-nowrap" data-aos="fade-up" data-aos-delay="200">
        Mengembangkan Bisnis, Satu Solusi pada Satu Waktu
      </p>
    </section>

    <!-- Portfolio Grid Section - Responsive -->
    <section class="relative z-10 py-12 md:py-24 flex flex-col items-center w-full overflow-hidden px-6">
    <div class="w-full max-w-6xl">

      <div class="flex flex-col items-start mb-12 md:mb-16" data-aos="fade-down">
        <span class="px-4 py-1.5 rounded-full bg-blue-500/5 dark:bg-white/5 border border-blue-200 dark:border-white/10 text-[10px] md:text-sm font-medium text-blue-600 dark:text-blue-400 mb-6">
          Portfolio
        </span>

        <h2 class="text-left text-[24px] leading-[32px] md:text-[32px] md:leading-[46px] lg:text-4xl font-semibold text-slate-900 dark:text-white">
          We provide perfect IT solutions for your <br class="hidden md:block"> business
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <router-link
          v-for="(item, index) in displayedPortfolios"
          :key="index"
          :to="`/portfolio/${item.slug}`"
          :class="[
            index % 2 !== 0 ? 'md:translate-y-16' : '', 
            'relative group block overflow-hidden rounded-xl bg-slate-900 border border-white/10 shadow-lg cursor-pointer'
          ]"
        >
          <div class="aspect-[4/4] relative w-full h-full">
            <img
              :src="item.image"
              class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000 ease-in-out"
            />
            
            <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>

            <div class="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
              
              <div class="transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-2">
                <p class="text-blue-400 text-[10px] font-medium mb-1 uppercase tracking-wider">
                  {{ item.category || 'Web Dashboard' }}
                </p>
                <h3 class="text-white font-bold text-lg md:text-xl leading-tight">
                  {{ item.title }}
                </h3>
              </div>

              <div class="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                <div class="overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p class="text-gray-300 text-sm mt-3 line-clamp-3">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { AcademicCapIcon, BookOpenIcon, TrophyIcon } from '@heroicons/vue/24/outline'

const hoveredIndex = ref(null)
const windowWidth = ref(window.innerWidth);

const updateWidth = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => window.addEventListener('resize', updateWidth));
onUnmounted(() => window.removeEventListener('resize', updateWidth));

// Computed property untuk membatasi jumlah card
const displayedPortfolios = computed(() => {
  // Jika lebar layar di bawah 768px (Mobile), tampilkan 2
  if (windowWidth.value < 768) {
    return portfolios.value.slice(0, 12);
  }
  // Jika Tablet/Desktop, tampilkan 6
  return portfolios.value.slice(0, 12);
});

const portfolios = ref([
  { 
    title: 'Berseka Application', 
    slug: 'berseka-application',
    description: 'Berseka is a waste management application designed to support efficient and eco-friendly waste management.', 
    image: '/images/image1.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Smartpol Application', 
    slug: 'smartpol-application',
    description: 'Smartpol is a digital service specifically designed for political campaigns.', 
    image: '/images/image2.png', 
    spanClass: 'md:row-span-2'
  },
  { 
    title: 'Edutama', 
    slug: 'edutama-finance',
    description: 'Edutama is a financial application designed to assist private schools and educational institutions.', 
    image: '/images/image3.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Berseka Application 2', 
    slug: 'berseka-application-2',
    description: 'Supporting eco-friendly waste management solutions.', 
    image: '/images/image4.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'KEMENKOP RI', 
    slug: 'kemenkop-ri',
    description: 'Providing valuable insights and supporting initiatives for KEMENKOP RI.', 
    image: '/images/image5.jpg', 
    spanClass: 'md:row-span-2' 
  },
  { 
    title: 'NASA ACADEMY', 
    slug: 'nasa-academy',
    description: 'Mockup web design for NASA Academy project.', 
    image: '/images/image6.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Allathif Islamic School', 
    slug: 'allathif-islamic-school',
    description: 'Comprehensive Social Media Management and creative direction.', 
    image: '/images/image7.jpg', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'BERBUDI APPS', 
    slug: 'berbudi-apps',
    description: 'Marketplace application for entrepreneurs along Jalan Budi.', 
    image: '/images/image8.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Hexamedia', 
    slug: 'hexamedia-portal',
    description: 'Design and operational management of a digital news portal.', 
    image: '/images/image9.jpg', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Jatidiri.app', 
    slug: 'jatidiri-app',
    description: 'Super app focused on psychology, helping users discover their potential and interests.', 
    image: '/images/image10.png', 
    spanClass: 'md:row-span-1' 
  },
  { 
    title: 'Shaneema', 
    slug: 'shaneema-modest',
    description: 'Art direction and full-scale product photography for modest fashion brand.', 
    image: '/images/image11.jpg', 
    spanClass: 'md:row-span-1' 
  }
])

const getImageUrl = (name) => {
  const fileName = name.split('/').pop(); 
  return new URL(`/images/${fileName}`, import.meta.url).href;
}
</script>

<style scoped>
</style>