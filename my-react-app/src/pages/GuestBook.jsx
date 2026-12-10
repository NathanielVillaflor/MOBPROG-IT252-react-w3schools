import ContactForm from '../components/ContactForm.jsx';

const Guestbook = () => (
  <section className="container section narrow">
    <h1>Guestbook</h1>
    <p className="muted">Leave a message or rate this site. (Entries are not saved yet.)</p>
    <ContactForm />
  </section>
);

export default Guestbook;
