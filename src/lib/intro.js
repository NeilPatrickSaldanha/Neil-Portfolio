// Lets the hero wait for the welcome screen before playing its own intro.
let resolveIntro;
export const introReady = new Promise((resolve) => { resolveIntro = resolve; });
export const finishIntro = () => resolveIntro();
