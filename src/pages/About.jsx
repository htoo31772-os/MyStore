
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  ShoppingBag,
  Wallet,
  Headset,
} from "lucide-react";

import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* 1. About Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content text-center">
            <span className="about-label">
              ABOUT MYSTORE
            </span>

            <h1 className="fw-bold">
              Making Technology Shopping
              <span> Simple and Convenient.</span>
            </h1>

            <p className="about-hero-description">
              Discover a variety of technology products
              and accessories designed to make your
              everyday life easier. At MyStore, we bring
              useful products together in one convenient place.
            </p>

            <Link
              to="/products"
              className="btn btn-sea-green"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="about-who-section section-padding">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-12 col-lg-6">
              <div className="about-image-wrapper">
                <img
                  src="/images/about-hero.jpg"
                  alt="Technology products at MyStore"
                  className="about-who-image"
                />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="about-who-content">
                <span className="about-label">
                  WHO WE ARE
                </span>

                <h2 className="fw-bold">
                  Discover MyStore
                </h2>

                <p>
                  MyStore is an online store focused on
                  providing a variety of technology
                  products and accessories.
                </p>

                <p>
                  From everyday tech essentials to useful
                  computer accessories, we aim to make
                  finding the right products simple and
                  convenient.
                </p>

                <Link
                  to="/products"
                  className="about-text-link"
                >
                  Explore Our Collection
                  <span> →</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="about-purpose-section section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="about-label">
              OUR PURPOSE
            </span>

            <h2 className="fw-bold">
              Our Mission & Vision
            </h2>

            <p className="text-secondary">
              What drives us and where we want to go.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-12 col-md-6">
              <div className="about-purpose-card h-100">
                <div className="about-purpose-icon">
                  <BadgeCheck size={28} />
                </div>

                <h4 className="fw-bold">
                  Our Mission
                </h4>

                <p className="mb-0">
                  To make technology shopping simple,
                  accessible, and convenient by bringing
                  useful products together in one place.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="about-purpose-card h-100">
                <div className="about-purpose-icon">
                  <ShoppingBag size={28} />
                </div>

                <h4 className="fw-bold">
                  Our Vision
                </h4>

                <p className="mb-0">
                  To become a trusted online shopping
                  destination where customers can easily
                  discover products that fit their
                  everyday needs.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Why Choose MyStore */}
      <section className="about-benefits-section section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="about-label">
              WHY CHOOSE US
            </span>

            <h2 className="fw-bold">
              Why Choose MyStore?
            </h2>

            <p className="text-secondary">
              We aim to make your shopping experience
              simple and enjoyable.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="about-benefit-card h-100">
                <BadgeCheck size={32} />

                <h5 className="fw-bold">
                  Quality Products
                </h5>

                <p className="mb-0">
                  Useful and carefully selected
                  technology products.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="about-benefit-card h-100">
                <ShoppingBag size={32} />

                <h5 className="fw-bold">
                  Easy Shopping
                </h5>

                <p className="mb-0">
                  A simple and convenient online
                  shopping experience.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="about-benefit-card h-100">
                <Wallet size={32} />

                <h5 className="fw-bold">
                  Affordable Choices
                </h5>

                <p className="mb-0">
                  A variety of products to suit
                  different preferences and budgets.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <div className="about-benefit-card h-100">
                <Headset size={32} />

                <h5 className="fw-bold">
                  Customer Support
                </h5>

                <p className="mb-0">
                  We aim to make your shopping
                  experience smooth and helpful.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-content text-center">
            <h2 className="fw-bold">
              Find What You Need at MyStore
            </h2>

            <p>
              Explore our collection of technology products
              and discover something useful for your
              everyday life.
            </p>

            <Link
              to="/products"
              className="btn btn-light"
            >
              Browse Our Products
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
