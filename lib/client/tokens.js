// The design tokens (styles/tokens.css), read from the page by the scripts that draw in colour: three.js scenes, canvases
// and the SVG they build. token('--color-brand') gives the colour as text, as it is written in styles/tokens.css, in the
// theme the page is in now, so a script that follows the theme reads it again when the theme changes. The stylesheet
// with the tokens is always loaded before any script runs.
export function token(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
