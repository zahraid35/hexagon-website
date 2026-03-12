import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutUsView from '../views/AboutUsView.vue'
import ServiceView from '../views/ServiceView.vue'
import PortofolioView from '../views/PortofolioView.vue'
import NewsView from '@/views/NewsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  
  scrollBehavior(to, from, savedPosition) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (savedPosition) {
          resolve(savedPosition)
        } else {
          resolve({ 
            top: 0, 
            behavior: 'smooth' 
          })
        }
      }, 400) // Angka ini bisa lo sesuaikan
    })
  },

  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutUsView },
    { path: '/service', name: 'service', component: ServiceView },
    { path: '/portofolio', name: 'portofolio', component: PortofolioView },
    { path: '/news', name: 'news', component: NewsView },
    { 
      path: '/service-detail',
      name: 'service-detail',
      component: () => import('../views/ServiceDetailView.vue')
    },
    {
      path: '/portfolio',
      name: 'PortfolioList',
      component: () => import('../views/PortfolioList.vue')
    },
    {
      path: '/career',
      name: 'Career',
      component: () => import('../views/CareerView.vue')
    },
    {
      path: '/contact',
      name: 'Contact',
      component: () => import('../views/ContactView.vue')
    },
    {
      path: '/our-team',
      name: 'OurTeam',
      component: () => import('../views/OurTeam.vue')
    },
    {
      path: '/portfolio/:slug',
      name: 'PortfolioDetail',
      component: () => import('../views/PortofolioDetail.vue')
    },
    {
      path: '/allportfolio',
      name: 'AllPortfolio',
      component: () => import('../views/PortofolioView.vue')
    },
    {
      path: '/news/:slug',
      name: 'NewsDetail',
      component: () => import('../views/NewsDetail.vue')
    }
  ],
})

export default router