<!-- File: App.vue -->
<script setup>
import HeroSection from './components/layout/HeroSection.vue';
import Navbar from './components/layout/Navbar.vue';
import Counter from './components/layout/Counter.vue';
import TentangKami from './components/layout/TentangKami.vue';
import LayananKami from './components/layout/LayananKami.vue';
import Keunggulan from './components/layout/Keunggulan.vue';
import MengapaSentulCity from './components/layout/MengapaSentulCity.vue';
import Product from './components/layout/Product.vue';
import HubungiKami from './components/layout/HubungiKami.vue';
import Footer from './components/layout/Footer.vue';
import BackToTop from './components/layout/BackToTop.vue';
import LoadingSpinner from './components/layout/LoadingSpinner.vue';
</script>

<template>
  <!-- WRAPPER UTAMA -->
  <div class="overflow-x-hidden w-full bg-[#D4EBF8] dark:bg-[#080326] min-h-screen">
    <Suspense>
      <template #default>
        <div class="relative">
          <Navbar />
          <HeroSection />
          <Counter />
          <TentangKami />
          <LayananKami />
          <Keunggulan />
          <MengapaSentulCity />
          <Product />
          <HubungiKami />
          <Footer />
          <BackToTop />
        </div>
      </template>

      <template #fallback>
        <div class="flex justify-center items-center min-h-screen">
          <LoadingSpinner />
        </div>
      </template>
    </Suspense>
  </div>
</template>

<style>
* {
  scrollbar-width: thin;
  scrollbar-color: #111827 #f1f1f1;
}

/* 🔒 Mencegah halaman bisa di-scroll ke kanan */
html, body {
  overflow-x: hidden !important;
  width: 100%;
  margin: 0;
  padding: 0;
}
</style>
