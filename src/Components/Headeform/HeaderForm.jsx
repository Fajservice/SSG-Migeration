"use client";

import { useRef, useState } from 'react';
import useFormRecaptcha from '../../hooks/useFormRecaptcha';
import { submitEmail } from '../../utils/formSubmission';

const HeaderForm = () => {
  const { containerRef, prepare: handleFormInteraction, getToken } = useFormRecaptcha();
  const submittingRef = useRef(false);

  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    info: { error: false, msg: null }
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    const values = { ...formData };
    setStatus((current) => ({ ...current, submitting: true }));
    try {
      const token = await getToken();
      const data = new FormData();
      data.append('Name', values.name);
      data.append('Email', values.email);
      data.append('Phone', values.phone);
      data.append('Message', values.message);
      data.append('_subject', 'Inquiry & Fajservices');
      data.append('_captcha', 'false');
      data.append('_template', 'table');
      data.append('_cc', 'faisaljuma.techservices@gmail.com');
      data.append('_from_name', 'Inquire');
      data.append('page_url', window.location.href);
      if (token) data.append('g-recaptcha-response', token);
      await submitEmail(data);
      setStatus({ submitted: true, submitting: false, info: { error: false, msg: "Form submitted successfully! Thank you for your message." } });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus({ submitted: false, submitting: false, info: { error: true, msg: "There was a problem sending your message. Please try again later." } });
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <>
      {status.info.error && (
        <div className="alert alert-danger mb-4" role="alert">
          {status.info.msg}
        </div>
      )}

      {status.submitted && !status.info.error && (
        <div className="alert alert-success p-2" role="alert">
          {status.info.msg}
        </div>
      )}

      <div className="d-md-none p-3 p-sm-4 rounded" style={{ backgroundColor: "rgb(242 242 242)" }}>
        <form 
          onSubmit={handleSubmit}
          onFocus={handleFormInteraction}
          onMouseEnter={handleFormInteraction}
        >
          <div className="row align-items-center">
            <div className="col-12 col-md-6" style={{ marginTop: "0.1rem" }}>
              <div className="mb-2">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  id="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-2">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="mb-2">
                <textarea
                  name="message"
                  className="form-control h-100"
                  id="message"
                  rows="5"
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <div id="header-recaptcha-container" ref={containerRef}></div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 d-flex justify-content-center">
              <button
                type="submit"
                className="cs_btn cs_style_1 rounded"
                style={{ width: '150px', height: '40px' }}
                disabled={status.submitting}
              >
                <span>{status.submitting ? 'Submitting...' : 'Submit'}</span>
                {!status.submitting && <i className="bi bi-arrow-right"></i>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default HeaderForm;