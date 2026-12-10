import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="container section narrow">
    <h1>Page not found</h1>
    <p><Link to="/home">Go back home</Link></p>
  </section>
);

export default NotFound;
