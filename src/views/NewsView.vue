<template>
  <div class="bg-transparent transition-colors duration-500">
    
    <section class="relative z-10 py-16 md:py-24 px-4 md:px-12 lg:px-20 font-sans overflow-hidden bg-transparent">
      <div class="w-full max-w-[1200px] mx-auto">
        
        <div class="mb-12 md:mb-20" data-aos="fade-up">
          <div class="flex items-center gap-2 mb-4">
            <span class="text-blue-600 dark:text-blue-500 text-[10px] md:text-xs font-bold tracking-widest uppercase">Blog</span>
            <span class="text-slate-300 dark:text-gray-600">/</span>
            <span class="text-slate-500 dark:text-gray-500 text-[10px] md:text-xs tracking-widest uppercase">Digital Commerce</span>
          </div>
          
          <div class="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
            <div class="flex-1 text-center md:text-left">
              <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
                Transformasi Digital di <span class="text-blue-600">Sektor Kesehatan</span>
              </h2>
              <div class="flex items-center justify-center md:justify-start gap-3">
                <div class="w-10 h-10 rounded-full bg-blue-600 overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
                  <div class="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600"></div>
                </div>
                <span class="text-slate-700 dark:text-white text-sm md:text-base font-semibold">Admin Hexagon</span>
              </div>
            </div>

            <div class="w-full md:w-[400px] lg:w-[500px] aspect-video flex-shrink-0 rounded-[24px] md:rounded-[32px] overflow-hidden group shadow-2xl shadow-blue-500/10">
              <img 
                src="/images/image3.png" 
                alt="Digital Transformation" 
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div class="w-full lg:w-2/3 space-y-8">
            <router-link 
              v-for="(item, index) in news" 
              :key="index" 
              :to="`/news/${item.slug}`"
              class="group block border-b border-slate-100 dark:border-white/5 pb-10 transition-all hover:bg-slate-50/50 dark:hover:bg-white/5 p-4 rounded-2xl" 
              data-aos="fade-up"
              :data-aos-delay="index * 100"
            >
              <div class="flex flex-col gap-4">
                <div class="flex items-center gap-3">
                  <span class="text-blue-600 text-[10px] font-bold uppercase tracking-widest">{{ item.category }}</span>
                  <span class="text-slate-400 text-[10px]">{{ item.date }}</span>
                </div>
                <h3 class="text-xl md:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {{ item.title }}
                </h3>
                <p class="text-slate-500 dark:text-slate-400 leading-relaxed text-sm md:text-base opacity-80 line-clamp-3">
                  {{ item.desc }}
                </p>
                <div class="flex items-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                  Read More <span class="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </router-link>
          </div>

          <div class="w-full lg:w-1/3 hidden lg:block">
            <div class="bg-slate-50 dark:bg-[#161B26] border border-slate-200 dark:border-white/5 rounded-[32px] p-8 sticky top-24">
              <h4 class="text-slate-900 dark:text-white font-bold mb-6 text-xs uppercase tracking-[0.2em] opacity-60 font-sans">Featured Topics</h4>
              <ul class="space-y-4">
                <li v-for="topic in ['Teknologi', 'Teknologi,Pendidikan', 'Teknologi,Sains', 'Teknologi,Kesehatan', 'Teknologi,Ekonomi', 'Keuangan,Teknologi,Ekonomi']" :key="topic" 
                  class="text-slate-600 dark:text-slate-400 text-sm hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors flex items-center gap-3 group font-medium">
                  <span class="w-1.5 h-1.5 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform shadow-[0_0_8px_rgba(37,99,235,0.5)]"></span>
                  {{ topic }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    /* Section Latest News */
    <section class="relative z-10 py-20 md:py-32 w-full flex flex-col items-center px-6 md:px-20 bg-transparent font-sans overflow-hidden transition-colors duration-500">
        <div class="w-full max-w-7xl">
          <div class="flex justify-between items-end mb-16" data-aos="fade-up">
              <div>
                <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 mb-4 inline-block tracking-widest uppercase">Updates</span>
                <h2 class="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">Latest News</h2>
              </div>
              
              <router-link to="/news" class="group flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-semibold">
                Check All News
                <svg class="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </router-link>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="fade-up">
              <div class="space-y-8">
                <router-link v-for="item in [news[0], news[3]]" :key="item.slug" :to="`/news/${item.slug}`" class="block group bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-white/5 rounded-[32px] p-5 hover:border-blue-500/30 transition-all duration-500 shadow-xl hover:shadow-blue-500/5">
                  <div class="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6 bg-slate-200 dark:bg-slate-800">
                      <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div class="flex justify-between items-center mb-4 px-1">
                      <span class="text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest">{{ item.category }}</span>
                      <span class="text-slate-400 dark:text-slate-500 text-[10px]">{{ item.date }}</span>
                  </div>
                  <h3 class="text-slate-900 dark:text-white font-bold text-lg leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">{{ item.title }}</h3>
                </router-link>
              </div>

              <div class="space-y-8 md:mt-20">
                <router-link v-for="item in [news[1], news[4]]" :key="item.slug" :to="`/news/${item.slug}`" class="block group bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-white/5 rounded-[32px] p-5 hover:border-blue-500/30 transition-all duration-500 shadow-xl hover:shadow-blue-500/5">
                  <div class="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6 bg-slate-200 dark:bg-slate-800">
                      <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div class="flex justify-between items-center mb-4 px-1">
                      <span class="text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest">{{ item.category }}</span>
                      <span class="text-slate-400 dark:text-slate-500 text-[10px]">{{ item.date }}</span>
                  </div>
                  <h3 class="text-slate-900 dark:text-white font-bold text-lg leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">{{ item.title }}</h3>
                </router-link>
              </div>

              <div class="space-y-8 md:mt-40">
                <router-link v-for="item in [news[2], news[5]]" :key="item.slug" :to="`/news/${item.slug}`" class="block group bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-white/5 rounded-[32px] p-5 hover:border-blue-500/30 transition-all duration-500 shadow-xl hover:shadow-blue-500/5">
                  <div class="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6 bg-slate-200 dark:bg-slate-800">
                      <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div class="flex justify-between items-center mb-4 px-1">
                      <span class="text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest">{{ item.category }}</span>
                      <span class="text-slate-400 dark:text-slate-500 text-[10px]">{{ item.date }}</span>
                  </div>
                  <h3 class="text-slate-900 dark:text-white font-bold text-lg leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">{{ item.title }}</h3>
                </router-link>
              </div>
          </div>
        </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const news = ref([
  {
    slug: 'kampus-merdeka-era-digital',
    category: 'Pendidikan',
    title: 'Kampus Merdeka di Era Digital: Tantangan dan Peluang bagi Mahasiswa Indonesia',
    desc: 'Program “Kampus Merdeka” yang digagas oleh Kemendikbudristek terus berevolusi mengikuti tren digitalisasi. Pada semester genap 2025, tercatat 162 perguruan tinggi telah menerapkan skema kurikulum berbasis proyek...',
    date: '2025-12-24',
    image: '/images/image5.jpg'
  },
  {
    slug: 'startup-edutech-belajar-pintar',
    category: 'Teknologi',
    title: 'Startup Edutech "Belajar Pintar" Raih Pendanaan Seri A Senilai Rp 50 M',
    desc: 'Belajar Pintar, platform edukasi digital yang diluncurkan tahun 2023, berhasil menggalang modal Seri A sebesar Rp 50 miliar dari konsorsium ventura Asia Tenggara...',
    date: '2025-12-24',
    image: '/images/image12.png'
  },
  {
    slug: 'peluncuran-pusat-inovasi-ai',
    category: 'Sains',
    title: 'Peluncuran Pusat Inovasi AI di Universitas Teknologi Surabaya',
    desc: 'Universitas Teknologi Surabaya (UTS) resmi membuka AI Innovation Hub pada 18 April 2025. Didukung hibah pemerintah dan swasta senilai Rp 10 miliar...',
    date: '2025-12-24',
    image: '/images/peluncuran.jpg'
  },
  {
    slug: 'transformasi-digital-kesehatan',
    category: 'Kesehatan',
    title: 'Transformasi Digital di Sektor Kesehatan: Layanan Konsultasi IT Hexagon',
    desc: 'PT Hexagon Karyatama Indonesia meluncurkan layanan konsultasi transformasi digital khusus sektor kesehatan mencakup audit sistem informasi...',
    date: '2025-12-24',
    image: '/images/image3.png'
  },
  {
    slug: 'implementasi-5G',
    category: 'Teknologi,Pendidikan',
    title: 'Implementasi 5G di Sekolah Negeri: Studi Kasus SMAN 5 Bogor',
    desc: 'SMP Negeri 5 Bogor menjadi pilot project 5G di sekolah negeri, bekerja sama dengan salah satu operator telekomunikasi. Fasilitas 5G memungkinkan siswa mengakses konten pembelajaran VR dan AR tanpa lag. Kepala Sekolah Suryani melaporkan peningkatan partisipasi praktikum sains hingga 30 %. Tantangan utama adalah kesiapan guru dalam mengelola konten digital; pihak sekolah kini menggelar pelatihan bulanan. Pemerintah kota mendukung dengan anggaran Rp 2 miliar untuk infrastruktur IT.',
    date: '2026-12-24',
    image: '/images/implementasi.jpg'
  },
  {
    slug: 'platform-kolaborasi',
    category: 'Teknologi',
    title: 'Platform Kolaborasi Developer “CodeLink” Bantu Proyek Open Source Lokal',
    desc: 'CodeLink, platform kolaborasi kode buatan komunitas developer Indonesia, resmi rilis April 2025 setelah 2 tahun beta. Fitur utamanya meliputi peer code review, manajemen issue, dan hosting repositori gratis. Lebih dari 250 proyek open source telah bergabung—mulai aplikasi e‑Governmen hingga sistem informasi desa. Co‑founder Andi Wijaya menyatakan targetnya mencapai 1.000 proyek pada akhir 2025 dan membuka program mentoring untuk pemula.',
    date: '2026-12-24',
    image: '/images/platform.png'
  },
])
</script>

<style scoped>

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>