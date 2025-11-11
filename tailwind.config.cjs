module.exports = {
  purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: 'class',
  mode: 'jit',
  theme: {
    extend: {
      colors: {
        primary: '#8B0000',   // Merah tua elegan (deep red)
        secondary: '#FF0000', // Merah terang untuk highlight / tombol utama
        accent: '#B22222',    // Firebrick red - untuk elemen aksen
        neutral: '#FFF0F0',   // Merah muda sangat lembut - background halus
        dark: '#1A0000',      // Merah kehitaman - untuk dark mode
        light: '#FFFFFF',     // Putih - untuk teks terang
      },
},
  },
  plugins: [
    function ({ addUtilities, theme }) {
      const newUtilities = {
        '.stroke-text': {
          '--tw-text-opacity': '1',
          '-webkit-text-stroke-width': '1.4px',
          '-webkit-text-fill-color': 'transparent',
        },
        '.text-stroke-primary': {
          '-webkit-text-stroke-color': theme('colors.primary'),
        },
        '.text-stroke-secondary': {
          '-webkit-text-stroke-color': theme('colors.secondary'),
        },
      };
      addUtilities(newUtilities, ['responsive', 'dark']);
    },
  ],
};
