<template>
  <section id="hubungikami" class="mt-16 mb-20">
  <SectionHeader title="Hubungi Kami" />

  <div class="mt-10 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 py-6 px-4 sm:px-6 rounded-3xl shadow-lg w-full max-w-md sm:max-w-3xl mx-auto">
    <h3 class="text-2xl font-semibold mb-6 !text-gray-900 dark:!text-white">
      Kami siap membantu Anda
    </h3>

    <div class="space-y-6 !text-gray-900 dark:!text-gray-300">
      <!-- WhatsApp -->
      <a href="https://wa.me/6282249913113" target="_blank"
        class="flex items-center justify-center space-x-3 hover:text-green-500 transition-all duration-300 hover:scale-105">
        <Icon icon="fa-brands:whatsapp" class="text-3xl text-green-500" />
        <span class="text-lg font-medium">+62822-4991-3113</span>
      </a>

      <!-- Tiktok -->
      <a href="https://www.tiktok.com/@balas1508" class="flex items-center justify-center space-x-3 hover:text-black-500 transition-all duration-300 hover:scale-105">
        <Icon icon="fa6-brands:tiktok" class="text-3xl text-white-500" />
        <span class="text-lg font-medium">Mardas Property</span>
      </a>

      <!-- Facebook -->
      <a href="https://www.facebook.com/KimsGunsFours/?_rdr" target="_blank"
        class="flex items-center justify-center space-x-3 hover:text-indigo-500 transition-all duration-300 hover:scale-105">
        <Icon icon="fa-brands:facebook" class="text-3xl text-indigo-500" />
        <span class="text-lg font-medium">Fery Mardas</span>
      </a>

      <!-- Instagram -->
      <a href="https://www.instagram.com/fery_mardas/" target="_blank"
        class="flex items-center justify-center space-x-3 hover:text-pink-400 transition-all duration-300 hover:scale-105">
        <Icon icon="fa-brands:instagram" class="text-3xl text-pink-300" />
        <span class="text-lg font-medium">@fery_mardas</span>
      </a>

      
    </div>
  </div>
</section>
</template>

<script setup>
import SectionHeader from '@/components/UI/SectionHeader.vue';
import { Icon } from '@iconify/vue';
</script>

<style scoped>
section {
  scroll-margin-top: 120px;
}
</style>
