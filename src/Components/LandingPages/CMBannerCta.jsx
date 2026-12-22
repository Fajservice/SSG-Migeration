"use client";

import { useRef, useState } from 'react';
import useFormRecaptcha from '../../hooks/useFormRecaptcha';
import { submitEmail } from '../../utils/formSubmission';
import '../css/coffeemachinelandingpage.css';

const CMBannerCta = () => {
  const { containerRef, getToken } = useFormRecaptcha();
  const submittingRef = useRef(false);
  const [status, setStatus] = useState({ submitting: false, message: '', error: false });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    customerType: 'Commercial',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    const values = { ...formData };
    setStatus({ submitting: true, message: '', error: false });
    try {
      const token = await getToken();
      const payload = new FormData();
      for (const [key, value] of Object.entries(values)) payload.append(key, value);
      payload.append('_subject', 'Coffee machine inquiry');
      payload.append('_captcha', 'false');
      payload.append('_template', 'table');
      payload.append('_cc', 'faisaljuma.techservices@gmail.com');
      payload.append('_from_name', 'FAJ Coffee Machine Inquiry');
      payload.append('page_url', window.location.href);
      if (token) payload.append('g-recaptcha-response', token);
      await submitEmail(payload);
      setStatus({ submitting: false, message: 'Form submitted successfully! Thank you for your message.', error: false });
      setFormData({ name: '', email: '', phone: '', location: '', customerType: 'Commercial', message: '' });
    } catch {
      setStatus({ submitting: false, message: 'There was a problem sending your message. Please try again later.', error: true });
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <div className="banner-cta-form">
      <div className="banner-overlay-form">
        <div className="banner-content-form">
          {/* Left Side - Text Content */}
          <div className="banner-text-section">
            <h2 className="banner-title-form">Nationwide<br />Delivery</h2>
            <p className="banner-description-form">
              From coast to coast in the UK.<br />
              Find everything you love,<br />
              All in one place,<br />
              shop by category, shop with ease.&quot;
            </p>
          </div>

          {/* Right Side - Contact Form */}
          <div className="banner-form-section">
            <h3 className="form-heading">Tell Us What You Need</h3>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                required
                placeholder="Name*"
                value={formData.name}
                onChange={handleChange}
                className="form-field"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Email*"
                value={formData.email}
                onChange={handleChange}
                className="form-field"
              />

              <input
                type="tel"
                name="phone"
                placeholder="+123 | 9333999999"
                value={formData.phone}
                onChange={handleChange}
                className="form-field"
              />

              <input
                type="text"
                name="location"
                required
                placeholder="Location*"
                value={formData.location}
                onChange={handleChange}
                className="form-field"
              />

              <div className="customer-type-label-form">Customer Type</div>
              <div className="customer-type-toggle">
                <button
                  type="button"
                  className={`toggle-btn ${formData.customerType === 'Home' ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, customerType: 'Home' }))}
                >
                  Home
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${formData.customerType === 'Commercial' ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, customerType: 'Commercial' }))}
                >
                  Commercial
                </button>
              </div>

              <div ref={containerRef} />
              {status.message && <p role="status" className={status.error ? "alert alert-danger" : "alert alert-success"}>{status.message}</p>}
              <button type="submit" disabled={status.submitting} aria-busy={status.submitting} className="submit-button-form">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CMBannerCta;