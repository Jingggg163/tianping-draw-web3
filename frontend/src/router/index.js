import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Setup from '../views/Setup.vue'
import Process from '../views/Process.vue'
import Result from '../views/Result.vue'
import History from '../views/History.vue'
import Profile from '../views/Profile.vue'
import Test from '../views/Test.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/setup/:functionType',
    name: 'Setup',
    component: Setup,
    props: true
  },
  {
    path: '/process/:functionType',
    name: 'Process',
    component: Process,
    props: true
  },
  {
    path: '/result/:id',
    name: 'Result',
    component: Result,
    props: true
  },
  {
    path: '/history',
    name: 'History',
    component: History
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  },
  {
    path: '/test',
    name: 'Test',
    component: Test
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router