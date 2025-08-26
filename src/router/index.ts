import { createRouter, createWebHistory } from 'vue-router'
import Card from '@/views/card/index.vue'

const router = createRouter({
  history: createWebHistory('/tiled-interface/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Card,
    },
  ],
})

export default router
