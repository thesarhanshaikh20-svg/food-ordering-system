
import { useState } from "react";
import Swal from "sweetalert2";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane,
  FaClock,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { sendContactMessage } from "../Services/api";

import "../Styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "All Fields Required",
        text: "Please fill in all fields.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (formData.message.trim().length < 10) {
      Swal.fire({
        icon: "warning",
        title: "Message Too Short",
        text: "Please write at least 10 characters.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    setLoading(true);

    try {
      await sendContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      await Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Thank you for contacting FoodHub. We will get back to you soon.",
        confirmButtonColor: "#ff6b35",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      const errorData = error.response?.data;

      const errorMessage =
        typeof errorData === "string"
          ? errorData
          : errorData
            ? Object.values(errorData).flat().join(" ")
            : "Unable to send your message. Please try again.";

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: errorMessage,
        confirmButtonColor: "#ff6b35",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="contact-hero">
        <div className="container text-center">
          <span className="contact-badge">GET IN TOUCH</span>
          <h1>Contact <span>Us</span></h1>

          <p>
            Have questions, feedback, or need support?
            We would love to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="container">
          <div className="row g-4">

            <div className="col-lg-4 col-md-6">
              <div className="contact-card">
                <div className="contact-icon-box">
                  <FaPhoneAlt />
                </div>
                <h4>Phone</h4>
                <p>+91 9876543210</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="contact-card">
                <div className="contact-icon-box">
                  <FaEnvelope />
                </div>
                <h4>Email</h4>
                <p>support@foodhub.com</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="contact-card">
                <div className="contact-icon-box">
                  <FaMapMarkerAlt />
                </div>
                <h4>Address</h4>
                <p>Mogri, Anand, Gujarat, India</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-5">
              <div className="contact-side-content">
                <span className="contact-small-heading">
                  CONTACT FOODHUB
                </span>

                <h2>
                  Let's Start a <span>Conversation</span>
                </h2>

                <p>
                  Your feedback matters to us. Send your
                  questions or suggestions and help us
                  improve your FoodHub experience.
                </p>

                <div className="contact-extra-info">
                  <div>
                    <FaClock />
                    <span>Customer Support: 9 AM - 9 PM</span>
                  </div>

                  <div>
                    <FaEnvelope />
                    <span>support@foodhub.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form-box">
                <h3>Send Us a Message</h3>

                <p className="contact-form-subtitle">
                  Fill out the form below.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label>Your Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={60}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Your Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12 mb-3">
                      <label>Subject</label>
                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="Enter subject"
                        value={formData.subject}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-12 mb-3">
                      <label>Your Message</label>
                      <textarea
                        name="message"
                        rows="5"
                        className="form-control"
                        placeholder="Write your message..."
                        value={formData.message}
                        onChange={handleChange}
                        maxLength={1000}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="contact-btn"
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send Message"}
                        <FaPaperPlane />
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="container text-center">
          <h2>Follow Us</h2>
          <p>Stay connected with FoodHub.</p>

          <div className="social-icons">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="FoodHub Location - Anand"
          src="https://maps.google.com/maps?q=Anand,Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <Footer />
    </>
  );
}

export default Contact;
