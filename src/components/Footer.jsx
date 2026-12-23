
import { Link } from "react-router-dom";
import "./Footer.css";

const socialLinks = [
    {
        name: "Facebook",
        url: "https://www.facebook.com/",
        icon: "f",
    },
    {
        name: "Instagram",
        url: "https://www.instagram.com/",
        icon: "◎",
    },
    {
        name: "YouTube",
        url: "https://www.youtube.com/",
        icon: "▶",
    },
];

function Footer() {
    return (
        <footer className="store-footer">
            {/* Main Footer */}
            <section className="footer-main">
                <div className="container">
                    <div className="row g-4">

                        {/* Brand */}
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="footer-column">
                                <h3 className="footer-brand">
                                    MyStore
                                </h3>

                                <p>
                                    Your trusted destination for quality
                                    products and a better shopping experience.
                                </p>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-12 col-sm-6 col-lg-2">
                            <div className="footer-column">
                                <h5>Quick Links</h5>

                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/products">Products</Link></li>
                                    <li><Link to="/categories">Categories</Link></li>
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/cart">Cart</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* Customer Support */}
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="footer-column">
                                <h5>Customer Support</h5>

                                <ul>
                                    <li><Link to="/contact">Contact Us</Link></li>
                                    <li><span>FAQ</span></li>
                                    <li><span>Help Center</span></li>
                                </ul>
                            </div>
                        </div>

                        {/* Follow Us */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <div className="footer-column">
                                <h5>Follow Us</h5>

                                <p>
                                    Follow us on social media for the latest
                                    updates and offers.
                                </p>

                                <div className="footer-social">
                                    {socialLinks.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.name}
                                            title={social.name}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Copyright */}
                    <div className="footer-bottom">
                        <p>
                            &copy; {new Date().getFullYear()} MyStore.
                            All rights reserved.
                        </p>
                    </div>
                </div>
            </section>
        </footer>
    );
}

export default Footer;
