<template>
  <section
    id="mengapasentulcity"
    class="relative mt-32 py-24 px-8 text-white bg-gradient-to-br from-[#1f1e1c] via-[#2a2a2a] to-[#3a3a3a]
           overflow-hidden rounded-3xl shadow-2xl"
  >
    <!-- Decorative background glow -->
    <div class="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,230,0,0.2),transparent_70%)]"></div>

    <div class="relative z-10 max-w-4xl mx-auto text-center">
      <SectionHeader title="Mengapa Sentul City?" />

      <div
        class="mt-12 text-lg md:text-xl leading-relaxed text-gray-300 space-y-6 font-light"
        data-aos="fade-up"
      >
        <p>
          Lokasi Strategis & Akses Mudah <span class="text-secondary font-semibold">Sentul City terletak hanya beberapa menit dari Jakarta, dengan akses langsung melalui Tol Jagorawi dan Stasiun LRT</span>, Lokasinya memudahkan mobilitas tanpa mengorbankan ketenangan hidup.
        </p>

        <p>
          Udara Sejuk & Alam Asri <span class="text-secondary font-semibold">Dikelilingi pegunungan dan pepohonan rindang,</span>, Sentul City menawarkan udara yang bersih dan segar - jauh dari polusi dan hiruk pikuk kota besar.
        </p>

         <p>
          Fasilitas Lengkap & Modern <span class="text-secondary font-semibold">Nikmati fasilitas lengkap mulai dari sekolah internasional, rumah sakit modern, mall (AEON Mall Sentul),</span>, hingga tempat wisata keluarga seperti EcoArt Park dan Taman Budaya Sentul.
        </p>

        <p>
          Lingkungan Aman & Nyaman <span class="text-secondary font-semibold">Setiap cluster dan apartemen dilengkapi sistem keamanan 24 jam,</span>, dengan desain lingkungan yang tertata rapi dan nyaman untuk keluarga.
        </p>
        
        <p>
          Investasi Menjanjikan <span class="text-secondary font-semibold">Nilai properti di Sentul City terus meningkat setiap tahun. Baik untuk tempat tinggal maupun investasi,</span>, Sentul City adalah pilihan yang cerdas dan menguntungkan.
        </p>
      </div>

      <!-- VIDEO SECTION -->
      <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8" data-aos="fade-up">
        <!-- Video 1 -->
        <div class="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            class="w-full h-full object-cover"
            controls
          >
            <source src="/gallery/sentul.mp4" type="video/mp4" />
            Browser kamu tidak mendukung video HTML5.
          </video>
        </div>

        <!-- Video 2 -->
        <div class="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            class="w-full h-full object-cover"
            controls
          >
            <source src="/gallery/sentul2.mp4" type="video/mp4" />
            Browser kamu tidak mendukung video HTML5.
          </video>
        </div>
        <div class="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            class="w-full h-full object-cover"
            controls
          >
            <source src="/gallery/spring valey.mp4" type="video/mp4" />
            Browser kamu tidak mendukung video HTML5.
          </video>
        </div>
        <div class="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            class="w-full h-full object-cover"
            controls
          >
            <source src="/gallery/spring residence.mp4" type="video/mp4" />
            Browser kamu tidak mendukung video HTML5.
          </video>
        </div>
         <div class="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            class="w-full h-full object-cover"
            controls
          >
            <source src="/gallery/spring garden.mp4" type="video/mp4" />
            Browser kamu tidak mendukung video HTML5.
          </video>
        </div>
      </div>
      <!-- END VIDEO SECTION -->
    </div>

    <!-- Floating decorative shapes -->
    <div
      class="absolute top-10 left-10 w-20 h-20 rounded-full bg-secondary opacity-20 blur-2xl animate-pulse"
    ></div>
    <div
      class="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-secondary opacity-20 blur-3xl animate-bounce"
    ></div>
  </section>
</template>

<script setup>
import SectionHeader from "@/components/UI/SectionHeader.vue";
</script>
