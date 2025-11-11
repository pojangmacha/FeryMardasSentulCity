<template>
  <section
    id="product"
    class="relative w-11/12 px-4 sm:px-8 lg:px-16 mx-auto mt-24 mb-24 text-white overflow-hidden"
  >
    <SectionHeader title="Product Gallery" />

    <div
      v-for="(category, index) in categories"
      :key="index"
      class="mt-16"
      ref="galleryRefs"
    >
      <!-- Nama Kategori -->
      <h2
        class="text-2xl font-bold text-secondary mb-6 border-b border-secondary/30 pb-2 inline-block"
      >
        {{ category.name }}
      </h2>

      <!-- Grid Foto & Video -->
      <div
        class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        :data-gallery-id="index"
      >
        <template v-for="(image, i) in category.images" :key="`item-${i}`">
          <!-- Jika gambar -->
          <a
            v-if="!isVideo(image.src)"
            :key="`img-${i}`"
            :href="image.src"
            :data-pswp-width="image.width"
            :data-pswp-height="image.height"
            :data-caption="image.caption"
            class="group relative block overflow-hidden rounded-2xl shadow-lg hover:scale-[1.03] transition duration-300 bg-gray-900/20"
          >
            <img
              :src="image.src"
              :alt="image.caption"
              class="object-cover w-full h-[250px] sm:h-[300px] md:h-[350px] brightness-95 group-hover:brightness-100 transition-all duration-300"
            />
            <div
              v-if="image.caption"
              class="absolute bottom-0 left-0 right-0 bg-black/50 p-3 text-center backdrop-blur-sm"
            >
              <p class="text-sm text-gray-200">{{ image.caption }}</p>
            </div>
          </a>

          <!-- Jika video -->
          <div
            v-else
            :key="`vid-${i}`"
            class="group relative block overflow-hidden rounded-2xl shadow-lg hover:scale-[1.03] transition duration-300 bg-gray-900/20"
          >
            <video
              :src="image.src"
              controls
              class="object-cover w-full h-[250px] sm:h-[300px] md:h-[350px] brightness-95 group-hover:brightness-100 transition-all duration-300"
            ></video>
            <div
              v-if="image.caption"
              class="absolute bottom-0 left-0 right-0 bg-black/50 p-3 text-center backdrop-blur-sm"
            >
              <p class="text-sm text-gray-200">{{ image.caption }}</p>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Root untuk PhotoSwipe -->
    <div class="pswp hidden" tabindex="-1" role="dialog" aria-hidden="true"></div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import SectionHeader from "@/components/UI/SectionHeader.vue";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

// Fungsi helper untuk deteksi video
const isVideo = (src) => {
  return src.endsWith(".mp4") || src.endsWith(".webm") || src.endsWith(".ogg");
};

// Data kategori + foto
const categories = ref([
  {
    name: "Cluster Centronia",
    images: [
      {
        src: "/gallery/centronia_page-0001.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/centronia_page-0002.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/centronia_page-0003.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/centronia_page-0004.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/centronia_page-0005.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },

    ],
  },

  {
    name: "Spring Valley Extension",
    images: [
      {
        src: "/gallery/spring valley_page-0001.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0002.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0003.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0004.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0005.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0006.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0007.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0008.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring valley_page-0009.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
    ],
  },

  {
    name: "Spring Residence",
    images: [
      {
        src: "/gallery/spring residence_page-0001.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring residence_page-0002.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0003.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0004.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0005.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0006.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0007.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
       {
        src: "/gallery/spring residence_page-0008.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
    ],
  },

  {
    name: "Spring Garden",
    images: [
      {
        src: "/gallery/spring gardern_page-0001.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0002.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0003.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0004.jpg",
        width: 800,
        height: 1600,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0005.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0006.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0007.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0008.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0009.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0010.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0011.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0012.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/spring gardern_page-0013.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
    ],
  },

  {
    name: "Apartemen Saffron",
    images: [
      {
        src: "/gallery/saffron_page-0001.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0002.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0003.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0004.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0005.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0006.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0007.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0008.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0009.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
      {
        src: "/gallery/saffron_page-0010.jpg",
        width: 800,
        height: 1200,
        caption: "",
      },
    ],
  },
]);

// Refs untuk setiap kategori gallery
const galleryRefs = ref([]);

// Inisialisasi PhotoSwipe
onMounted(() => {
  galleryRefs.value = document.querySelectorAll("[data-gallery-id]");

  galleryRefs.value.forEach((galleryEl) => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: galleryEl,
      children: "a",
      pswpModule: () => import("photoswipe"),
      bgOpacity: 0.85,
      showHideAnimationType: "fade",
    });
    lightbox.init();
  });
});
</script>
