import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Mail, ArrowLeft } from "lucide-react";
import "../styles/forgot-password.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="auth-page forgot-password-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Camera size={34} />
          <h1>connectly</h1>
        </div>

        {!submitted ? (
          <>
            <h2>Forgot Password?</h2>
            <p>
              Enter your registered email address. We'll help you
              reset your password.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <Mail size={19} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="auth-button">
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="success-message">
            <h2>Check Your Email!</h2>
            <p>
              If an account exists for {email}, password reset
              instructions will be sent.
            </p>
          </div>
        )}

        <Link to="/login" className="back-to-login">
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </div>
    </div>
  );
}