
import { useState } from "react";
import "./Contact.css";

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    message: "",
};

const contactInfo = [
    {
        icon: "☎",
        title: "Phone",
        value: "09 000 000 000",
        description: "Feel free to call us anytime.",
        href: "tel:+959000000000",
    },
    {
        icon: "✉",
        title: "Email",
        value: "hello@mystore.example.com",
        description: "Send us an email for any inquiries.",
        href: "mailto:hello@mystore.example.com",
    },
    {
        icon: "⌖",
        title: "Address",
        value: "Meikhtila, Mandalay Region, Myanmar",
        description: "Our current demo location.",
        href: "https://www.google.com/maps/search/?api=1&query=Meikhtila%2C+Myanmar",
    },
];

function Contact({ showToast }) {
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});

    // Update form fields
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
        }));

    };

    // Validate form fields
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required.";
        }

        return newErrors;
    };

    // Submit contact form
    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        // Frontend demo only. No backend submission.
        showToast(
            "success",
            "Your message has been submitted successfully!"
        );
        setFormData(initialFormData);
        setErrors({});
    };

    return (
        <main className="contact-page">
            {/* Contact Hero */}
            <section className="contact-hero">
                <div className="container">
                    <div className="contact-hero-content text-center">
                        <span className="contact-subtitle">GET IN TOUCH</span>
                        <h1>Contact Us</h1>
                        <p>
                            Have a question or need assistance?
                            We'd love to hear from you.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Information */}
            <section className="contact-info-section section-padding">
                <div className="container">
                    <div className="section-heading text-center">
                        <span className="contact-subtitle">CONTACT INFORMATION</span>
                        <h2>We're Here to Help</h2>
                        <p>
                            Reach out to us through any of the following channels.
                        </p>
                    </div>

                    <div className="row g-4">
                        {contactInfo.map((item) => (
                            <div className="col-12 col-sm-6 col-lg-4" key={item.title}>
                                <div className="contact-info-card h-100">
                                    <div className="contact-info-icon" aria-hidden="true">
                                        {item.icon}
                                    </div>

                                    <h3>{item.title}</h3>

                                    <a
                                        href={item.href}
                                        target={item.title === "Address" ? "_blank" : undefined}
                                        rel={item.title === "Address" ? "noreferrer" : undefined}
                                        className="contact-info-value"
                                    >
                                        {item.value}
                                    </a>

                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Get In Touch */}
            <section className="get-in-touch-section section-padding">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        {/* Left Content */}
                        <div className="col-12 col-lg-5">
                            <div className="get-in-touch-content">
                                <span className="contact-subtitle">
                                    LET'S CONNECT
                                </span>

                                <h2>
                                    We'd Love to <span>Hear From You.</span>
                                </h2>

                                <p className="get-in-touch-description">
                                    Have a question about our products or need help
                                    with an order? We're always happy to hear from you.
                                    Send us a message and let's get in touch.
                                </p>

                                <div className="get-in-touch-divider"></div>

                                <div className="get-in-touch-details">
                                    <div className="get-in-touch-detail">
                                        <div className="get-in-touch-detail-icon">
                                            <span aria-hidden="true">☎</span>
                                        </div>

                                        <div>
                                            <span>Call Us</span>
                                            <a href="tel:+959000000000">
                                                09 000 000 000
                                            </a>
                                        </div>
                                    </div>

                                    <div className="get-in-touch-detail">
                                        <div className="get-in-touch-detail-icon">
                                            <span aria-hidden="true">✉</span>
                                        </div>

                                        <div>
                                            <span>Email Us</span>
                                            <a href="mailto:hello@mystore.example.com">
                                                hello@mystore.example.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="get-in-touch-note">
                                    <span aria-hidden="true">✦</span>
                                    <p>
                                        Your questions and feedback are always welcome.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="col-12 col-lg-7">
                            <div className="contact-form-card">
                                <div className="contact-form-heading">
                                    <span>CONTACT FORM</span>
                                    <h3>Send Us a Message</h3>
                                    <p>
                                        Fill in the details below and let us know how we can help.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="row g-3">
                                        {/* Name */}
                                        <div className="col-12 col-md-6">
                                            <label htmlFor="contact-name" className="form-label">
                                                Your Name <span>*</span>
                                            </label>

                                            <input
                                                type="text"
                                                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                                id="contact-name"
                                                name="name"
                                                placeholder="Enter your name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                aria-invalid={Boolean(errors.name)}
                                            />

                                            {errors.name && (
                                                <div className="invalid-feedback">
                                                    {errors.name}
                                                </div>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div className="col-12 col-md-6">
                                            <label htmlFor="contact-email" className="form-label">
                                                Your Email <span>*</span>
                                            </label>

                                            <input
                                                type="email"
                                                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                                id="contact-email"
                                                name="email"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                aria-invalid={Boolean(errors.email)}
                                            />

                                            {errors.email && (
                                                <div className="invalid-feedback">
                                                    {errors.email}
                                                </div>
                                            )}
                                        </div>

                                        {/* Phone */}
                                        <div className="col-12">
                                            <label htmlFor="contact-phone" className="form-label">
                                                Phone Number
                                            </label>

                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="contact-phone"
                                                name="phone"
                                                placeholder="Enter your phone number (optional)"
                                                value={formData.phone}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        {/* Message */}
                                        <div className="col-12">
                                            <label htmlFor="contact-message" className="form-label">
                                                Your Message <span>*</span>
                                            </label>

                                            <textarea
                                                className={`form-control ${errors.message ? "is-invalid" : ""}`}
                                                id="contact-message"
                                                name="message"
                                                rows="4"
                                                placeholder="How can we help you?"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                aria-invalid={Boolean(errors.message)}
                                            />

                                            {errors.message && (
                                                <div className="invalid-feedback">
                                                    {errors.message}
                                                </div>
                                            )}
                                        </div>

                                        {/* Submit Button */}
                                        <div className="col-12">
                                            <button type="submit" className="contact-submit-btn">
                                                Send Message
                                                <span aria-hidden="true"> →</span>
                                            </button>
                                        </div>
                                    </div>
                                </form>

                                <p className="contact-demo-note">
                                    Demo form only. Messages are not sent to a server.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Location */}
            <section className="contact-location-section section-padding">
                <div className="container">
                    <div className="section-heading text-center">
                        <span className="contact-subtitle">FIND US</span>
                        <h2>Our Location</h2>
                        <p>
                            Visit our demo location on the map below.
                        </p>
                    </div>

                    <div className="contact-map-wrapper">
                        <div className="contact-map-header">
                            <div>
                                <h3>Meikhtila, Myanmar</h3>
                                <p>Mandalay Region, Myanmar</p>
                            </div>

                            <span className="demo-location-badge">
                                Demo Location
                            </span>
                        </div>

                        <div className="contact-map">
                            <iframe
                                title="MyStore demo location in Meikhtila, Myanmar"
                                src="https://maps.google.com/maps?q=Meikhtila%2C%20Myanmar&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <p className="contact-map-disclaimer">
                            <span aria-hidden="true">ⓘ</span>{" "}
                            This is a demo location for MyStore, not our exact
                            business address.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Contact;
