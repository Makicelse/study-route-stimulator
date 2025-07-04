import { createRouter, createWebHistory } from 'vue-router';
import GamePage from '../views/SitePage.vue';

const routes = [
  { path: '/', component: GamePage }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
