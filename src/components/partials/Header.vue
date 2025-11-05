<template>
    <header class="flex justify-between items-center  sticky top-0 py-4  px-10">
        <p class="font-bold text-2xl" >LOGO</p>
        <nav class="gap-15 flex justify-center items-center" >
            <router-link to="/home">Home</router-link>
            <router-link to="/forum">Forum</router-link>
            <router-link to="/profile">Profile</router-link>
        </nav>
        <div class="flex gap-10 justify-center items-center" >
            <router-link to="/register">Register</router-link>
            <router-link to="/login">Login</router-link>
        </div>
    </header>
</template>