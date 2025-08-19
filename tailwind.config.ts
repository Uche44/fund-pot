// import type { Config } from "tailwindcss";

// const config: Config = {
//   content: [
//     "./pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./app/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         background: "var(--background)",
//         foreground: "var(--foreground)",
//       },
//       animation: {
//         "fade-out": "1s fadeOut 3s ease-out forwards",
//       },
//       keyframes: {
//         fadeOut: {
//           "0%": { opacity: "1" },
//           "100%": { opacity: "0" },
//         },
//       },
//     },
//   },
//   plugins: [],
// };
// export default config;


export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tba: {
          bg: "#0A0F1F", // deep navy
          card: "#0F162E", // indigo/blue surface
          ring: "#2D6BFF", // Base cobalt
          accent: "#3D8BFF", // hover/accents
          text: "#D9E6FF", // soft white/blue
          sub: "#91A7FF",
          success: "#25D366",
          warn: "#F59E0B",
        },
      },
      boxShadow: {
        tba: "0 8px 40px rgba(61,139,255,0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system"],
      },
    },
  },
  plugins: [],
} satisfies import("tailwindcss").Config;
