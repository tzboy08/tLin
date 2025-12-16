import type { Config } from 'tailwindcss';

const config: Pick<Config, 'content'> = {
  content: [
    "./src/**/*.{vue,js,ts,jsx,tsx,mdx}",
    "node_modules/@tlin/components/**/*.{vue,jsx,tsx}",
  ],
};

export default config;