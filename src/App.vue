<template>
  <div class="min-h-screen bg-amber-50/20 text-stone-800 font-sans flex flex-col justify-between">
    <!-- Render Customer Navbar only for storefront pages -->
    <Navbar v-if="!$route.path.startsWith('/admin') && $route.path !== '/login'" />

    <main class="flex-1">
      <router-view />
    </main>

    <!-- Render Footer for storefront pages -->
    <Footer v-if="!$route.path.startsWith('/admin') && $route.path !== '/login'" />
  </div>
</template>

<script setup>
import Navbar from './components/common/Navbar.vue';
import Footer from './components/common/Footer.vue';
</script>
