import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthErrorCodes } from "firebase/auth";
import type { FirebaseError } from "firebase/app";
import { loginUser } from "../../services";
import styles from "./Login.module.css";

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

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const registered = Boolean(
    location.state && (location.state as { registered?: boolean }).registered,
  );

  const getLoginErrorMessage = (submitError: unknown) => {
    if (submitError instanceof Error) {
      const firebaseError = submitError as FirebaseError;
      switch (firebaseError.code) {
        case AuthErrorCodes.INVALID_PASSWORD:
          return "Incorrect password. Please try again.";
        case AuthErrorCodes.USER_DELETED:
          return "No account found with that email.";
        case AuthErrorCodes.INVALID_EMAIL:
          return "Please enter a valid email address.";
        case AuthErrorCodes.USER_DISABLED:
          return "This account has been disabled. Contact support if you need help.";
        default:
          return firebaseError.message || "Unable to sign in right now.";
      }
    }

    return "Unable to sign in right now.";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      setIsSubmitting(true);
      setError("");
      await loginUser({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      });
      navigate("/dashboard");
    } catch (submitError) {
      setError(getLoginErrorMessage(submitError));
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
            <h1 className={styles.title}>Welcome back</h1>
            <p className={styles.subtitle}>
              Sign in to continue managing your wallet and finances.
            </p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
              className={styles.input}
              required
            />
          </label>

          <button type="submit" className={styles.submit}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {registered ? (
          <p className={styles.success}>
            Account created. Please sign in with your new credentials.
          </p>
        ) : null}

        {error ? <p className={styles.error}>{error}</p> : null}

        <div className={styles.bottomText}>
          <span>Don’t have an account yet?</span>
          <Link to="/register" className={styles.link}>
            Create one
          </Link>
        </div>
      </section>
    </div>
  );
}
