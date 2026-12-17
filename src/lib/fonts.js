// Web fonts arrive after the first paint. Animations that measure text wait for this,
// so letters never jump when the real font swaps in. Gives up after 2.5s on very slow networks.
const faces = ['400 1em "Libre Caslon Display"', '400 1em "Playfair Display"', '500 1em Fraunces', '400 1em "Bricolage Grotesque"', '500 1em "Bricolage Grotesque"'];

export const fontsReady =
  typeof window === 'undefined'
    ? Promise.resolve()
    : Promise.race([
        import('../styles/fonts.css').then(() => Promise.all(faces.map((f) => document.fonts.load(f)))),
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]).catch(() => {});
