import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
  faPaperPlane,
  faUser,
  faCar,
  faMessage,
  faArrowRight,
  faArrowLeft,
  faCheck,
  faCircleExclamation,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";
import "./contactUs.css";

const SERVICES = [
  "Car Sales",
  "Car Swap",
  "Sales Advisor",
  "Car Financing",
  "Car Evaluation",
  "Rentals",
  "Logistics",
];

const MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.352007!2d3.349!3d6.6517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b93b123456789%3A0x0!2s10%20Tijani%20Bello%20St%2C%20Ojodu%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.phone.trim())   e.phone   = "Phone number is required";
    if (!form.service)        e.service = "Please select a service";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    // DEMO — success state only
    // PRODUCTION: uncomment below + add real WhatsApp number
    /*
    const msg = `Hi Reconnaissance Autos! My name is ${form.name}. Phone: ${form.phone}. Interested in: ${form.service}. Message: ${form.message}`;
    window.open(`https://wa.me/234XXXXXXXXXX?text=${encodeURIComponent(msg)}`, "_blank");
    */

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", phone: "", service: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">

        {/* HEADER */}
        <div className="contact__header">
          <div className="section-label">
            <span className="section-label__line" />
            GET IN TOUCH
          </div>
          <h2 className="contact__heading">
            Let's <span className="text-red">Talk</span>
          </h2>
          <p className="contact__sub">
            Visit us, call us, or fill out the form — we'll get back to you within 30 minutes.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="contact__grid">

          {/* LEFT */}
          <div className="contact__left">

            {/* Info cards */}
            <div className="contact__info-grid">
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <FontAwesomeIcon icon={faLocationDot} />
                </div>
                <div>
                  <div className="contact__info-label">Address</div>
                  <div className="contact__info-val">
                    10 Tijani Bello St, Ojodu,<br />101233, Lagos
                  </div>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <FontAwesomeIcon icon={faPhone} />
                </div>
                <div>
                  <div className="contact__info-label">Phone</div>
                  <div className="contact__info-val">+234 [Your Number]</div>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>
                <div>
                  <div className="contact__info-label">Email</div>
                  <div className="contact__info-val">hello@reconnaissanceautos.com</div>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <FontAwesomeIcon icon={faClock} />
                </div>
                <div>
                  <div className="contact__info-label">Hours</div>
                  <div className="contact__info-val">Mon – Sat · 8:00am – 7:00pm</div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="contact__map-wrap">
              <iframe
                title="Reconnaissance Autos Location"
                src={MAP_URL}
                className="contact__map"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="contact__right">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">
                  <FontAwesomeIcon icon={faCheck} />
                </div>
                <h3 className="contact__success-title">Message Received</h3>
                <p className="contact__success-desc">
                  A member of our team will reach out within 30 minutes.
                  Thank you for choosing Reconnaissance Autos.
                </p>
                <button className="contact__reset-btn" onClick={handleReset}>
                  <FontAwesomeIcon icon={faArrowLeft} /> Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact__form">

                <div className="contact__form-header">
                  <span className="contact__form-label">
                    <FontAwesomeIcon icon={faPaperPlane} /> SEND A MESSAGE
                  </span>
                </div>

                {/* Name */}
                <div className="contact__field">
                  <label className="contact__field-label">Full Name</label>
                  <div className={`contact__input-wrap ${errors.name ? "contact__input-wrap--err" : ""}`}>
                    <FontAwesomeIcon icon={faUser} className="contact__input-icon" />
                    <input
                      className="contact__input"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Emeka Okafor"
                    />
                  </div>
                  {errors.name && (
                    <span className="contact__error">
                      <FontAwesomeIcon icon={faCircleExclamation} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div className="contact__field">
                  <label className="contact__field-label">Phone Number</label>
                  <div className={`contact__input-wrap ${errors.phone ? "contact__input-wrap--err" : ""}`}>
                    <FontAwesomeIcon icon={faPhone} className="contact__input-icon" />
                    <input
                      className="contact__input"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. +234 801 234 5678"
                      type="tel"
                    />
                  </div>
                  {errors.phone && (
                    <span className="contact__error">
                      <FontAwesomeIcon icon={faCircleExclamation} /> {errors.phone}
                    </span>
                  )}
                </div>

                {/* Service */}
                <div className="contact__field">
                  <label className="contact__field-label">Service Interested In</label>
                  <div className={`contact__input-wrap ${errors.service ? "contact__input-wrap--err" : ""}`}>
                    <FontAwesomeIcon icon={faCar} className="contact__input-icon" />
                    <select
                      className="contact__input contact__select"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((svc) => (
                        <option key={svc} value={svc}>{svc}</option>
                      ))}
                    </select>
                  </div>
                  {errors.service && (
                    <span className="contact__error">
                      <FontAwesomeIcon icon={faCircleExclamation} /> {errors.service}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="contact__field">
                  <label className="contact__field-label">Message</label>
                  <div className={`contact__input-wrap contact__input-wrap--textarea ${errors.message ? "contact__input-wrap--err" : ""}`}>
                    <FontAwesomeIcon icon={faMessage} className="contact__input-icon contact__input-icon--top" />
                    <textarea
                      className="contact__input contact__textarea"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what you need..."
                      rows={4}
                    />
                  </div>
                  {errors.message && (
                    <span className="contact__error">
                      <FontAwesomeIcon icon={faCircleExclamation} /> {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="contact__submit">
                  Send Message <FontAwesomeIcon icon={faArrowRight} />
                </button>

                <p className="contact__note">
                  <FontAwesomeIcon icon={faCircleInfo} /> Demo mode — production version sends directly to WhatsApp
                </p>

              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
