import type { Config } from 'tailwindcss'
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { fontFamily: { sans: ['var(--font-inter)','Arial','sans-serif'], display: ['var(--font-poppins)','Arial','sans-serif'] }, colors: { accent: '#C65D3B', ink:'#111111', cream:'#F7F3EE' }, boxShadow:{ soft:'0 10px 35px rgba(17,17,17,.07)' } } }, plugins: [] }
export default config
