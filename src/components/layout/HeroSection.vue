<template>
  <main
    class="relative flex justify-center items-start w-full min-h-[220px] sm:min-h-[350px] md:min-h-[900px] pt-16 overflow-hidden"
  >
    <swiper
      :spaceBetween="10"
      :centeredSlides="true"
      :autoplay="{ delay: 3500, disableOnInteraction: false }"
      :pagination="{ clickable: true }"
      :navigation="true"
      :modules="modules"
      :breakpoints="{
        320: { slidesPerView: 1, spaceBetween: 10 },
        640: { slidesPerView: 1, spaceBetween: 15 },
        1024: { slidesPerView: 1, spaceBetween: 20 },
        1280: { slidesPerView: 1, spaceBetween: 25 },
      }"
      class="mySwiper w-full max-w-[1600px] mx-auto rounded-2xl overflow-hidden"
    >
      <!-- Slide 1 -->
      <swiper-slide class="flex justify-center items-center">
        <img
          src="@/assets/images/fery.jpg"
          alt="Hero 1"
          class="w-full aspect-[16/9] object-cover rounded-2xl shadow-xl transition-transform duration-500 hover:scale-105 overflow-hidden"
        />
      </swiper-slide>

      <!-- Slide 2 -->
      <swiper-slide class="flex justify-center items-center">
        <img
          src="@/assets/images/fery2.jpg"
          alt="Hero 2"
          class="w-full aspect-[16/9] object-cover rounded-2xl shadow-xl transition-transform duration-500 hover:scale-105 overflow-hidden"
        />
      </swiper-slide>

      <!-- Slide 3 -->
      <swiper-slide class="flex justify-center items-center">
        <img
          src="@/assets/images/fery3.jpg"
          alt="Hero 3"
          class="w-full aspect-[16/9] object-cover rounded-2xl shadow-xl transition-transform duration-500 hover:scale-105 overflow-hidden"
        />
      </swiper-slide>

      <!-- Slide 4 -->
      <swiper-slide class="flex justify-center items-center">
        <img
          src="@/assets/images/fery4.jpg"
          alt="Hero 4"
          class="w-full aspect-[16/9] object-cover rounded-2xl shadow-xl transition-transform duration-500 hover:scale-105 overflow-hidden"
        />
      </swiper-slide>
    </swiper>
  </main>
</template>


<section class="flex justify-center items-center dark:text-white min-h-screen mt-30 lg:mt-0 relative overflow-hidden"></section>

<script setup>
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const progressCircle = ref(null);
const progressContent = ref(null);

// const onAutoplayTimeLeft = (swiper, time, progress) => {
//   if (progressCircle.value) progressCircle.value.style.setProperty('--progress', 1 - progress);
//   if (progressContent.value) progressContent.value.textContent = `${Math.ceil(time / 1000)}s`;
// };

const modules = [Autoplay, Pagination, Navigation];
</script>

<style scoped>
.mySwiper {
  width: 100%;
  height: 100%;
}

.autoplay-progress circle {
  stroke-dasharray: 125.6; /* 2πr = 2 * 3.14 * 20 */
  stroke-dashoffset: calc(125.6 * var(--progress, 1));
  transition: stroke-dashoffset 0.25s linear;
}
</style>
