import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function RegisterForm() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");

    try {

      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful!");

      navigate("/");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }

  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-header">

          <h1>Restaurant Reservation</h1>

          <p>
            Create your account to reserve tables online.
          </p>

        </div>

        <form onSubmit={handleRegister}>

          <div className="form-group">

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

          </div>

          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>

          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          {error && (

            <p className="error-message">
              {error}
            </p>

          )}

          <button
            type="submit"
            className="primary-btn"
          >
            Create Account
          </button>

        </form>

        <p className="link-text">

          Already have an account?

          <Link to="/">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default RegisterForm;