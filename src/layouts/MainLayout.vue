<template>
    <main class="flex flex-wrap flex-col min-h-screen ">
        <Header/>
        <section class="content grow py-4 px-10">
            <router-view/>
        </section>
        <Footer/>
    </main>
</template>
<script setup >
    import Header from '@/components/partials/Header.vue';
    import Footer from '@/components/partials/Footer.vue';
</script>