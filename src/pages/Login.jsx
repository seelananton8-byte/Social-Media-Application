import { useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { login } from "../store/store";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Camera } from "lucide-react";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login());
    toast.success("Welcome back!");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Camera size={34} />
          <h1>Connectly</h1>
        </div>

        <p className="auth-subtitle">
          Connect with friends and share your moments.
        </p>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="auth-field">
            <label>Email or Username</label>
            <input
              type="text"
              placeholder="Enter your email or username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="auth-password">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="auth-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="auth-submit">
            Log In
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-register">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>

      <p className="auth-footer">
        © 2026 Connectly. Share your world.
      </p>
    </div>
  );
}

export default Login;