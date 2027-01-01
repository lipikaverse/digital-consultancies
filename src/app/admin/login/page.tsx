"use client";

import { useEffect, useRef, useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Fingerprint,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [shake, setShake] = useState(false);
  const [error, setError] = useState("");

  const failureTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (failureTimer.current) clearTimeout(failureTimer.current);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    };
  }, []);

  function triggerFailure() {
    setShake(true);
    setFailed(true);
    setShowPassword(false);
    setPassword("");
    setError("");

    if (shakeTimer.current) clearTimeout(shakeTimer.current);
    if (failureTimer.current) clearTimeout(failureTimer.current);

    shakeTimer.current = setTimeout(() => {
      setShake(false);
    }, 550);

    failureTimer.current = setTimeout(() => {
      setFailed(false);
    }, 2000);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading || failed) return;

    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.error || !result?.ok) {
        triggerFailure();
        return;
      }

      const session = await getSession();
      const role = (session?.user as { role?: string } | undefined)?.role;

      if (role === "TEAM_MEMBER") {
        router.push("/team/dashboard");
      } else {
        router.push("/admin/dashboard");
      }

      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      {/* Background atmosphere */}
      <div className="ambient ambient-violet" />
      <div className="ambient ambient-blue" />
      <div className="ambient ambient-purple" />
      <div className="grid-overlay" />
      <div className="noise-overlay" />

      <div className="page-content">
        {/* Brand */}
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} strokeWidth={1.8} />
          </div>
          <div className="brand-name">
            <span>Digital</span>
            <span className="brand-gradient">Consultancies</span>
          </div>
        </div>

        <div className="brand-caption">
          <span className="caption-line" />
          BUSINESS MANAGEMENT PORTAL
          <span className="caption-line" />
        </div>

        {/* Login Card */}
        <section className={`glass-card ${shake ? "shake" : ""}`}>
          <div className="card-glow" />

          <div className="card-content">
            <div className="secure-label">
              <span className="secure-dot" />
              <ShieldCheck size={13} />
              SECURE ADMINISTRATOR ACCESS
            </div>

            <div className="heading-section">
              <div className="heading-icon">
                <Fingerprint size={27} strokeWidth={1.6} />
              </div>

              <h1>Welcome back<span>.</span></h1>

              <p>
                Your workspace is waiting.
                <br />
                Sign in to manage your business.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <div className="input-wrap">
                  <Mail className="input-icon" size={18} />
                  <input
                    id="email"
                    type="email"
                    autoComplete="username"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                  <span className="input-focus-line" />
                </div>
              </div>

              {/* Password / Failure */}
              <div className="password-area">
                {!failed ? (
                  <div className="form-group password-enter">
                    <label htmlFor="password">PASSWORD</label>

                    <div className="input-wrap">
                      <LockKeyhole className="input-icon" size={18} />

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                      />

                      <button
                        type="button"
                        className="eye-button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                      <span className="input-focus-line" />
                    </div>
                  </div>
                ) : (
                  <div className="failure-message" role="alert">
                    <div className="failure-emoji">🙈</div>
                    <div className="failure-title">You Failed!</div>
                    <p>Main fail ho chuka hoon.</p>
                    <p>Dobara try karo!</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-button"
                disabled={loading || failed}
              >
                <span>
                  {loading ? "Authenticating..." : "Login"}
                </span>
                {!loading && <ArrowRight size={19} />}
                {loading && <span className="button-spinner" />}
              </button>
            </form>

            <div className="card-divider">
              <span />
              <span className="divider-text">YOUR BUSINESS, YOUR CONTROL</span>
              <span />
            </div>

            <div className="security-note">
              <ShieldCheck size={17} />
              <p>
                Protected with secure authentication
                <span>Your account permissions remain in control.</span>
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="page-footer">
          <span>© 2027 Digital Consultancies</span>
          <span className="footer-separator">·</span>
          <span>Built for better business.</span>
        </footer>
      </div>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        .login-page {
          position: relative;
          min-height: 100vh;
          min-height: 100svh;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 20px;
          background: #080a18;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          isolation: isolate;
        }

        .ambient {
          position: absolute;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(100px);
          z-index: -2;
          animation: floatOrb 12s ease-in-out infinite alternate;
        }

        .ambient-violet {
          width: 480px;
          height: 480px;
          top: -180px;
          left: -100px;
          background: rgba(119, 56, 255, 0.38);
        }

        .ambient-blue {
          width: 520px;
          height: 520px;
          right: -150px;
          bottom: -180px;
          background: rgba(26, 107, 255, 0.3);
          animation-delay: -4s;
        }

        .ambient-purple {
          width: 340px;
          height: 340px;
          left: 48%;
          top: 38%;
          background: rgba(133, 67, 231, 0.17);
          animation-delay: -7s;
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background-image: linear-gradient(
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px
            );
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .noise-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: -1;
          opacity: 0.12;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E");
        }

        .page-content {
          width: 100%;
          max-width: 440px;
          display: flex;
          align-items: center;
          flex-direction: column;
          animation: pageEntrance 0.85s cubic-bezier(.2,.8,.2,1) both;
        }

        .brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .brand-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(184, 151, 255, 0.4);
          border-radius: 13px;
          color: #d8c4ff;
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 0.3),
            rgba(59, 130, 246, 0.2)
          );
          box-shadow: 0 0 25px rgba(139, 92, 246, 0.22);
        }

        .brand-name {
          display: flex;
          flex-direction: column;
          font-size: 17px;
          line-height: 1.18;
          font-weight: 750;
          letter-spacing: -0.5px;
          color: #fff;
        }

        .brand-gradient {
          background: linear-gradient(100deg, #c4a5ff, #80baff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .brand-caption {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
          color: #999bb6;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2.8px;
        }

        .caption-line {
          width: 25px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #7770aa);
        }

        .caption-line:last-child {
          transform: rotate(180deg);
        }

        .glass-card {
          position: relative;
          width: 100%;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 25px;
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.105),
            rgba(255, 255, 255, 0.035)
          );
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          box-shadow:
            0 35px 100px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.13),
            0 0 55px rgba(112, 73, 222, 0.08);
        }

        .card-glow {
          position: absolute;
          width: 280px;
          height: 180px;
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #8b5cf6;
          filter: blur(90px);
          opacity: 0.45;
          pointer-events: none;
        }

        .card-content {
          position: relative;
          z-index: 1;
          padding: 38px 38px 30px;
        }

        .secure-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid rgba(167, 139, 250, 0.2);
          border-radius: 30px;
          background: rgba(139, 92, 246, 0.09);
          color: #c5b3fa;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.4px;
        }

        .secure-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #a78bfa;
          box-shadow: 0 0 10px #a78bfa;
        }

        .heading-section {
          margin-top: 28px;
          margin-bottom: 32px;
        }

        .heading-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          margin-bottom: 20px;
          border: 1px solid rgba(167, 139, 250, 0.22);
          border-radius: 15px;
          color: #c4a5ff;
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 0.2),
            rgba(59, 130, 246, 0.13)
          );
        }

        .heading-section h1 {
          margin: 0;
          color: #fff;
          font-size: clamp(32px, 7vw, 39px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -1.7px;
        }

        .heading-section h1 span {
          color: #a78bfa;
        }

        .heading-section p {
          margin: 12px 0 0;
          color: #a5a6bd;
          font-size: 13px;
          line-height: 1.8;
        }

        .form-group {
          margin-bottom: 22px;
        }

        .form-group label {
          display: block;
          margin-bottom: 10px;
          color: #c5c4d7;
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 1.6px;
        }

        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
          height: 55px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 12px;
          background: rgba(5, 8, 24, 0.38);
          transition: border-color 0.25s, box-shadow 0.25s,
            background 0.25s;
        }

        .input-wrap:focus-within {
          border-color: rgba(167, 139, 250, 0.75);
          background: rgba(10, 12, 32, 0.72);
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1),
            0 0 24px rgba(139, 92, 246, 0.1);
        }

        .input-icon {
          flex-shrink: 0;
          margin-left: 17px;
          color: #8583a5;
          transition: color 0.2s;
        }

        .input-wrap:focus-within .input-icon {
          color: #bba4ff;
        }

        .input-wrap input {
          width: 100%;
          height: 100%;
          min-width: 0;
          padding: 0 14px;
          border: 0;
          outline: none;
          background: transparent;
          color: #fff;
          font-size: 13px;
          font-family: inherit;
        }

        .input-wrap input::placeholder {
          color: #666780;
        }

        .eye-button {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          margin-right: 14px;
          padding: 5px;
          border: 0;
          background: transparent;
          color: #81819f;
          cursor: pointer;
          transition: color 0.2s;
        }

        .eye-button:hover {
          color: #c4a5ff;
        }

        .login-button {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          height: 56px;
          margin-top: 30px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          background: linear-gradient(105deg, #7847e8, #6656f5 50%, #3588f4);
          color: #fff;
          font-family: inherit;
          font-size: 14px;
          font-weight: 750;
          letter-spacing: 0.3px;
          cursor: pointer;
          box-shadow: 0 9px 28px rgba(100, 75, 230, 0.28);
          transition: transform 0.25s, box-shadow 0.25s, filter 0.25s;
        }

        .login-button::before {
          position: absolute;
          inset: 0;
          content: "";
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.22),
            transparent 75%
          );
          transform: translateX(-110%);
          transition: transform 0.65s;
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.1);
          box-shadow: 0 12px 36px rgba(110, 82, 255, 0.48);
        }

        .login-button:hover:not(:disabled)::before {
          transform: translateX(110%);
        }

        .login-button:disabled {
          cursor: not-allowed;
          opacity: 0.65;
        }

        .button-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        .card-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 29px 0 23px;
        }

        .card-divider > span:first-child,
        .card-divider > span:last-child {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
        }

        .divider-text {
          color: #767792;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1.5px;
          white-space: nowrap;
        }

        .security-note {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          color: #a995ed;
        }

        .security-note p {
          margin: 0;
          color: #c3c1d5;
          font-size: 11px;
          font-weight: 650;
          line-height: 1.5;
        }

        .security-note p span {
          display: block;
          margin-top: 3px;
          color: #85859f;
          font-size: 10px;
          font-weight: 400;
        }

        .failure-message {
          display: flex;
          min-height: 97px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 12px;
          border: 1px solid rgba(248, 113, 113, 0.24);
          border-radius: 13px;
          background: rgba(127, 29, 29, 0.16);
          text-align: center;
          animation: failureEntrance 0.25s ease both;
        }

        .failure-emoji {
          margin-bottom: 3px;
          font-size: 20px;
        }

        .failure-title {
          color: #fda4af;
          font-size: 16px;
          font-weight: 800;
        }

        .failure-message p {
          margin: 3px 0 0;
          color: #e6b4c0;
          font-size: 11px;
        }

        .password-enter {
          animation: passwordEntrance 0.25s ease both;
        }

        .error-message {
          padding: 12px 14px;
          border: 1px solid rgba(248, 113, 113, 0.25);
          border-radius: 10px;
          background: rgba(127, 29, 29, 0.18);
          color: #fda4af;
          font-size: 12px;
          line-height: 1.6;
        }

        .page-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 27px;
          color: #73758f;
          font-size: 10px;
          letter-spacing: 0.3px;
          text-align: center;
        }

        .footer-separator {
          color: #9b8acb;
        }

        .shake {
          animation: cardShake 0.5s ease;
        }

        @keyframes pageEntrance {
          from {
            opacity: 0;
            transform: translateY(25px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes floatOrb {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(35px, 30px, 0) scale(1.13);
          }
        }

        @keyframes cardShake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-9px); }
          30% { transform: translateX(8px); }
          45% { transform: translateX(-7px); }
          60% { transform: translateX(6px); }
          75% { transform: translateX(-3px); }
        }

        @keyframes failureEntrance {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes passwordEntrance {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .login-page {
            padding: 28px 15px;
          }

          .card-content {
            padding: 29px 22px 25px;
          }

          .brand-caption {
            margin-bottom: 23px;
            font-size: 8px;
            letter-spacing: 2px;
          }

          .page-footer {
            flex-wrap: wrap;
            font-size: 9px;
          }

          .ambient-violet {
            left: -220px;
          }

          .ambient-blue {
            right: -250px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .page-content,
          .ambient,
          .shake,
          .failure-message,
          .password-enter {
            animation: none !important;
          }

          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
