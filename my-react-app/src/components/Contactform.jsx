import React, { useState, useRef, forwardRef } from 'react';

// React forwardRef component
const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
));

const ContactForm = () => {
  // Multiple Input Fields handled in one state object
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship', // Select
    message: '',               // Textarea
    subscribe: false,          // Checkbox
    contactMethod: 'Email'     // Radio
  });

  const nameInputRef = useRef(null); // useRef Hook

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target; // Destructuring
    setFormData(prev => ({
      ...prev, // Spread Operator
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Salamat, ${formData.name}! Your ${formData.inquiryType} message was sent.`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem', maxWidth: '500px' }}>
      <h3>Connect with Me (Makati / Hybrid)</h3>
      
      <button type="button" onClick={() => nameInputRef.current.focus()} style={{ marginBottom: '10px' }}>
        Focus Name Input
      </button>

      {/* Text Input with forwardRef */}
      <CustomInput 
        ref={nameInputRef}
        type="text" 
        name="name" 
        placeholder="Recruiter / Classmate Name" 
        value={formData.name} 
        onChange={handleChange} 
        required 
      />

      {/* Select Dropdown */}
      <label>Purpose: </label>
      <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
        <option value="Internship">OJT / Internship Opportunity</option>
        <option value="Collab">APC Hackathon / Org Collab</option>
        <option value="Freelance">Freelance Web Project</option>
      </select>

      {/* Radio Buttons */}
      <div style={{ margin: '10px 0' }}>
        <span>Preferred Reply: </span>
        <label>
          <input type="radio" name="contactMethod" value="Email" checked={formData.contactMethod === 'Email'} onChange={handleChange} /> Email
        </label>
        <label style={{ marginLeft: '10px' }}>
          <input type="radio" name="contactMethod" value="LinkedIn" checked={formData.contactMethod === 'LinkedIn'} onChange={handleChange} /> LinkedIn
        </label>
      </div>

      {/* Textarea */}
      <textarea 
        name="message" 
        rows="4" 
        placeholder="Write your message here..." 
        value={formData.message} 
        onChange={handleChange}
        style={{ width: '100%', padding: '8px' }}
      />

      {/* Checkbox */}
      <div style={{ margin: '10px 0' }}>
        <label>
          <input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} />
          Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      <button type="submit">Send Message</button>
    </form>
  );
};

export default ContactForm;
