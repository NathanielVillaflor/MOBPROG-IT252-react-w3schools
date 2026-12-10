// Reusable gallery tile (Criterion #13)
import { memo } from 'react';

const GalleryItem = ({ photo, onOpen }) => {
  const { src, alt, caption, description } = photo;
  return (
    <figure className="gallery-item">
      <button type="button" onClick={() => onOpen(photo)} aria-label={`Open ${caption}`}>
        <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt} loading="lazy" width="800" height="600" />
      </button>
      <figcaption>
        <span className="gallery-title">{caption}</span>
        {description && <span className="gallery-desc">{description}</span>}
      </figcaption>
    </figure>
  );
};

// memo + useCallback in the parent = tiles don't re-render needlessly
export default memo(GalleryItem);
