<template>
  <section id="tentangkami" class="relative text-white mt-32 px-6 lg:px-20">
    <!-- Tetap pakai SectionHeader -->
    <SectionHeader title="Tentang Kami" />

   <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mt-70">
 <div
      class="flex flex-col items-center justify-center text-center mt-16 bg-white/10 dark:bg-dark/10 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/10 hover:shadow-xl transition duration-500"
      data-aos="fade-up"
    >
      <h2 class="text-lg sm:text-xl font-semibold text-black dark:text-white mb-30">
        At <span class="font-bold">SENTUL CITY</span>
      </h2>

      <p class="text-xl sm:text-2xl font-normal leading-relaxed text-gray-900 dark:text-gray-200">
        <span class="text-red-600 font-bold">Explore</span> the unexplored.<br />
        <span class="text-red-600 font-bold">Come</span> for an unforgettable experience.<br />
        <span class="text-red-600 font-bold">Revel</span> in the beauty of nature at Sentul.
      </p>
    </div>

  <!-- Gambar -->
  <div class="flex justify-center" data-aos="fade-left">
    <img
      src="@/assets/images/home.png"
      alt="Fery Mardas Sentul City"
      class="w-full max-w-full sm:max-w-[600px] lg:max-w-[800px] rounded-3xl shadow-2xl object-cover floating-image"
    />
  </div>
</div>
  </section>
</template>

<script setup>
import SectionHeader from '@/components/UI/SectionHeader.vue';
</script>

<style scoped>
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.floating-image {
  animation: float 5s ease-in-out infinite;
}
</style>
