// Criterion #13: picture gallery built from reusable components, .map(), filters and a modal
import { useCallback, useMemo, useState } from 'react';
import GalleryItem from './GalleryItem.jsx';
import Modal from './Modal.jsx';
import { useXP } from '../context/XPContext.jsx';

const Gallery = ({ photos }) => {
  const { gain } = useXP();
  const [activeTag, setActiveTag] = useState('all');
  const [selected, setSelected] = useState(null);

  const tags = useMemo(() => ['all', ...new Set(photos.map((p) => p.tag))], [photos]);

  // useMemo caches the filtered list until photos or the tag change
  const visible = useMemo(
    () => (activeTag === 'all' ? photos : photos.filter((p) => p.tag === activeTag)),
    [photos, activeTag]
  );

  // useCallback keeps the same function between renders (works with memo)
  const openPhoto = useCallback(
    (photo) => {
      setSelected(photo);
      gain('open-photo');
    },
    [gain]
  );
  const closePhoto = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter photos">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={tag === activeTag ? 'chip chip-active' : 'chip'}
            aria-pressed={tag === activeTag}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visible.map((photo) => (
          <GalleryItem key={photo.id} photo={photo} onOpen={openPhoto} />
        ))}
      </div>

      <Modal isOpen={selected !== null} onClose={closePhoto} title={selected?.caption ?? 'Photo'}>
        {selected && (
          <figure className="modal-figure">
            <img src={`${import.meta.env.BASE_URL}${selected.src}`} alt={selected.alt} />
            <figcaption>
              <span className="gallery-title">{selected.caption}</span>
              {selected.description && <span className="gallery-desc">{selected.description}</span>}
            </figcaption>
          </figure>
        )}
      </Modal>
    </>
  );
};

export default Gallery;
