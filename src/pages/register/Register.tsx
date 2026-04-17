import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services";
import styles from "./Register.module.css";

const WalletIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="5" width="20" height="14" rx="3" />
    <path d="M16 12h2" />
    <path d="M2 10h20" />
  </svg>
);

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      await registerUser({
        fullName: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password,
      });
      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to create your account right now.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <WalletIcon />
          </div>
          <div>
            <h1 className={styles.title}>Create your account</h1>
            <p className={styles.subtitle}>
              Register now to keep track of your spending and budget in one
              place.
            </p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor="name">
            Full name
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              className={styles.input}
              required
            />
          </label>

          <label className={styles.label} htmlFor="email">
            Email address
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className={styles.input}
              required
            />
          </label>

          <label className={styles.label} htmlFor="password">
            Password
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              className={styles.input}
              required
            />
          </label>

          <label className={styles.label} htmlFor="confirmPassword">
            Confirm password
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Repeat your password"
              className={styles.input}
              required
            />
          </label>

          <button type="submit" className={styles.submit}>
            {isSubmitting ? "Creating..." : "Create account"}
          </button>
        </form>

        {error ? <p className={styles.error}>{error}</p> : null}

        <div className={styles.bottomText}>
          <span>Already have an account?</span>
          <Link to="/login" className={styles.link}>
            Sign in
          </Link>
        </div>
      </section>
    </div>
  );
}
