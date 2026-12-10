// Criterion #14: guestbook/survey with Text, Textarea, Select, Checkbox, Radio + submit alert
// Checklist: useState, useRef, forwardRef, spread for form state, destructuring events
// Note: nothing is saved yet (as required for the midterm)
import { useEffect, useRef, useState } from 'react';
import FormInput from './FormInput.jsx';
import { useXP } from '../context/XPContext.jsx';

const initialForm = {
  name: '',
  email: '',
  relation: '',
  rating: '',
  interests: [],
  message: '',
  subscribe: false,
};

const interestOptions = ['Web design', 'Mobile apps', 'Security', 'Projects'];

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const { gain } = useXP();

  // useRef: focus the first field when the page opens
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target; // destructuring
    if (name === 'interests') {
      setForm((prev) => ({
        ...prev,
        interests: checked ? [...prev.interests, value] : prev.interests.filter((i) => i !== value),
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value })); // spread
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email.';
    if (!form.relation) next.relation = 'Please choose one.';
    if (!form.rating) next.rating = 'Please rate the site.';
    if (form.message.trim().length < 5) next.message = 'Message should be at least 5 characters.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the page from reloading
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      nameRef.current?.focus();
      return;
    }
    alert(
      `Thank you, ${form.name}!\n\nRating: ${form.rating}/5\nInterests: ${
        form.interests.join(', ') || 'none'
      }\nMessage: ${form.message}`
    );
    gain('sign-guestbook');
    setForm(initialForm);
    nameRef.current?.focus();
  };

  return (
    <form className="card guestbook-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div>
          <FormInput ref={nameRef} id="name" name="name" label="Name *" type="text" value={form.name} onChange={handleChange} autoComplete="name" />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div>
          <FormInput id="email" name="email" label="Email *" type="email" value={form.email} onChange={handleChange} autoComplete="email" />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="relation">How do you know me? *</label>
        <select id="relation" name="relation" value={form.relation} onChange={handleChange}>
          <option value="">Select one…</option>
          <option value="classmate">Classmate</option>
          <option value="professor">Professor</option>
          <option value="recruiter">Recruiter</option>
          <option value="friend">Friend / Family</option>
          <option value="other">Other</option>
        </select>
        {errors.relation && <p className="error">{errors.relation}</p>}
      </div>

      <fieldset className="field">
        <legend>Rate this website *</legend>
        <div className="options">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="option">
              <input type="radio" name="rating" value={String(n)} checked={form.rating === String(n)} onChange={handleChange} />
              {n}
            </label>
          ))}
        </div>
        {errors.rating && <p className="error">{errors.rating}</p>}
      </fieldset>

      <fieldset className="field">
        <legend>What did you like? (optional)</legend>
        <div className="options">
          {interestOptions.map((opt) => (
            <label key={opt} className="option">
              <input type="checkbox" name="interests" value={opt} checked={form.interests.includes(opt)} onChange={handleChange} />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} />
        {errors.message && <p className="error">{errors.message}</p>}
      </div>

      <label className="option">
        <input type="checkbox" name="subscribe" checked={form.subscribe} onChange={handleChange} />
        Notify me when this site is updated
      </label>

      <button type="submit" className="btn btn-primary">Sign guestbook</button>
    </form>
  );
};

export default ContactForm;