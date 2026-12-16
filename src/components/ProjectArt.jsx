// The project screenshot, toned to the palette. Projects without one get an abstract placeholder.
// `sizes` tells the browser how wide it will show, so phones download the 800px copy.
export default function ProjectArt({ project, thumb = false, className = '', sizes = '(max-width: 900px) 92vw, 560px', eager = false }) {
  const image = thumb ? project.thumb : project.image;
  return (
    <div className={`art ${className}`}>
      {image ? (
        <img
          src={image.src}
          srcSet={`${image.small} 800w, ${image.src} ${image.w}w`}
          sizes={sizes}
          width={image.w}
          height={image.h}
          alt={`${project.title} screenshot`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <div className="art__placeholder" aria-hidden="true"><span /><span /></div>
      )}
    </div>
  );
}
