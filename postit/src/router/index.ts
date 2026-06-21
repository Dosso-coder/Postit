import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path :"/",
      name: "Racine",
      component :()=> import('../views/AfficherPost.vue')
    },
    {
      path:"/detail/:id",
      name:"detail",
      component:()=>import("../views/detailPost.vue")

    },
    {
      path:"/Add",
      name:"Add",
      component:()=>import ("../views/FormulairePost.vue")
    },
    {
      path:"/edit/:id",
      name:"edit",
      component:()=>import ("../views/FormulairePost.vue")
    }
  ],
})

export default router
