<template>
  <div>
    <!-- Hero Section - Responsive -->
    <section class="relative z-10 flex flex-col items-center pt-[20px] pb-20 md:pt-[100px] md:pb-24 px-8 md:px-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full max-w-6xl mx-auto">
        <div class="order-2 lg:order-1 flex flex-col items-start md:pl-5 lg:pl-0">
          <div class="flex flex-wrap items-start gap-3 mb-8" data-aos="fade-down"></div>
          <h1 class="text-3xl md:text-5xl lg:text-5xl font-semibold leading-tight text-slate-900 dark:text-white mb-6" 
              data-aos="fade-up" 
              data-aos-delay="100">
            Be the best partner to <br><span class="text-blue-500">create solutions together.</span>
          </h1>
          
          <p class="text-slate-400 md:text-lg max-w-md leading-relaxed" 
            data-aos="fade-up" 
            data-aos-delay="200">
            Come on, to see our other world of ideas & we will work as a great team.
          </p>
        </div>

        <div class="hidden lg:flex order-1 lg:order-2 justify-center lg:justify-end relative" 
            data-aos="zoom-in" 
            data-aos-delay="300">
            <img 
              src="/images/lebah.png" 
              alt="Bee Illustration" 
              class="relative z-10 w-[450px] max-w-full h-auto object-contain animate-float"
            />
          </div>
      </div>
    </section>

    <!-- Journey Section - Responsive -->
    <section class="container mx-auto px-4 md:px-6 flex flex-col items-center pb-16 md:pb-20" data-aos="fade-up" data-aos-delay="100">  
      <div class="w-full max-w-[320px] md:max-w-[600px] min-h-[750px] md:min-h-[700px] bg-white/70 dark:bg-[#0A101C]/50 border border-slate-200 dark:border-white/5 rounded-[40px] px-8 py-16 md:p-12 flex flex-col items-start shadow-2xl backdrop-blur-sm transition-all mx-auto">
        
        <span class="text-slate-600 dark:text-gray-500 text-[10px] md:text-xs mb-10 block text-left w-full tracking-[0.2em]">
          Our Journeys
        </span>
        
        <div class="text-left mb-12 md:mb-16 space-y-8">
          <h2 class="text-[14px] md:text-[16px] font-medium text-slate-800 dark:text-gray-200 leading-[1.8] transition-colors">
            Hexagon Inc. is a company that operates in the field of digital artwork and IT solutions. With a focus on education and a commitment to providing high-quality services, we have established ourselves as a leading provider in our industry.
          </h2>
          
          <p class="text-slate-600 dark:text-gray-400 text-[11px] md:text-[13px] leading-[2] opacity-80 transition-colors">
            Starting its business in 2017 as a Strategic Business Unit of PT. Mizab Nusantara Kemilau, Hexagon Inc. has now grown into an independent company that thrives as a digital services provider. The company was reestablished in response to the growing demand in the digital industry while empowering potential and professional individuals during the pandemic situation.
          </p>
        </div>

        <div class="w-full mt-auto">
          <div class="mb-6">
            <h3 class="text-base md:text-lg font-bold text-slate-900 dark:text-white">
              {{ workshops[currentJourney].locationTitle }}
            </h3>
            <p class="text-[10px] md:text-[11px] text-slate-500 leading-relaxed">
              {{ workshops[currentJourney].address }}
            </p>
          </div>

          <div class="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-4">
            
            <div class="relative w-full max-w-[200px] h-[150px] flex-shrink-0 cursor-pointer">
              <div 
                v-for="(workshop, index) in workshops" 
                :key="index"
                @click="currentJourney = index"
                class="absolute inset-0 transition-all duration-500 ease-in-out"
                :style="getStackStyle(index)"
              >
                <div class="w-full h-full rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-xl bg-slate-100 dark:bg-[#0D1424]">
                  <img :src="workshop.image" class="w-full h-full object-cover" :class="{'grayscale opacity-40': currentJourney !== index}" />
                </div>
              </div>
            </div>

            <div class="w-full h-[150px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-black/5">
              <iframe 
                :key="workshops[currentJourney].mapUrl" 
                :src="workshops[currentJourney].mapUrl" 
                class="w-full h-full opacity-80 hover:opacity-100 transition-opacity" 
                style="border:0;" 
                allowfullscreen 
                loading="lazy">
              </iframe>
            </div>
          </div>
        </div>
      </div> 
    </section>

    <!-- Business Philosophy Section - Responsive -->
    <section class="relative z-10 py-16 md:py-24 px-6 flex flex-col items-center font-sans overflow-hidden" data-aos="fade-up" data-aos-delay="100">
      <div class="w-full max-w-[1100px]"> <div class="flex justify-center md:justify-start mb-8 md:mb-12">
          <span class="px-4 py-1.5 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 tracking-widest">
            Our Business Philosophy
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
          
          <div class="text-center md:text-left">
            <h2 class="text-3xl md:text-4xl lg:text-4xl font-semibold text-slate-900 dark:text-white leading-tight transition-colors">
              Guided by the Wisdom <br class="hidden lg:block"> of the Bee
            </h2>
          </div>

          <div class="space-y-6 text-slate-600 dark:text-gray-400 text-sm md:text-base lg:text-lg leading-[1.8] opacity-90 text-left transition-colors">
            <p>
              At Hexagon Inc., we are inspired by the bee, a creature esteemed in Islamic teachings as a special creation bestowed with wisdom (Surat An-Nahl, 68-69). Bees live with purpose, gathering from the best of nature and producing with goodness and benefit.
            </p>
            <p>
              Their loyalty, intelligence, and strength resonate with us. Just as bees always find their way home, we aim to navigate challenges with resilience and integrity, finding solutions regardless of the journey's difficulty.
            </p>
          </div>
        </div>

        <div class="relative mt-16 md:mt-24 flex justify-center group">
          <div class="absolute inset-0 bg-blue-500/15 blur-[80px] md:blur-[120px] rounded-full scale-75 group-hover:scale-110 transition-transform duration-1000"></div>
          
          <img 
            src="/images/lebah.png" 
            alt="Wisdom Bee" 
            class="relative z-10 w-[250px] md:w-[400px] lg:w-[500px] h-auto object-contain animate-float-slow"
          />
        </div>

      </div>
    </section>

    <!-- Vision & Mission Section - Responsive -->
    <section class="relative z-10 py-16 md:py-24 px-6 md:px-12 lg:px-20 flex flex-col items-center font-sans overflow-hidden" data-aos="fade-up">
      <div class="w-full max-w-[1200px]">
        
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
          <div class="max-w-xl text-left">
            <span class="px-3 py-1 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-6 inline-block">
              Portfolio
            </span>
            <h2 class="text-3xl md:text-4xl lg:text-4xl font-semibold text-slate-900 dark:text-white leading-tight">
              Empowering Growth with <br class="hidden md:block" /> Purpose and Integrity
            </h2>
          </div>
          <p class="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed max-w-sm md:text-right text-left opacity-80">
            Guided by a commitment to excellence and innovation, we envision a future where digital solutions drive positive impact. Our mission is to create sustainable growth by aligning business success with values that benefit both clients and communities.
          </p>
        </div>

        <div class="space-y-4 md:space-y-6">
          
          <div class="bg-[#111827] rounded-[24px] md:rounded-[32px] p-8 md:p-12 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
            <h3 class="text-2xl md:text-3xl font-semibold text-white">Our Vision</h3>
            <p class="text-gray-400 text-sm md:text-base lg:text-lg max-w-xl md:text-right text-center leading-relaxed">
              Our Vision is to be the leading provider of digital artwork and IT solutions in the industry. We strive to be at the forefront of innovation and to consistently exceed our clients expectations
            </p>
          </div>

          <div class="relative bg-[#111827] rounded-[24px] md:rounded-[32px] p-8 md:p-12 border border-white/5 overflow-hidden shadow-2xl">
            <div class="absolute inset-0 opacity-5 pointer-events-none" style="background-image: radial-gradient(circle, #fff 1px, transparent 1px); background-size: 40px 40px;"></div>

            <div class="relative z-10 flex flex-col items-center">
              <div class="text-center mb-12">
                <div class="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-4 shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
                <h3 class="text-2xl font-bold text-white mb-2">Our Values</h3>
                <p class="text-gray-500 text-xs tracking-tighter">Create a Distinct and Impactful Brand</p>
              </div>

              <div class="w-full flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-8 md:pb-0 scrollbar-hide snap-x snap-mandatory px-4 md:px-0">
                
                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Learn</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">There is nothing more expert than a learner.</p>
                </div>

                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Bright</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">We know the way, the path and the strategy. Give the solution.</p>
                </div>

                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Idea</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">Creativity is the way, innovation is the result.</p>
                </div>

                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Think Good</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">Think good, make a bright idea, give a solution.</p>
                </div>

                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Do Better</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">Learn more and more, update and upgrade, be the best version of yours.</p>
                </div>

                <div class="min-w-[280px] md:min-w-0 snap-center bg-[#1F2937] rounded-2xl p-6 border border-white/10 backdrop-blur-md transition-all hover:border-blue-500/50 group">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mb-6 group-hover:scale-150 transition-transform"></div>
                  <h4 class="text-white font-bold text-lg mb-2">Give the Best</h4>
                  <p class="text-gray-400 text-xs leading-relaxed">Everything that happens is the best.</p>
                </div>

              </div>
            </div>
          </div>

          <div class="bg-[#111827] rounded-[24px] md:rounded-[32px] p-8 md:p-12 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
            <h3 class="text-2xl md:text-3xl font-semibold text-white">Our Missions</h3>
            <p class="text-gray-400 text-sm md:text-base max-w-xl md:text-right text-center leading-relaxed">
              There is a belief that in order to grow a business, you have to be ruthless. But we believe there is a better way to grow. One where what is good for profits is also good for customers. We believe that business can grow with integrity and succeed with a sincere soul. That's why we create education applications and services, and communities that unite ecosystems to help businesses grow better every day.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section - Responsive -->
    <section class="relative z-10 py-16 md:py-24 px-6 flex flex-col items-center font-sans" data-aos="fade-up" data-aos-delay="100">
      <div class="w-full max-w-[1200px]">
        
        <div class="text-center mb-12 md:mb-16">
          <span class="text-slate-600 dark:text-gray-500 text-xs md:text-sm lg:text-[15px] mb-3 md:mb-4 block transition-colors">
            Our Teams
          </span>
          <h2 class="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-slate-900 dark:text-white mb-1 md:mb-2 leading-tight transition-colors">
            Meet the Minds Behind
          </h2>
          <h2 class="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-blue-600 dark:text-blue-500 leading-tight transition-colors">
            the Innovation.
          </h2>
        </div>

        <!-- Team Cards Grid - Responsive -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-20">
          <div 
            v-for="(member, index) in teamMembers" 
            :key="index"
            :data-aos="'fade-up'" 
            :data-aos-delay="100 * (index + 1)"
            class="relative"
          >
            <div class="transition-transform duration-500 hover:scale-110 hover:z-30 relative cursor-pointer rounded-2xl md:rounded-3xl overflow-hidden">
              <img 
                :src="member.image" 
                :alt="member.name" 
                class="w-full h-full object-cover block" 
              />
            </div>
          </div>
        </div>

        <!-- Team Photos Scrolling - Responsive -->
        <div class="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] space-y-3 md:space-y-4 overflow-hidden">
          
          <!-- Row 1 - Scrolling Right to Left -->
          <div class="relative overflow-hidden" data-aos="fade-left">
            <div class="flex gap-3 md:gap-4 animate-scroll-left">
              
              <!-- Images dengan ukuran responsive -->
              <div class="flex-shrink-0 w-[200px] md:w-[280px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto1.png" alt="Team Photo 1" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[280px] md:w-[400px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto2.png" alt="Team Photo 2" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[220px] md:w-[320px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto3.png" alt="Team Photo 3" class="w-full h-full object-cover" />
              </div>

              <!-- Duplicate for seamless loop -->
              <div class="flex-shrink-0 w-[200px] md:w-[280px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto1.png" alt="Team Photo 1" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[280px] md:w-[400px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto2.png" alt="Team Photo 2" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[220px] md:w-[320px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto3.png" alt="Team Photo 3" class="w-full h-full object-cover" />
              </div>

              <!-- Triple for longer seamless -->
              <div class="flex-shrink-0 w-[200px] md:w-[280px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto1.png" alt="Team Photo 1" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[280px] md:w-[400px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto2.png" alt="Team Photo 2" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[220px] md:w-[320px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto3.png" alt="Team Photo 3" class="w-full h-full object-cover" />
              </div>

            </div>
          </div>

          <!-- Row 2 - Scrolling Left to Right -->
          <div class="relative overflow-hidden" data-aos="fade-right">
            <div class="flex gap-3 md:gap-4 animate-scroll-right">
              
              <div class="flex-shrink-0 w-[240px] md:w-[350px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto4.png" alt="Team Photo 4" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[200px] md:w-[300px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto5.png" alt="Team Photo 5" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[260px] md:w-[380px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto6.png" alt="Team Photo 6" class="w-full h-full object-cover" />
              </div>

              <!-- Duplicate -->
              <div class="flex-shrink-0 w-[240px] md:w-[350px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto4.png" alt="Team Photo 4" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[200px] md:w-[300px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto5.png" alt="Team Photo 5" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[260px] md:w-[380px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto6.png" alt="Team Photo 6" class="w-full h-full object-cover" />
              </div>

              <!-- Triple -->
              <div class="flex-shrink-0 w-[240px] md:w-[350px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto4.png" alt="Team Photo 4" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[200px] md:w-[300px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto5.png" alt="Team Photo 5" class="w-full h-full object-cover" />
              </div>

              <div class="flex-shrink-0 w-[260px] md:w-[380px] h-[150px] md:h-[200px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-10">
                <img src="/images/foto6.png" alt="Team Photo 6" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Workshop {
  tag?: string;
  locationTitle: string;
  address: string;
  description: string;
  image: string;
  mapUrl: string;
}

const currentJourney = ref(0);

const workshops = ref<Workshop[]>([
  {
    locationTitle: 'Workshop 1',
    address: 'Jl. Abdul Halim No.128, Cimahi Tengah, Kota Cimahi 40522',
    description: 'Main Office',
    image: '/images/gedung1.png',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.5001690254119!2d107.55285673855958!3d-6.8905613982771055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e5cb18226777%3A0x3c510e98d895f96f!2sGg.%20Guna%20Bhakti-II%20Jl.%20Abdul%20Halim%20No.128%2C%20RT.01%2FRW.03%2C%20Cigugur%20Tengah%2C%20Kec.%20Cimahi%20Tengah%2C%20Kota%20Cimahi%2C%20Jawa%20Barat%2040522!5e0!3m2!1sid!2sid!4v1769230392785!5m2!1sid!2sid'
  },
  {
    locationTitle: 'Workshop 2',
    address: 'Jl. HMS Mintareja Sarjana Hukum No.1, Cimahi Tengah, Kota Cimahi, 40521',
    description: 'Studio Hub',
    image: '/images/gedung3.png',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9601946669404!2d107.53971757504358!3d-6.89536479310377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e59b48322cdb%3A0x10a755b12e9aef37!2sBITC%20(Baros%20Information%2C%20Technology%2C%20%26%20Creative%20Center!5e0!3m2!1sid!2sid!4v1769236024085!5m2!1sid!2sid'
  },
  {
    locationTitle: 'Workshop 3',
    address: 'Jl. Terusan Jakarta No. 175 A, Kec. Antapani, Kota Bandung, 40291',
    description: 'Production Hub',
    image: '/images/gedung2.png',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8145993025687!2d107.65306377930776!3d-6.912758275261365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7f80a3efcf3%3A0x16fb1dc7c00727ff!2sJl.%20Terusan%20Jakarta%20No.175a%2C%20Antapani%20Kulon%2C%20Kec.%20Antapani%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040291!5e0!3m2!1sid!2sid!4v1769236266997!5m2!1sid!2sid'
  },
]);

const getStackStyle = (index: number) => {
  const diff = (index - currentJourney.value + workshops.value.length) % workshops.value.length;
  
  if (diff === 0) {
    return { zIndex: 30, transform: 'rotate(0deg) translate(0px, 0px)', opacity: 1 };
  } else if (diff === 1) {
    return { zIndex: 20, transform: 'rotate(-4deg) translate(-15px, 5px)', opacity: 0.7 };
  } else {
    return { zIndex: 10, transform: 'rotate(-8deg) translate(-25px, 10px)', opacity: 0.4 };
  }
};

const teamMembers = ref([
  {
    name: 'Renaldi Yusfa R. Pamungkas',
    role: 'CEO',
    image: '/images/Rectangle 11875.png'
  },
  {
    name: 'Gilang Achmad',
    role: 'COO',
    image: '/images/Rectangle 11876.png'
  },
  {
    name: 'Erman Budiander',
    role: 'CTO',
    image: '/images/Rectangle 11877.png'
  },
  {
    name: 'Dhoni Syahrani R.',
    role: 'Creative Director',
    image: '/images/Rectangle 11878.png'
  }
])
</script>

<style scoped>
.hover\:z-20:hover {
  z-index: 20;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

@keyframes scrollLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.33%); }
}

@keyframes scrollRight {
  0% { transform: translateX(-33.33%); }
  100% { transform: translateX(0); }
}

.animate-scroll-left {
  animation: scrollLeft 30s linear infinite;
}

.animate-scroll-left:hover {
  animation-play-state: paused;
}

.animate-scroll-right {
  animation: scrollRight 30s linear infinite;
}

.animate-scroll-right:hover {
  animation-play-state: paused;
}

.vision-card-dark {
  background: #050B15;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.vision-card-dark:hover {
  border-color: rgba(59, 130, 246, 0.4);
}

.vision-card-inner {
  background: #0A101C;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.vision-card-inner:hover {
  border-color: rgba(59, 130, 246, 0.4);
}
</style>