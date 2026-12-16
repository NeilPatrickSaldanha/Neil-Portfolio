// All site text lives in content.json. Edit it at localhost:5181/edit while `npm run dev` is running,
// or by hand. In headlines, *word* marks the oxblood accent word.
import data from './content.json';

// Project screenshots: { file, w, h } in the JSON becomes the full-size and 800px WebP paths.
const img = (image) => image && ({
  src: `/images/projects/${image.file}.webp`,
  small: `/images/projects/${image.file}-800.webp`,
  w: image.w,
  h: image.h,
});

export const { site, preloader, hero, projectsSection, about, skills, experience, contact, footer, chatbot, analyzer } = data;
// `image` is the real screenshot on the project's own page; `thumb` is the designed preview
// on the cards and hover list (falls back to the screenshot when there is none).
export const projects = data.projects.map((p) => ({ ...p, image: img(p.image), thumb: img(p.thumb || p.image) }));
