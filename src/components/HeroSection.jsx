import { Link } from "react-router-dom";
import heroImage from "../../public/images/hero.jpg";
import "./HeroSection.css";
function HeroSection() {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="row align-items-center g-4">

                    {/* Hero Content */}
                    <div className="col-12 col-md-6">
                        <div className="hero-content">
                            <h1 className="hero-title fw-bold">
                                Discover Products You'll Love
                            </h1>

                            <p className="hero-description">
                                Explore our latest collection of quality products
                                at great prices.
                            </p>

                            <div className="hero-actions d-flex flex-wrap gap-3">
                                <Link
                                    to="/products"
                                    className="btn btn-sea-green"
                                >
                                    Shop Now
                                </Link>

                                <Link
                                    to="/categories"
                                    className="btn btn-outline-sea-green"
                                >
                                    Explore Categories
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="col-12 col-md-6">
                        <div className="hero-image-wrapper">
                            <img
                                src={heroImage}
                                alt="Discover our product collection"
                                className="img-fluid hero-image"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default HeroSection;
