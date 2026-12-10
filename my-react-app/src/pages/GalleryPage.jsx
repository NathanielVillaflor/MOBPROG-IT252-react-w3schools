import Gallery from '../components/Gallery.jsx';
import withLogger from '../hoc/withLogger.jsx';
import { photos } from '../data/content.js';

const GalleryPage = () => (
  <section className="container section">
    <h1>Gallery</h1>
    <p className="muted">Moments from school and life. Tap a photo to view it larger.</p>
    <Gallery photos={photos} />
  </section>
);

// HOC in use: logs mount/unmount of this page in the console
export default withLogger(GalleryPage, 'GalleryPage');
