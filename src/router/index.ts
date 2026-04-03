import { createRouter, createWebHistory } from 'vue-router';
import PianoWidget from '../components/PianoWidget/PianoWidget.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: PianoWidget
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;
