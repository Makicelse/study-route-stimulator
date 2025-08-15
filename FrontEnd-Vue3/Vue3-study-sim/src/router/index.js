import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import GamePage from "../views/SitePage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/play", component: GamePage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
