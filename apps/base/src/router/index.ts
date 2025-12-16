import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'root',
      component: ()=> import('../views/index.vue'),
    }
  ],
})

router.beforeEach((to, from, next) => {
  next()
})

export default router
