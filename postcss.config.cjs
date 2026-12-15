/**
 * PostCSS Configuration File
 *
 * This configuration sets up PostCSS with two primary plugins:
 *
 * - @tailwindcss/postcss:
 *   Tailwind CSS v4 has no config file. It is set up by the
 *   `@import "tailwindcss"` line in src/styles/index.css and generates the
 *   utility classes used in the source.
 *
 * - autoprefixer:
 *   Automatically adds vendor prefixes to your CSS rules to ensure compatibility
 *   across different browsers.
 *
 * For more information on these plugins, see:
 * - Tailwind CSS: https://tailwindcss.com/
 * - Autoprefixer: https://github.com/postcss/autoprefixer
 */

// CommonJS version
// Processes Tailwind CSS directives and generates utility classes.
// Adds vendor prefixes to CSS rules for cross-browser compatibility.
module.exports = {
  plugins: [require("@tailwindcss/postcss"), require("autoprefixer")]
}
