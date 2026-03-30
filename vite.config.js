import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite' // <-- Add this import

export default defineConfig({
  plugins: [
    tailwindcss(), // <-- Add this to the plugins array
    // ... your other plugins like react() or vue()
  ],
})