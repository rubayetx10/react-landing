// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Ensure Tailwind scans your src files
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")], // Add daisyUI plugin
}
