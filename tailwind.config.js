/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // ✅ Scan all your React files
  ],
  theme: {
    extend: {},
  },
  plugins: [function({addUtilities}){
    addUtilities({".center":{
      display:'flex',
      'justify-content':"center",
      'align-items':"center"
    }})
  }],
}
