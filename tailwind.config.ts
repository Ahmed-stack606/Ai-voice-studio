import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#09090f", panel: "#11121b", line: "#242536", violet: "#8b5cf6" }, boxShadow: { glow: "0 0 60px rgba(139,92,246,.16)" } } }, plugins: [] };
export default config;