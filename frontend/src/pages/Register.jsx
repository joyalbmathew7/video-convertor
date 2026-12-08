
import { useState } from "react";
import "./Register.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  `http://${window.location.hostname}:8000/api/v1`;

function Register({ onLoginClick, onGuestClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/register/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const message = Object.values(data)
          .flat()
          .join(" ");

        alert(message || "Registration failed");
        return;
      }

      alert("Registration successful. Please log in.");
      onLoginClick();
    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to connect to backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      <h1>Create Account</h1>

      <form
        className="register-form"
        onSubmit={handleRegister}
      >
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          aria-label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Account..." : "Register"}
        </button>
      </form>

      <hr className="register-divider" />

      <button
        type="button"
        className="register-secondary"
        onClick={onLoginClick}
      >
        Already have an account? Login
      </button>

      <button
        type="button"
        className="register-guest"
        onClick={onGuestClick}
      >
        Continue as Guest
      </button>
    </div>
  );
}

export default Register;
