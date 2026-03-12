<template>
  <div class="min-h-screen transition-colors duration-500 text-slate-900 dark:text-white font-sans selection:bg-blue-500 relative">
    
    <!-- SECTION HERO -->
    <section class="relative z-10 flex flex-col items-center pt-[20px] pb-20 md:pt-[105px] md:pb-24 px-6">      
      <!-- Badges - Responsive -->
      <div class="flex flex-wrap justify-center gap-3 mb-8" data-aos="fade-down">
        <span class="px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-slate-300 dark:border-gray-600 text-[10px] md:text-sm font-medium text-slate-600 dark:text-gray-300 transition-colors">
          IT Solution
        </span>
        <span class="px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-blue-500/5 dark:bg-white/5 border border-blue-200 dark:border-white/10 backdrop-blur-md text-[10px] md:text-sm font-medium text-blue-600 dark:text-blue-400 transition-colors">
          Digital Solutions for Ur Business
        </span>
      </div>

      <!-- Main Heading - Responsive -->
      <h1 class="text-center text-[28px] leading-[36px] md:text-[42px] md:leading-[55px] lg:text-7xl font-semibold tracking-tight mb-6 text-slate-900 dark:text-white transition-all" data-aos="fade-up" data-aos-delay="100">
        Transforming Ideas <br />
        into <span class="text-blue-600 dark:text-blue-500 font-semibold">Digital Excellence.</span>
      </h1>

      <!-- Subtitle - Responsive -->
      <p class="text-slate-500 dark:text-gray-400 text-sm md:text-base lg:text-xl text-center max-w-2xl mb-12 md:mb-16 transition-all leading-relaxed" data-aos="fade-up" data-aos-delay="200">
        Be the best partner to create solutions together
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

    <!-- SECTION PORTFOLIO -->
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

        <div class="w-full flex justify-center mt-24 md:mt-32">
          <router-link to="/allportfolio" class="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-all font-medium group">
            Check All Portfolio 
            <svg class="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- SECTION SERVICE -->
    <section class="relative z-10 py-16 md:py-20 px-6 flex flex-col items-center overflow-hidden">
      <div class="flex flex-wrap justify-center gap-3 mb-6 md:mb-8" data-aos="fade-down">
        <span class="px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] md:text-sm font-medium text-blue-600 dark:text-blue-400 backdrop-blur-md">
          Service
        </span>
      </div>

      <h2 class="text-center text-[24px] leading-[32px] md:text-[36px] md:leading-[46px] lg:text-5xl font-semibold tracking-tight mb-3 md:mb-4 max-w-3xl text-slate-900 dark:text-white" data-aos="fade-up">
        Discover solutions crafted for your business growth.
      </h2>

      <p class="text-slate-600 dark:text-gray-500 text-sm md:text-base lg:text-lg text-center max-w-2xl mb-12 md:mb-16 leading-relaxed" data-aos="fade-up" data-aos-delay="100">
        Be the best partner to create solutions together
      </p>

      <div class="w-full max-w-6xl mx-auto px-4">
        <!-- Mobile: Horizontal Scroll -->
        <div class="flex md:hidden overflow-x-auto scrollbar-hide -mx-4 px-4 gap-5 pb-8 snap-x snap-mandatory">
          <div v-for="(service, index) in [services[0], services[2], services[3]]" :key="index" 
          class="service-card w-[85vw] flex-shrink-0 snap-center relative rounded-[28px] overflow-hidden border border-slate-200 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 shadow-xl flex flex-col h-[420px]">
        
        <!-- Gambar Section -->
        <div class="h-1/2 w-full flex items-start relative overflow-hidden p-0" 
            :class="index === 0 ? 'justify-start' : index === 1 ? 'justify-center' : 'justify-end'">
          <div v-if="index !== 0" class="absolute inset-0 bg-blue-500/5 blur-2xl rounded-full scale-75"></div>
          <img :src="service.image" 
              class="relative z-10 h-full object-contain drop-shadow-2xl" 
              :class="[
                index === 0 ? 'w-3/5 object-left-top' : 
                index === 1 ? 'w-full object-top' : 
                'w-3/5 object-right-top'
              ]" />
        </div>

        <!-- Text Section -->
        <div class="h-1/2 w-full p-8 pt-0 flex flex-col justify-start" 
                :class="index === 0 ? 'text-right' : index === 1 ? 'text-center' : 'text-left'">
              <h3 class="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3 leading-tight" v-html="service.title"></h3>
              <p class="text-slate-700 dark:text-gray-400 text-xs leading-relaxed">
                {{ service.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Desktop: Grid Layout -->
        <div class="hidden md:grid grid-cols-12 gap-5 lg:gap-6">
          <div class="service-card col-span-12 relative rounded-[32px] overflow-hidden border border-slate-200 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 shadow-xl group">
            <div class="flex flex-col md:flex-row items-start md:items-center min-h-[300px] lg:min-h-[350px]"> 
              
              <div class="w-full md:w-1/2 relative p-0 pl-0 md:p-10 flex justify-start md:justify-center items-start md:items-center overflow-visible  md:-left-10 md:-top-2 lg:-left-28">
                <img 
                  :src="services[0].image" 
                  class="w-3/4 md:w-full scale-110 md:scale-125 lg:scale-150 max-h-[200px] md:max-h-[250px] object-contain ml-0 md:ml-0 transition-transform duration-700 group-hover:scale-[1.6]" 
                />
              </div>

              <div class="w-full md:w-1/2 p-5 md:p-10 lg:p-16 flex flex-col justify-start md:justify-center items-start md:items-end text-left md:text-right z-20">
                <h3 class="text-2xl lg:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2 md:mb-4" v-html="services[0].title"></h3>
                <p class="text-slate-700 dark:text-gray-400 text-sm lg:text-lg leading-relaxed">
                  {{ services[0].description }}
                </p>
              </div>
            </div>
          </div>

          <div class="service-card col-span-6 relative rounded-[32px] overflow-hidden border border-slate-200 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 shadow-xl group min-h-[400px]">
            <div class="absolute inset-x-0 -top-10 flex justify-center p-8 transition-transform duration-700 group-hover:scale-110">
              <img :src="services[2].image" class="w-[80%] h-auto object-contain drop-shadow-2xl" />
            </div>
            <div class="absolute inset-x-0 bottom-0 p-8 lg:p-10 flex flex-col items-center text-center bg-gradient-to-t from-slate-50 dark:from-slate-900 via-slate-50/90 dark:via-slate-900/90 to-transparent">
              <h3 class="text-xl lg:text-2xl font-bold text-blue-600 dark:text-blue-400 mb-3" v-html="services[2].title"></h3>
              <p class="text-slate-700 dark:text-gray-400 text-sm lg:text-base leading-relaxed">{{ services[2].description }}</p>
            </div>
          </div>

          <div class="service-card col-span-6 relative rounded-[32px] overflow-hidden border border-slate-200 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 shadow-xl group min-h-[400px]">
            <div class="absolute -right-10 -top-5 w-[70%] z-10 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3">
              <img :src="services[3].image" class="w-full h-auto object-contain drop-shadow-2xl" />
            </div>
            <div class="absolute inset-x-0 bottom-0 p-8 lg:p-10 flex flex-col items-start text-left bg-gradient-to-t from-slate-50 dark:from-slate-900 via-slate-50/90 dark:via-slate-900/90 to-transparent z-20">
              <h3 class="text-xl lg:text-2xl font-bold text-blue-600 dark:text-blue-400 mb-3" v-html="services[3].title"></h3>
              <p class="text-slate-700 dark:text-gray-400 text-sm lg:text-base leading-relaxed">{{ services[3].description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION REVIEW -->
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

    <section class="relative z-10 py-16 md:py-24 px-6 md:px-12 lg:px-20" data-aos="fade-up">
      <div class="text-center mb-12 md:mb-16">
        <span class="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-medium">Why Choose Us</span>
        <h2 class="text-slate-900 dark:text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mt-5 md:mt-6">
          Why Choose <span class="text-blue-600">Hexagon inc?</span>
        </h2>
      </div>

      <div class="md:hidden overflow-x-auto scrollbar-hide -mx-6 px-6">
        <div class="flex gap-4 pb-4" style="width: max-content;">
          <div 
            v-for="(item, index) in features" 
            :key="index"
            class="relative overflow-hidden rounded-[10px] border border-slate-200 dark:border-slate-800 w-[85vw] h-[450px] flex-shrink-0 cursor-pointer"
          >
            <div class="absolute inset-0 z-0">
              <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            </div>

            <div class="absolute inset-0 z-10 flex flex-col justify-end p-6">
              <h3 class="text-white font-bold leading-tight text-xl mb-3">
                {{ item.title }}
              </h3>
              <p class="text-gray-200 text-sm leading-relaxed">
                {{ item.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="hidden md:flex max-w-7xl mx-auto gap-4 h-[500px] lg:h-[550px]">
        <div 
          v-for="(item, index) in features" 
          :key="index"
          @mouseenter="hoveredIndex = index"
          @mouseleave="hoveredIndex = null"
          :class="[
            'relative overflow-hidden rounded-[10px] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer border dark:border-slate-800',
            'h-full w-full',
            hoveredIndex === index ? 'flex-[3] border-blue-500/50 shadow-2xl' : 'flex-1 border-slate-200'
          ]"
        >
          <div class="absolute inset-0 z-0">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
          </div>

          <div class="absolute inset-0 z-10 flex flex-col justify-end p-6 lg:p-10">
            <div class="w-full transition-all duration-500">
              <h3 
                class="text-white font-bold leading-tight transition-all duration-500"
                :class="hoveredIndex === index ? 'text-2xl lg:text-3xl mb-3' : 'text-lg lg:text-2xl mb-2'"
              >
                {{ item.title }}
              </h3>

              <div 
                class="transition-all duration-500 ease-in-out overflow-hidden"
                :class="hoveredIndex === index ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'"
              >
                <p class="text-gray-200 text-sm lg:text-base leading-relaxed">
                  {{ item.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION MITRA -->
    <section class="relative z-10 py-20 md:py-24 px-6 flex flex-col items-center overflow-hidden">
      <img src="/images/bg.png" alt="Deco" class="absolute right-2 bottom-12 w-[60%] h-auto object-contain pointer-events-none -z-10 opacity-30 dark:opacity-50 transition-opacity" />
      <div class="w-full max-w-full flex flex-col items-center">
        <!-- Badge - Responsive -->
        <span class="px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-blue-500/5 dark:bg-white/5 border border-blue-200 dark:border-white/10 text-[10px] md:text-sm font-medium text-blue-600 dark:text-blue-400 mb-6 md:mb-8" data-aos="fade-down">Mitra</span>
        
        <!-- Mitra Heading - Responsive -->
        <h2 class="text-center text-[20px] leading-[28px] md:text-[28px] md:leading-[36px] lg:text-4xl font-semibold mb-8 md:mb-10 text-slate-900 dark:text-white transition-colors max-w-6xl px-4" data-aos="fade-up">
          Sebagai mitra Direktorat Jendral Pendidikan Vokasi Kementerian Pendidikan Dasar dan Menengah Republik Indonesia
        </h2>
        
        <!-- Partner Logos - Responsive -->
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-24 opacity-80 transition-all" data-aos="zoom-in" data-aos-delay="200">
          <img src="/images/image 50.png" class="h-16 md:h-20 lg:h-28 object-contain dark:brightness-100 brightness-90" />
          <img src="/images/image 51.png" class="h-16 md:h-20 lg:h-28 object-contain dark:brightness-100 brightness-90" />
          <img src="/images/image 52.png" class="h-14 md:h-16 lg:h-24 object-contain dark:brightness-100 brightness-90" />
        </div>
        
        <!-- Tools Marquee  -->
        <div class="relative overflow-hidden w-full py-6 md:py-8 border-y border-slate-200 dark:border-slate-700 bg-white/40 dark:bg-slate-900/30 backdrop-blur-md transition-colors shadow-sm" data-aos="fade-up">
          <div class="flex animate-marquee whitespace-nowrap">
            <div v-for="(tool, index) in [...tools, ...tools, ...tools]" :key="index" class="flex flex-col items-center mx-4 md:mx-6 min-w-[90px] md:min-w-[120px] group">
              <div class="relative p-2 md:p-3">
                <img :src="tool.icon" :alt="tool.name" class="h-14 w-14 md:h-20 md:w-20 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" />
              </div>
              <!-- Tool Name - Responsive -->
              <span class="mt-2 text-[9px] md:text-xs text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{{ tool.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest News Carousel - Responsive -->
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
    return portfolios.value.slice(0, 2);
  }
  // Jika Tablet/Desktop, tampilkan 6
  return portfolios.value.slice(0, 6);
});

const features = ref([
  { title: 'The Right Solution', desc: 'We understand that every business has unique needs. That\'s why our services are flexible.', image: '/images/4-35.png' },
  { title: 'Latest Technology', desc: 'We integrate cutting-edge technology to give optimal, effective, and efficient solutions.', image: '/images/r8.png' },
  { title: 'Always Ahead', desc: 'We don\'t just wait for opportunities—we create them. Our proactive approach keeps you ahead.', image: '/images/Rectangle 34.png' },
  { title: 'Efficient & Affordable', desc: 'We offer high-quality solutions at reasonable prices, maximizing your ROI.', image: '/images/Rectangle 48.png' },
  { title: 'Experienced Team', desc: 'Our professionals are deeply committed to helping your business succeed.', image: '/images/cyan_pink-View 3.png' }
])

// DATA STATISTICS
const statistics = ref([
  { description: 'The number of companies that trust and choose Hexagon Inc.', count: '+100', icon: TrophyIcon },
  { description: 'Number of integrated media', count: '+100', icon: BookOpenIcon },
  { description: 'Number of vocational schools established in Indonesia', count: '+50', icon: AcademicCapIcon }
])

// GLOW LOGIC
const cardRefs = ref([])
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
  { title: 'Digital Solutions for<br/>Your Business', description: 'Dari pengembangan perangkat lunak hingga strategi media sosial, kami hadirkan solusi integratif untuk mempercepat skala bisnis Anda di era digital.', image: new URL('/images/Group 14.png', import.meta.url).href },
  { title: 'Digital Marketing', description: 'Lead more quick & smart solution.', image: new URL('/images/Group 13.png', import.meta.url).href },
  { title: 'Media Consultant', description: 'Create a Distinct and Impactful Brand', image: new URL('/images/Group 15.png', import.meta.url).href },
  { title: 'Strategic Guide for<br/>Market Excellence', description: 'Solusi komprehensif untuk mengoptimalkan kehadiran digital Anda melalui perencanaan media yang presisi dan eksekusi kreatif yang tak tertandingi.', image: new URL('/images/Group 16.png', import.meta.url).href }
])

const tools = ref([
  { icon: '/images/client1.png'},
  { icon: '/images/client2.png' },
  { icon: '/images/client3.png'},
  { icon: '/images/client4.png' },
  { icon: '/images/client5.png' },
  { icon: '/images/client6.png' },
  { icon: '/images/client7.png' },
  { icon: '/images/client8.png' },
  { icon: '/images/client9.png' },
  { icon: '/images/client10.png' },
  { icon: '/images/client11.png' }
])

const reviews = ref([
  { name: 'Dr. Agus Santoso', role: 'RSU Harapan Bunda', avatar: 'https://placehold.co/150?text=Dr.+Agus', comment: 'Hexagon Karyatama Indonesia membantu transformasi digital rumah sakit kami dengan sangat profesional. Mulai dari audit sistem hingga implementasi telemedicine, semua berjalan lancar dan tepat waktu.' },
  { name: 'Ibu Rina Maharani', role: 'PT. Prima Manufacturing', avatar: 'https://placehold.co/150?text=Ibu+Rina', comment: 'Tim Hexagon tidak hanya tanggap, tetapi juga proaktif dalam memberikan solusi IT yang sesuai kebutuhan industri manufaktur kami. Hasilnya, efisiensi produksi meningkat hingga 25 %.' },
  { name: 'Bapak Arif Nugroho', role: 'PT. Global Finance', avatar: 'https://placehold.co/150?text=Bapak+Arif', comment: 'Implementasi sistem keamanan data dan backup berbasis cloud dari Hexagon Karyatama sangat membantu kami menjaga kontinuitas bisnis. Support-nya cepat dan dokumentasinya lengkap.' },
])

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

const newsContainer = ref(null)
const scrollNews = (direction) => {
  if (newsContainer.value) {
    const scrollAmount = 320; 
    newsContainer.value.scrollBy({ left: direction === 'next' ? scrollAmount : -scrollAmount, behavior: 'smooth' });
  }
}

const getImageUrl = (name) => {
  const fileName = name.split('/').pop(); 
  return new URL(`/images/${fileName}`, import.meta.url).href;
}
</script>

<style scoped>
@keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.animate-spin-slow { animation: spin-slow 8s linear infinite; }
@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-33.333%); } }
.animate-marquee { display: flex; width: max-content; animation: marquee 25s linear infinite; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.service-card {
  background: rgba(255, 255, 255, 0.01);
}

.dark .service-card {
  background: rgba(15, 20, 25, 0.4);
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}

/* Memastikan kartu tidak gepeng di mobile saat scroll */
@media (max-width: 767px) {
  .flex-nowrap > div {
    flex: 0 0 auto;
  }
}

.scrollbar-hide::-webkit-scrollbar {
  display: none; 
}

.scrollbar-hide {
  -ms-overflow-style: none;  
  scrollbar-width: none; 
}
</style>