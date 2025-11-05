import AuthLayout from "@/layouts/AuthLayout.vue"
import MainLayout from "@/layouts/MainLayout.vue"
import Login from "@/views/auth/Login.vue"
import Register from "@/views/auth/Register.vue"
import Forum from "@/views/forum/Forum.vue"
import Home from "@/views/home/Home.vue"
import Profile from "@/views/profile/Profile.vue"
import { createRouter, createWebHashHistory } from "vue-router"

const routes = [
    {
        path: '/',
        name: 'mainLayout',
        component: MainLayout,
        children: [
            {
                path: '/home',
                name: 'home',
                component: Home
            },
            {
                path: '/forum',
                name: 'forum',
                component: Forum
            },
            {
                path: '/profile',
                name: 'profile',
                component: Profile
            },
        ]
    },


    // AuthLayout 
    {
        path: '/auth',
        name: 'auth_layout',
        component: AuthLayout,
        children: [
            {
                path: '/register',
                name: 'register',
                component: Register
            },
            {
                path: '/login',
                name: 'login',
                component: Login
            }
        ]
    },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router