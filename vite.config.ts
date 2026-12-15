/**
 * Vite Configuration File
 *
 * This configuration sets up Vite for a React-based project.
 * It includes the React plugin for enabling React-specific functionalities
 * such as JSX transformation and fast refresh. PostCSS picks up
 * postcss.config.cjs from the project root automatically.
 *
 * @returns {import('vite').UserConfig} Vite configuration object.
 */
import react from "@vitejs/plugin-react-swc"
import { defineConfig } from "vite"

export default defineConfig({
  // Register the React plugin to enable JSX support and fast refresh in development.
  plugins: [react()],
  base: "/grocery-list/"
})
