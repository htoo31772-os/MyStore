
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  // Form data
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear the changed field's error
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password
    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Frontend demo only: no authentication
    navigate("/");
  };

  return (
    <main className="login-page">
      <div className="login-container">

        {/* Left Brand Panel */}
        <section className="login-brand">
          <div className="login-brand-content">
            <h1>MyStore</h1>

            <div className="login-illustration">
              <img
                src="/images/register-illustration.png"
                alt="MyStore shopping illustration"
              />
            </div>

            <h2>Shop Smarter, Live Better.</h2>
            <p>Discover products you'll love.</p>
          </div>
        </section>

        {/* Right Login Form */}
        <section className="login-form-section">
          <div className="login-form-content">

            <div className="login-heading">
              <h2>Welcome Back</h2>
              <p>Login to your MyStore account.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`form-control ${
                    errors.email ? "is-invalid" : ""
                  }`}
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <div className="invalid-feedback">
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.password && (
                  <div className="text-danger small mt-1">
                    {errors.password}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn login-submit-btn w-100"
              >
                Login
              </button>

            </form>

            <div className="login-register-link">
              <p>
                Don't have an account?{" "}
                <Link to="/register">Register</Link>
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}

export default Login;
