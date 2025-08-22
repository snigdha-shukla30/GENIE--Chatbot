



/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Yeh bahut zaruri hai!
  content: [
    ".src/app/**/*.{js,ts,jsx,tsx}",
    ".src/components/**/*.{js,ts,jsx,tsx}",
    ".src/components/features/**/*.{js,ts,jsx,tsx}",
    ".src/components/layout/**/*.{js,ts,jsx,tsx}",
    ".src/components/ui/**/*.{js,ts,jsx,tsx}",
  ],


  theme: {
    extend: {
      colors: {
        background: "oklch(1 0 0)",
        'background-dark': "oklch(0.145 0 0)",
        foreground: "oklch(0.145 0 0)",
        'foreground-dark': "oklch(0.985 0 0)",
        // Aap chahein to aur bhi custom colors yahan daal sakti hain
      },
    },
  },
  plugins: [],
}















