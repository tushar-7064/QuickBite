import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaClock,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error while typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    // Hide success message when user edits form
    if (success) {
      setSuccess(false);
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1200));

    console.log("Contact Form Data:", formData);

    setIsSubmitting(false);
    setSuccess(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="contact-hero">

        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">

          <span className="contact-eyebrow">
            QUICKBITE SUPPORT
          </span>

          <h1>
            Get In <span>Touch.</span>
          </h1>

          <p>
            Have a question, suggestion, or need help with your order?
            Our team is always here to help.
          </p>

          <div className="contact-hero-line"></div>

        </div>

      </section>

      {/* =========================================
          CONTACT CONTENT
      ========================================= */}
      <section className="contact-section">

        <div className="contact-container">

          {/* LEFT SIDE */}
          <div className="contact-info">

            <span className="section-label">
              CONTACT US
            </span>

            <h2>
              We're here to
              <span> help.</span>
            </h2>

            <p className="contact-intro">
              Whether you have a question about your order, need help
              with our service, or simply want to share your feedback,
              feel free to reach out to us.
            </p>

            {/* Email */}
            <div className="contact-info-card">

              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>Email</span>
                <h3>support@quickbite.com</h3>
                <p>We usually reply within 24 hours.</p>
              </div>

            </div>

            {/* Phone */}
            <div className="contact-info-card">

              <div className="contact-icon">
                <FaPhoneAlt />
              </div>

              <div>
                <span>Phone</span>
                <h3>+91 93592 96996</h3>
                <p>Available Monday - Sunday.</p>
              </div>

            </div>

            {/* Location */}
            <div className="contact-info-card">

              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <span>Location</span>
                <h3>India</h3>
                <p>Serving delicious food across India.</p>
              </div>

            </div>

            {/* Working Hours */}
            <div className="contact-hours">

              <div className="hours-icon">
                <FaClock />
              </div>

              <div>
                <h3>Customer Support</h3>
                <p>
                  Monday - Sunday
                  <strong> 9:00 AM - 10:00 PM</strong>
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form-wrapper">

            <div className="form-header">

              <span>LET'S TALK</span>

              <h2>
                Send us a <strong>message</strong>
              </h2>

              <p>
                Fill out the form below and our team will get back
                to you as soon as possible.
              </p>

            </div>

            {/* SUCCESS MESSAGE */}
            {success && (
              <div className="success-message">

                <div className="success-icon">
                  <FaCheckCircle />
                </div>

                <div>
                  <strong>Message sent successfully!</strong>
                  <p>
                    Thank you for contacting QuickBite.
                    We'll get back to you shortly.
                  </p>
                </div>

              </div>
            )}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* NAME */}
              <div className="form-group">

                <label htmlFor="name">
                  Full Name <span>*</span>
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "input-error" : ""}
                />

                {errors.name && (
                  <small className="error-text">
                    {errors.name}
                  </small>
                )}

              </div>

              {/* EMAIL */}
              <div className="form-group">

                <label htmlFor="email">
                  Email Address <span>*</span>
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "input-error" : ""}
                />

                {errors.email && (
                  <small className="error-text">
                    {errors.email}
                  </small>
                )}

              </div>

              {/* MESSAGE */}
              <div className="form-group">

                <div className="message-label-row">

                  <label htmlFor="message">
                    Message <span>*</span>
                  </label>

                  <small>
                    {formData.message.length}/500
                  </small>

                </div>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  maxLength="500"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? "input-error" : ""}
                ></textarea>

                {errors.message && (
                  <small className="error-text">
                    {errors.message}
                  </small>
                )}

              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={isSubmitting}
              >

                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane />
                  </>
                )}

              </button>

              <p className="form-note">
                By submitting this form, you agree to be contacted
                by the QuickBite support team.
              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =========================================
          BOTTOM CTA
      ========================================= */}
      <section className="contact-cta">

        <div className="contact-cta-content">

          <div>
            <span>NEED QUICK HELP?</span>

            <h2>
              We're just a message away.
            </h2>

            <p>
              Our support team is ready to make your QuickBite
              experience better.
            </p>
          </div>

          <a
            href="mailto:support@aifooddelivery.com"
            className="cta-email-btn"
          >
            Email Support
            <FaArrowRight />
          </a>

        </div>

      </section>

    </main>
  );
};

export default Contact;