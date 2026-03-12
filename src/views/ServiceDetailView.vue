<template>
  <div class="min-h-screen transition-colors duration-500 text-slate-900 dark:text-white font-sans selection:bg-blue-500 relative overflow-x-hidden">
    
    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div class="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/5 dark:bg-blue-900/20 blur-[120px] rounded-full"></div>
      <div class="absolute bottom-40 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-indigo-600/5 dark:bg-indigo-900/10 blur-[100px] rounded-full"></div>
    </div>

    <section class="relative z-10 flex flex-col items-center pt-[20px] pb-20 md:pt-[105px] md:pb-24 px-6">      
      <div class="flex flex-wrap justify-center gap-3 mb-6 md:mb-8" data-aos="fade-down">
        <span class="px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 backdrop-blur-md text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400">
          Our Service
        </span>
      </div>

      <h1 class="text-center text-2xl md:text-5xl lg:text-6xl xl:text-6 xl font-semibold tracking-tight mb-5 md:mb-6 leading-tight" data-aos="fade-up">
        Empowering your business <br />
        with <span class="text-blue-600 dark:text-blue-500">smart solutions.</span>
      </h1>

      <p class="text-slate-500 dark:text-gray-400 text-sm md:text-base lg:text-lg text-center max-w-2xl mb-12 md:mb-16" data-aos="fade-up" data-aos-delay="200">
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

    <!-- our service - robust -->
    <header class="relative z-10 px-6 md:px-12 lg:px-20 overflow-hidden mb-10">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col lg:grid lg:grid-cols-2 lg:items-end justify-between gap-8 md:gap-16 border-b border-slate-100 dark:border-white/5 pb-12">
            
          <div class="max-w-2xl" data-aos="fade-right">
            <h2 class="text-2xl md:text-4xl lg:text-4xl font-semibold text-slate-900 dark:text-white leading-[1.1]">
              Robust Infrastructure, Future- <br />
              <span class="text-blue-600">Ready Results</span>
            </h2>
          </div>
          <div class="max-w-xl lg:pb-2" data-aos="fade-left">
            <p class="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                Kami tidak hanya membangun sistem; kami memberikan aset digital yang mampu meningkatkan performa bisnis Anda secara keseluruhan.            
            </p>
          </div>
        </div>
      </div>
    </header>

    <section class="relative z-10 py-10 px-6 md:px-12 lg:px-20">
      <div class="max-w-7xl mx-auto">
        <div class="bg-slate-50 dark:bg-[#0F172A] rounded-[40px] p-6 md:p-16 border border-slate-200 dark:border-white/5 relative overflow-hidden shadow-sm dark:shadow-2xl">
          
          <div class="absolute inset-0 opacity-[0.05] dark:opacity-[0.03] pointer-events-none" 
               style="background-image: radial-gradient(circle, currentColor 1px, transparent 1px); background-size: 40px 40px;"></div>

          <div class="relative z-10">
            <div class="flex flex-nowrap overflow-x-auto gap-6 pb-12 
                        landscape:flex-row landscape:overflow-visible landscape:justify-between
                        lg:flex-row lg:overflow-visible lg:justify-between
                        portrait:flex-nowrap portrait:overflow-x-auto
                        scrollbar-hide snap-x snap-mandatory">
              
              <div class="flex-column-container">
                <div v-for="item in col1" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
              </div>

              <div class="flex-column-container landscape:mt-24 lg:mt-24 portrait:mt-0">
                <div v-for="item in col2" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
              </div>

              <div class="flex-column-container landscape:mt-48 lg:mt-48 portrait:mt-0">
                <div v-for="item in col3" :key="item.title" class="service-card group">
                  <div class="dot-icon"></div>
                  <h3 class="card-title">{{ item.title }}</h3>
                  <p class="card-desc">{{ item.desc }}</p>
                </div>
                
                <div class="mt-4 flex justify-center lg:justify-start">
                  <router-link to="/" class="group flex items-center gap-3 text-slate-500 hover:text-blue-600 transition-all font-medium">
                    Back to Home
                    <svg class="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </router-link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Service - Trusted -->
    <div class="space-y-32 pb-20">
    <section class="relative z-10 px-6" data-aos="fade-up">
      <div class="max-w-7xl mx-auto text-center">
        <div class="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 dark:bg-white/5 border border-blue-200 dark:border-white/10 mb-8">
          <span class="text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400">Our Service</span>
        </div>
        
        <h2 class="text-2xl md:text-4xl font-semibold mb-6 tracking-tight">
          Trusted by Industry <span class="text-blue-600">Leaders and <br/>Digital Pioneers</span>
        </h2>
        
        <p class="text-slate-500 dark:text-slate-400 max-w-3xl mx-auto text-sm md:text-base mb-16 leading-relaxed">
            Dari institusi pendidikan hingga sektor pemerintahan dan korporasi, kami telah <br/>membantu berbagai organisasi menavigasi tantangan digital mereka melalui <br/>solusi IT yang tepat guna.        
        </p>

        <div class="flex overflow-x-auto lg:grid lg:grid-cols-7 gap-8 items-center opacity-60 dark:opacity-40 hover:opacity-100 transition-opacity duration-700 pb-4 lg:pb-0 scrollbar-hide">
          <div v-for="n in 7" :key="n" class="flex justify-center group flex-shrink-0">
            <div class="h-8 md:h-12 w-24 md:w-32 bg-slate-400 dark:bg-slate-600 rounded animate-pulse group-hover:bg-blue-500 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Service - Journey -->
    <section class="relative z-10 py-24 px-6 md:px-12 lg:px-20">
        <div class="max-w-7xl mx-auto">
            <div class="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-20">
            <div class="max-w-2xl">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium mb-6">
                    Our Service
                </span>
                <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white leading-tight">
                    A Transparent Journey from <br />
                    <span class="text-blue-600">Concept to Deployment</span>
                </h2>
            </div>
            <div class="max-w-md">
                <p class="text-slate-600 dark:text-slate-400 text-lg">
                    Kami tidak hanya membangun sistem; kami memberikan aset digital yang mampu meningkatkan performa bisnis Anda secara keseluruhan.
                </p>
            </div>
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
        </div>
    </section>

    <!-- REVIEW -->
    <section class="relative z-10 py-24 md:py-32 flex flex-col items-center w-full px-6 font-sans overflow-hidden">
      <img src="/images/Assets 3 1.png" alt="Deco" class="absolute right-2 bottom-12 w-full h-auto object-contain pointer-events-none -z-10 transition-opacity" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[400px] md:h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div class="w-full max-w-6xl relative z-10">
        <div class="flex flex-col items-center mb-12 md:mb-16" data-aos="fade-down">
          <span class="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400 mb-5 md:mb-6 backdrop-blur-sm">
            Review
          </span>
          <h2 class="text-center text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-slate-900 dark:text-white leading-tight transition-colors">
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

    <!-- Portfolio -->
    <section class="relative z-10 py-24 md:py-32 flex flex-col items-center w-full px-6 font-sans overflow-hidden">
        <div class="w-full max-w-6xl relative z-10">
        
        <div class="flex flex-col items-center mb-12 md:mb-16" data-aos="fade-down">
            <span class="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs md:text-sm font-medium text-blue-600 dark:text-blue-400 mb-5 md:mb-6 backdrop-blur-sm">
            Portfolio
            </span>
            <h2 class="text-center text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-slate-900 dark:text-white leading-tight transition-colors">
            Verify our track record, scale with <br class="hidden md:block">peace of mind.
            </h2>
        </div>

        <div class="flex overflow-x-auto md:flex-col gap-8 md:gap-24 scrollbar-hide snap-x snap-mandatory">
            
            <div 
            v-for="(porto, index) in portfolios.slice(0, 3)" 
            :key="index"
            :class="[
                'min-w-[85vw] md:min-w-full flex flex-col md:flex-row items-center gap-8 lg:gap-16 snap-start',
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
            ]"
            data-aos="fade-up"
            >
            <div class="w-full md:w-1/2 group">
                <div class="relative aspect-video md:aspect-[4/3] overflow-hidden rounded-[14px] bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-2xl">
                <img 
                    :src="porto.image" 
                    :alt="porto.title" 
                    class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div class="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span class="bg-white text-blue-600 px-6 py-2 rounded-full font-bold shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">View Case Study</span>
                </div>
                </div>
            </div>

            <div class="w-full md:w-1/2 space-y-4 md:space-y-6 px-2 md:px-0">
                <div class="flex items-center gap-3">
                <div class="w-10 h-[2px] bg-blue-600"></div>
                <span class="text-blue-600 dark:text-blue-400 font-bold text-xs md:text-sm uppercase tracking-widest">{{ porto.category }}</span>
                </div>
                
                <h3 class="text-2xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                A Transparent Journey from <br class="hidden lg:block">
                <span class="text-blue-600">{{ porto.highlight }}</span>
                </h3>
                
                <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl">
                {{ porto.description }}
                </p>

                <div class="pt-2">
                <router-link to="/portofolio" class="inline-flex items-center gap-2 text-slate-900 dark:text-white font-bold group border-b-2 border-transparent hover:border-blue-600 transition-all pb-1">
                    Check Portfolio
                    <svg class="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </router-link>
                </div>
            </div>

            </div>
        </div>

        </div>
    </section>


    <!-- Review & Our Service -->
    <div class="bg-transparent transition-colors duration-500 overflow-hidden">
    
        <section class="max-w-7xl mx-auto py-24 px-6 md:px-12 lg:px-24" data-aos="fade-up">
        <div class="mb-12">
            <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block">
            Review
            </span>
            <h2 class="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Technologies <span class="text-blue-600">we leverage</span>
            </h2>
        </div>

        <div class="flex overflow-x-auto md:grid md:grid-cols-4 lg:grid-cols-7 gap-10 items-center justify-items-center scrollbar-hide">
            <img 
            v-for="(logo, i) in techLogos" 
            :key="i" 
            :src="logo.src" 
            :alt="logo.alt" 
            class="h-8 md:h-10 w-auto object-contain flex-shrink-0 transition-all duration-500 opacity-60 dark:opacity-100" 
            style="filter: var(--logo-filter);"
            />
        </div>
        </section>

        <section class="max-w-7xl mx-auto py-24 px-6 md:px-12 lg:px-24 border-t border-slate-100 dark:border-slate-800/50">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div class="flex flex-col items-start" data-aos="fade-right">
            <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block">
                Our Service
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                Common Questions About <br />
                <span class="text-blue-600">Enterprise Solutions</span>
            </h2>
            <p class="text-slate-500 dark:text-slate-400 mt-8 text-sm md:text-base leading-relaxed max-w-lg">
                Kami memahami bahwa investasi di bidang teknologi adalah keputusan besar bagi bisnis Anda. Berikut adalah jawaban atas pertanyaan yang paling sering diajukan.
            </p>
            </div>

            <div class="flex overflow-x-auto lg:overflow-visible md:flex-col gap-6 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
            <div 
                v-for="(faq, index) in faqs" 
                :key="index"
                class="min-w-[85vw] md:min-w-full"
            >
                <div 
                class="group bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-[24px] transition-all duration-500 cursor-pointer hover:border-blue-500/50"
                @click="faq.isOpen = !faq.isOpen"
                >
                <div class="flex justify-between items-center gap-4 text-slate-900 dark:text-white">
                    <h3 class="text-sm md:text-lg font-bold leading-snug">{{ faq.question }}</h3>
                    <div :class="['flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-500', 
                                faq.isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-blue-500/10 text-blue-600']">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                </div>
                <transition name="expand">
                    <div v-if="faq.isOpen" class="mt-5 pt-5 border-t border-slate-200 dark:border-slate-700/50">
                    <p class="text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed">{{ faq.answer }}</p>
                    </div>
                </transition>
                </div>
            </div>
            </div> 
        </div>
        </section>

        <section class="max-w-7xl mx-auto py-24 px-6 md:px-12 lg:px-24 border-t border-slate-100 dark:border-slate-800/50">
          <div class="mb-20" data-aos="fade-up">
            <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block uppercase tracking-wider">
              Our Projects
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
              See more <span class="text-blue-600">Portfolio</span>
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <router-link 
              v-for="(item, index) in limitedPortfolios" 
              :key="item.slug || index"
              :to="`/portfolio/${item.slug}`"
              class="group block"
              :class="[ index === 1 ? 'lg:mt-16' : '', index === 2 ? 'lg:mt-32' : '' ]"
            >
              <div class="bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 rounded-[24px] p-5 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-2">
                <div class="relative aspect-[4/3] overflow-hidden rounded-[18px] mb-6">
                  <img :src="item.image || item.mainImage" :alt="item.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div class="flex justify-between items-center px-2">
                  <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
                  <div class="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-slate-500 dark:text-slate-400">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </router-link>
          </div>

          <div class="mt-32 flex justify-center">
            <router-link 
              to="/allportfolio" 
              class="flex items-center gap-4 font-bold text-slate-900 dark:text-white group hover:text-blue-600 transition-all"
            >
              Check All Portfolio
              <span class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg shadow-black/5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </router-link>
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

        <!-- Contact -->
        <section class="bg-transparent py-24 px-6 md:px-12 lg:px-24 transition-colors duration-500 border-t border-slate-100 dark:border-slate-800/50">
            <div class="max-w-7xl mx-auto">
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                
                <div class="flex flex-col items-start" data-aos="fade-right">
                <span class="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] md:text-xs font-medium text-blue-600 dark:text-blue-400 mb-6 inline-block">
                    Our Service
                </span>
                <h2 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-[1.15]">
                    Let’s Build Something <br />
                    <span class="text-blue-600">Meaningful Together</span>
                </h2>
                <p class="text-slate-500 dark:text-slate-400 mt-8 text-sm md:text-base leading-relaxed max-w-lg">
                    Punya ide besar atau proyek yang ingin segera diwujudkan? Isi formulir di bawah ini. Kami akan mempelajari kebutuhan Anda dan kembali dengan solusi digital yang tepat dalam waktu kurang dari 24 jam.
                </p>
                </div>

                <div class="w-full" data-aos="fade-left">
                <form @submit.prevent="handleSubmit" class="space-y-5">
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div class="space-y-2">
                        <input 
                        type="text" 
                        placeholder="First Name"
                        class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                        />
                    </div>
                    <div class="space-y-2">
                        <input 
                        type="text" 
                        placeholder="Last Name"
                        class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                        />
                    </div>
                    </div>

                    <div class="space-y-2">
                    <input 
                        type="email" 
                        placeholder="Email Address"
                        class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                    />
                    </div>

                    <div class="space-y-2">
                    <textarea 
                        rows="5" 
                        placeholder="Tell us about your project..."
                        class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-[#161D2C] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all resize-none"
                    ></textarea>
                    </div>

                    <button 
                    type="submit" 
                    class="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.98]"
                    >
                    Submit
                    </button>  
                </form>
              </div>
            </div>
            </div>
        </section>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AcademicCapIcon, BookOpenIcon, TrophyIcon } from '@heroicons/vue/24/outline'
// Import data eksternal
import { portfolios } from '@/data/portfolioData'

const route = useRoute()
const hoveredIndex = ref(null)
const cardRefs = ref([])
const newsContainer = ref(null)

// 1. Logic Ambil Data Project Utama berdasarkan Slug di URL
const project = computed(() => {
  return portfolios.find(p => p.slug === route.params.slug)
})

// 2. Logic "See More Portfolio" (3 project setelah project saat ini)
const limitedPortfolios = computed(() => {
  const currentIndex = portfolios.findIndex(p => p.slug === route.params.slug);
  if (currentIndex === -1) return portfolios.slice(0, 3);
  
  const result = [];
  for (let i = 1; i <= 3; i++) {
    const nextIndex = (currentIndex + i) % portfolios.length;
    result.push(portfolios[nextIndex]);
  }
  return result;
});

// 3. Reset scroll ke atas saat slug berubah (navigasi antar detail)
watch(() => route.params.slug, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

// --- DATA NEWS ---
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

const scrollNews = (direction) => {
  if (newsContainer.value) {
    const scrollAmount = 320; 
    newsContainer.value.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  }
}

// --- TECH LOGOS ---
const techLogos = [
  { alt: 'Chanel', src: '/icons/chanel.png' },
  { alt: 'LV', src: '/icons/lv.png' },
  { alt: 'Adidas', src: '/icons/adidas.png' },
  { alt: 'Converse', src: '/icons/converse.png' },
  { alt: 'North Face', src: '/icons/northface.png' },
  { alt: 'Asics', src: '/icons/asics.png' },
  { alt: 'Mizuno', src: '/icons/mizuno.png' }
]

// --- FAQ ---
const faqs = ref([
  {
    question: "Mengapa bisnis saya membutuhkan Custom Software dibandingkan solusi siap pakai (SaaS)?",
    answer: "Solusi kustom dirancang 100% mengikuti alur bisnis unik Anda. Ini memberikan fleksibilitas total tanpa batasan fitur pihak ketiga.",
    isOpen: false
  },
  {
    question: "Bagaimana Hexagon menjamin keamanan data perusahaan kami?",
    answer: "Kami menerapkan standar enkripsi end-to-end dan kedaulatan data penuh. Kode sumber dan database menjadi aset milik Anda sepenuhnya.",
    isOpen: false
  },
  {
    question: "Apakah sistem yang dibangun bisa beradaptasi jika bisnis berkembang pesat?",
    answer: "Ya, arsitektur kami menggunakan prinsip High-Scalability/Microservices yang memungkinkan penambahan fitur tanpa mengganggu sistem berjalan.",
    isOpen: false
  },
  {
    question: "Berapa lama waktu yang dibutuhkan hingga sistem siap digunakan?",
    answer: "Waktu pengembangan bergantung pada kompleksitas, rata-rata 3-6 bulan dengan metodologi Agile agar kemajuan terlihat setiap 2 minggu.",
    isOpen: false
  }
])

// --- STATISTICS & GLOW ---
const statistics = ref([
  { description: 'The number of companies that trust and choose Hexagon Inc.', count: '+100', icon: TrophyIcon },
  { description: 'Number of integrated media', count: '+100', icon: BookOpenIcon },
  { description: 'Number of vocational schools established in Indonesia', count: '+50', icon: AcademicCapIcon }
])

const glowStyles = reactive(statistics.value.map(() => ({ left: '0px', top: '0px' })))

const handleMouseMove = (event, index) => {
  const card = cardRefs.value[index]
  if (!card) return
  const rect = card.getBoundingClientRect()
  glowStyles[index] = {
    left: `${event.clientX - rect.left - 160}px`,
    top: `${event.clientY - rect.top - 160}px`,
    transition: 'none'
  }
}

// --- FEATURES ---
const features = ref([
  { title: 'The Right Solution', desc: 'We understand that every business has unique needs. That\'s why our services are flexible.', image: '/images/4-35.png' },
  { title: 'Latest Technology', desc: 'We integrate cutting-edge technology to give optimal, effective, and efficient solutions.', image: '/images/r8.png' },
  { title: 'Always Ahead', desc: 'We don\'t just wait for opportunities—we create them. Our proactive approach keeps you ahead.', image: '/images/Rectangle 34.png' },
  { title: 'Efficient & Affordable', desc: 'We offer high-quality solutions at reasonable prices, maximizing your ROI.', image: '/images/Rectangle 48.png' },
  { title: 'Experienced Team', desc: 'Our professionals are deeply committed to helping your business succeed.', image: '/images/cyan_pink-View 3.png' }
])

// --- REVIEWS ---
const reviews = ref([
  { name: 'Dr. Agus Santoso', role: 'RSU Harapan Bunda', avatar: 'https://placehold.co/150?text=Dr.+Agus', comment: 'Hexagon Karyatama Indonesia membantu transformasi digital rumah sakit kami dengan sangat profesional.' },
  { name: 'Ibu Rina Maharani', role: 'PT. Prima Manufacturing', avatar: 'https://placehold.co/150?text=Ibu+Rina', comment: 'Tim Hexagon tidak hanya tanggap, tetapi juga proaktif dalam memberikan solusi IT.' },
  { name: 'Bapak Arif Nugroho', role: 'PT. Global Finance', avatar: 'https://placehold.co/150?text=Bapak+Arif', comment: 'Implementasi sistem keamanan data dan backup berbasis cloud sangat membantu.' },
])

// --- FITUR COLUMNS ---
const col1 = [
  { title: 'High-Scalability Systems', desc: 'Arsitektur perangkat lunak yang dirancang untuk tumbuh bersama bisnis Anda.' },
  { title: 'Optimized Business Workflow', desc: 'Otomatisasi proses manual yang memangkas waktu operasional.' }
];
const col2 = [
  { title: 'Full Data Sovereignty', desc: 'Kepemilikan penuh atas kode sumber dan basis data perusahaan.' },
  { title: 'Long-term Maintenance', desc: 'Jaminan performa sistem tetap prima melalui pemeliharaan berkala.' }
];
const col3 = [
  { title: 'Seamless Integration', desc: 'Sistem yang dapat terhubung sempurna dengan aplikasi pihak ketiga.' }
];

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<style scoped>
/* Helper untuk Kolom agar konsisten di Portrait Scroll */
.flex-column-container {
  @apply flex flex-col gap-6 md:gap-8 w-[280px] md:w-[340px] flex-shrink-0 snap-start
         landscape:w-[31%] landscape:flex-shrink lg:w-[31%] lg:flex-shrink;
}

/* Card Styling */
.service-card {
  @apply p-8 bg-white dark:bg-[#1E293B]/50 border border-slate-200 dark:border-white/5 rounded-[28px] 
         hover:border-blue-500/40 hover:shadow-xl transition-all duration-500;
}

.dot-icon {
  @apply w-3 h-3 bg-blue-600 rounded-full mb-8 shadow-[0_0_15px_rgba(37,99,235,0.4)];
}

.card-title {
  @apply text-slate-900 dark:text-white font-bold text-xl mb-4 group-hover:text-blue-600 transition-colors;
}

.card-desc {
  @apply text-slate-600 dark:text-slate-400 text-sm leading-relaxed;
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

/* Menjamin kelancaran scroll di Mobile & Tablet Portrait */
.flex-nowrap {
  -webkit-overflow-scrolling: touch;
}

/* Logika filter kustom untuk memastikan warna putih bersih di Dark Mode */
img {
  --logo-filter: grayscale(100%) brightness(0); /* Light Mode */
}

:deep(.dark) img,
.dark img {
  /* brightness(0) bikin gambar hitam, invert(1) bikin gambar putih total */
  --logo-filter: brightness(0) invert(1) !important; 
}
</style>