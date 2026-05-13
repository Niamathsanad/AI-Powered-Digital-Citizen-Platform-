/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './lib/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'af-green': '#007A3D',
                'af-green-light': '#00A050',
                'af-green-dark': '#005C2E',
                'af-red': '#D32011',
                'af-gold': '#C8960C',
                'af-dark': '#0A0F1E',
                'af-navy': '#0D1B2A',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                pashto: ['"Noto Nastaliq Urdu"', 'serif'],
            },
            boxShadow: {
                'card': '0 2px 20px rgba(0,0,0,0.06)',
                'card-lg': '0 8px 40px rgba(0,0,0,0.10)',
                'green': '0 8px 24px rgba(0,122,61,0.30)',
                'green-lg': '0 16px 48px rgba(0,122,61,0.35)',
            },
            backgroundImage: {
                'hero': 'linear-gradient(135deg,#050D1A 0%,#0A1628 40%,#0D2137 70%,#071020 100%)',
                'green-grad': 'linear-gradient(135deg,#007A3D,#00A050)',
                'dark-grad': 'linear-gradient(135deg,#0A1628,#0D2137)',
                'gold-grad': 'linear-gradient(135deg,#C8960C,#F59E0B)',
            },
            borderRadius: {
                '2xl': '16px',
                '3xl': '24px',
                '4xl': '32px',
            },
        },
    },
    plugins: [],
}
