import App from '@/App.vue'
import AboutView from '@/Views/AboutView.vue'
import CheckOutView from '@/Views/CheckOut/CheckOutView.vue'
import HomeView from '@/Views/HomeView.vue'
import BreadView from '@/Views/Menu/BreadView.vue'
import DrinksView from '@/Views/Menu/DrinksView.vue'
import ParentMenuView from '@/Views/Menu/ParentMenuView.vue'
import PizzasView from '@/Views/Menu/PizzasView.vue'
import SaladView from '@/Views/Menu/SaladView.vue'
import MenuView from '@/Views/MenuView.vue'

import ParentHomeView from '@/Views/ParentHomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
// linkActiveClass: 'active',
// linkExactActiveClass: 'link-active',

  history: createWebHistory(import.meta.env.BASE_URL),
  routes: 
  [
 {
  path:'/', 
  component:ParentHomeView,
  children:[
    {path:'Home', name:'Home', component:HomeView}, 
    {path:'About', name:'About', component:AboutView},
    {path:'Menu',
      // menu items below 
      children:[
        {path:'', component:MenuView}, 
        {
          path: 'Pizza',
          component: PizzasView
        }, {
          path: 'Salad',
          component: SaladView
        }, {
          path: 'Bread',
          component: BreadView
        }, {
          path: 'Drinks',
          component: DrinksView
        },
      ]
    }, 
     { path:'Checkout', 
      children:[
      {path:':username', name:'checkout', component:CheckOutView}
    ]
  }
  ], 
  //check out link with user profile name
  
 }
  ],
})

export default router
