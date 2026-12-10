import Gallery from '../components/Gallery.jsx';
import withLogger from '../hoc/withLogger.jsx';
import { photos } from '../data/content.js';

const GalleryPage = () => (
  <section className="container section">
    <h1>Gallery: Rizal, Art and Friends</h1>
    <p className="muted">
      A trip to the National Museum of Fine Arts for Rizal portraits and Philippine masterpieces, plus a
      game night with my friends. Tap a photo to see it bigger.
    </p>
    <Gallery photos={photos} />
  </section>
);

// HOC in use: logs mount/unmount of this page in the console
export default withLogger(GalleryPage, 'GalleryPage');
