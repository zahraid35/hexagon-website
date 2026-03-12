<template>
  <div class="min-h-screen bg-transparent transition-colors duration-500 font-sans">
    <div class="h-4 md:h-6"></div>

    <section class="relative z-10 pt-0 pb-12 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div class="w-full max-w-5xl mx-auto">
        
        <router-link 
          to="/news" 
          class="inline-flex items-center text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors mb-2 group text-sm font-medium"
        >
          <span class="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Kembali ke Berita
        </router-link>

        <h1 
          v-if="post"
          class="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-4"
          data-aos="fade-up"
        >
          {{ post.title }}
        </h1>

        <div 
          v-if="post"
          class="relative w-full aspect-[21/9] rounded-[24px] md:rounded-[40px] overflow-hidden mb-6 md:mb-10 shadow-2xl shadow-blue-500/10" 
          data-aos="zoom-in"
        >
          <img 
            :src="post.image" 
            :alt="post.title" 
            class="w-full h-full object-cover"
          />
        </div>

        <div class="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          
          <div class="w-full lg:w-1/4 lg:sticky lg:top-24 space-y-6 order-2 lg:order-1" data-aos="fade-right">
            <div>
              <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Diterbitkan :</p>
              <p class="text-slate-700 dark:text-slate-300 font-medium text-sm">{{ post?.date }}</p>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
                H
              </div>
              <div>
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Penulis :</p>
                <p class="text-slate-900 dark:text-white font-bold text-sm">Admin Hexagon</p>
              </div>
            </div>

            <div>
              <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Kategori :</p>
              <div class="flex flex-wrap gap-2">
                <span 
                  class="px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold border border-blue-100 dark:border-blue-500/20"
                >
                  {{ post?.category }}
                </span>
              </div>
            </div>
          </div>

          <div class="w-full lg:w-3/4 order-1 lg:order-2" data-aos="fade-up">
            <div class="prose prose-slate dark:prose-invert max-w-none">
              <p class="text-slate-600 dark:text-slate-300 text-lg md:text-xl leading-relaxed opacity-90 mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-blue-600 first-letter:mr-3 first-letter:float-left">
                {{ post?.desc }}
              </p>
              <p class="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                Hexagon Inc berkomitmen untuk terus mendukung digitalisasi di berbagai sektor melalui solusi teknologi yang inovatif dan terintegrasi.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <section class="py-12 bg-transparent border-t border-slate-100 dark:border-white/5">
      <div class="max-w-6xl mx-auto px-6">
        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-6">Berita Lainnya</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <router-link 
            v-for="item in relatedNews" 
            :key="item.slug"
            :to="`/news/${item.slug}`"
            class="group bg-white dark:bg-slate-900/50 p-3 rounded-[20px] border border-transparent hover:border-blue-500/30 transition-all duration-500 flex flex-col gap-4 shadow-sm"
          >
            <div class="w-full aspect-video rounded-xl overflow-hidden flex-shrink-0">
              <img :src="item.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div>
              <span class="text-blue-600 dark:text-blue-400 text-[9px] font-bold uppercase tracking-widest">{{ item.category }}</span>
              <h4 class="text-slate-900 dark:text-white font-bold text-xs mt-1 line-clamp-2 group-hover:text-blue-500 transition-colors">
                {{ item.title }}
              </h4>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import AOS from 'aos'

const route = useRoute()

// Data News yang kamu berikan
const news = ref([
  {
    slug: 'kampus-merdeka-era-digital',
    category: 'Pendidikan',
    title: 'Kampus Merdeka di Era Digital: Tantangan dan Peluang bagi Mahasiswa Indonesia',
    desc: 'Program “Kampus Merdeka” yang digagas oleh Kemendikbudristek terus berevolusi mengikuti tren digitalisasi. Pada semester genap 2025, tercatat 162 perguruan tinggi telah menerapkan skema kurikulum berbasis proyek, magang, dan pertukaran pelajar industri. Data PDDikti menunjukkan peningkatan partisipasi mahasiswa bidang TI dan data science sebesar 28 % dibanding tahun sebelumnya, meski masih ada kesenjangan infrastruktur di wilayah 3T. Beberapa kampus, seperti Universitas Indonesia, sudah membangun laboratorium virtual reality untuk simulasi industri, sedangkan di kampus daerah masih terkendala bandwidth dan pelatihan dosen. Pemerintah menyiapkan insentif hibah IT senilai Rp 200 miliar untuk memperkuat konektivitas dan pelatihan digital di 50 perguruan tinggi terpilih.',
    date: '2025-12-24',
    image: '/images/image5.jpg'
  },
  {
    slug: 'startup-edutech-belajar-pintar',
    category: 'Teknologi',
    title: 'Startup Edutech "Belajar Pintar" Raih Pendanaan Seri A Senilai Rp 50 M',
    desc: 'Belajar Pintar, platform edukasi digital yang diluncurkan tahun 2023, berhasil menggalang modal Seri A sebesar Rp 50 miliar dari konsorsium ventura Asia Tenggara. CEO Anisa Putri menyatakan dana akan difokuskan pada pengembangan AI tutor, ekspansi ke Sumatera dan Kalimantan, serta kolaborasi dengan 500 sekolah swasta. Fitur baru mencakup kuis adaptif berbasis machine learning dan modul video interaktif. Sejak Q1 2025, jumlah pengguna aktif naik dari 300 ribu menjadi 450 ribu pelajar. Belajar Pintar juga menjajaki kemitraan dengan Kementerian Agama untuk menyasar 20 ribu madrasah.',
    date: '2025-12-24',
    image: '/images/image12.png'
  },
  {
    slug: 'peluncuran-pusat-inovasi-ai',
    category: 'Teknologi,Sains',
    title: 'Peluncuran Pusat Inovasi AI di Universitas Teknologi Surabaya',
    desc: 'Universitas Teknologi Surabaya (UTS) resmi membuka AI Innovation Hub pada 18 April 2025. Didukung hibah pemerintah dan swasta senilai Rp 10 miliar, pusat ini dilengkapi GPU high‑performance, ruang kolaborasi startup, dan program inkubasi bagi mahasiswa. Rektor UTS, Prof. Budi Santoso, menargetkan 30 startup berbasis AI lahir dalam 2 tahun ke depan. Fokus riset meliputi otomasi manufaktur, prediksi hasil pertanian, dan analisis big data pelayanan publik.',
    date: '2025-12-24',
    image: '/images/peluncuran.jpg'
  },
  {
    slug: 'transformasi-digital-kesehatan',
    category: 'Teknologi,Kesehatan',
    title: 'Transformasi Digital di Sektor Kesehatan: Layanan Konsultasi IT Hexagon',
    desc: 'PT Hexagon Karyatama Indonesia meluncurkan layanan konsultasi transformasi digital khusus sektor kesehatan. Layanan mencakup audit sistem informasi, integrasi telemedicine, dan implementasi standar HIPAA serta ISO 27001. Menurut Rina Mahardika, Head of IT Consulting, minat rumah sakit swasta meningkat 40 % sejak akhir 2024. Proyek pilot pertama akan dijalankan di tiga RSU di Jawa Barat, dengan target digitalisasi rekam medis dan layanan antrian online sebelum akhir 2025.',
    date: '2025-12-24',
    image: '/images/image3.png'
  },
  {
    slug: 'implementasi-5G',
    category: 'Pendidikan',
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
  {
    slug: 'platform-kolaborasi',
    category: 'Teknologi',
    title: 'Platform Kolaborasi Developer “CodeLink” Bantu Proyek Open Source Lokal',
    desc: 'CodeLink, platform kolaborasi kode buatan komunitas developer Indonesia, resmi rilis April 2025 setelah 2 tahun beta. Fitur utamanya meliputi peer code review, manajemen issue, dan hosting repositori gratis. Lebih dari 250 proyek open source telah bergabung—mulai aplikasi e‑Governmen hingga sistem informasi desa. Co‑founder Andi Wijaya menyatakan targetnya mencapai 1.000 proyek pada akhir 2025 dan membuka program mentoring untuk pemula.',
    date: '2026-12-24',
    image: '/images/platform.png'
  },
])

const post = ref(null)

const getPost = () => {
  const slug = route.params.slug
  // WAJIB pakai news.value karena ini ref
  post.value = news.value.find(n => n.slug === slug)
}

const relatedNews = computed(() => {
  // Mengambil 3 berita selain yang sedang dibuka
  return news.value.filter(n => n.slug !== route.params.slug).slice(0, 3)
})

onMounted(() => {
  getPost()
  AOS.init({ duration: 800, once: true })
})

watch(() => route.params.slug, () => {
  getPost()
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>