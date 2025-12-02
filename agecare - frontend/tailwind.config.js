/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], 
      },
      colors: {
        primary: '#FF821E',       
        secondary: '#1D4ED8',      
        accent: '#34D399',         
        neutral: '#F3F4F6',       
        darkText: '#333333',       
        background: '#FFFFFF',     
        lightGrey: '#E5E7EB',      
      },
    },
  },
  plugins: [],
}
