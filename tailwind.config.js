/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./**/*.html",
        "./**/*.js"
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2563EB', // blue-600
                secondary: '#1E40AF', // blue-800
                'teal-custom': '#00bfa5',
                'teal-dark': '#009e8e',
            }
        },
    },
    plugins: [],
};
