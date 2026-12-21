import { useState, type FormEvent } from "react";
import { ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail, Play, Shield, UserRound } from "lucide-react";

type Mode = "signin" | "signup";

export default function App() {
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [notice, setNotice] = useState("");
  const isSignup = mode === "signup";

  function changeMode(next: Mode) { setMode(next); setNotice(""); }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(isSignup
      ? "Your demo account is ready to preview. Account services will be connected later."
      : "Demo sign-in complete. Authentication will be connected when the backend is ready.");
  }

  return (
    <main className="auth-shell">
      <section className="statement-panel" aria-label="CFS platform principles">
        <div className="panel-grid" aria-hidden="true" />
        <header className="brand-lockup">
          <div className="brand-mark"><Play size={15} fill="currentColor" strokeWidth={1.5} /></div>
          <span className="brand-name">CFS<span>.</span></span>
          <span className="brand-rule" />
          <span className="brand-descriptor">CENSORSHIP FREE STREAMING</span>
        </header>
        <div className="statement-content">
          <div className="overline"><span /> THE OPEN PLATFORM</div>
          <h1>NO PERMISSION<br />TO <em>THINK.</em></h1>
          <p className="statement-lead">A platform for people who believe ideas should be heard, challenged, and judged on their merits.</p>
          <div className="principle-list">
            <div className="principle"><span className="principle-index">01</span><div><strong>OPEN EXPRESSION</strong><p>Different opinions. Difficult conversations. No ideological gatekeeping.</p></div></div>
            <div className="principle"><span className="principle-index">02</span><div><strong>CREATOR INDEPENDENCE</strong><p>Your work should stand on its own — not on someone else's approval.</p></div></div>
            <div className="principle"><span className="principle-index">03</span><div><strong>RULES WITH PURPOSE</strong><p>Clear limits against exploitation and abuse. Not arbitrary viewpoint control.</p></div></div>
          </div>
        </div>
        <footer className="statement-footer"><span>INDEPENDENT BY PRINCIPLE.</span><span className="footer-status"><i /> PLATFORM IN DEVELOPMENT</span></footer>
      </section>

      <section className="form-panel">
        <div className="mobile-brand"><div className="brand-mark"><Play size={14} fill="currentColor" strokeWidth={1.5} /></div><span className="brand-name">CFS<span>.</span></span></div>
        <div className="form-wrap">
          <div className="form-topline"><span>ACCOUNT ACCESS</span><span className="secure-label"><LockKeyhole size={12} /> SECURE AREA</span></div>
          <div className="form-heading"><div className="heading-rule" /><h2>{isSignup ? "Create your account." : "Sign in."}</h2><p>{isSignup ? "Get access. Add your voice." : "Enter your credentials to continue."}</p></div>
          <div className="mode-switch" role="tablist" aria-label="Account access">
            <button type="button" role="tab" aria-selected={!isSignup} className={!isSignup ? "active" : ""} onClick={() => changeMode("signin")}>SIGN IN</button>
            <button type="button" role="tab" aria-selected={isSignup} className={isSignup ? "active" : ""} onClick={() => changeMode("signup")}>CREATE ACCOUNT</button>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && <label className="field"><span className="field-label">USERNAME</span><span className="input-wrap"><UserRound size={16} /><input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Choose a username" autoComplete="username" required minLength={3} /></span></label>}
            <label className="field"><span className="field-label">EMAIL ADDRESS</span><span className="input-wrap"><Mail size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></span></label>
            <label className="field"><span className="field-label">PASSWORD</span><span className="input-wrap"><LockKeyhole size={16} /><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isSignup ? "Create a password" : "Enter your password"} autoComplete={isSignup ? "new-password" : "current-password"} required minLength={8} /><button className="visibility-button" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span>{isSignup && <span className="field-hint">Minimum 8 characters.</span>}</label>
            {!isSignup && <div className="form-options"><label className="remember-option"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span className="custom-check" />Remember me</label><button type="button" className="text-button" onClick={() => setNotice("Password recovery will be available when account services are connected.")}>Forgot password?</button></div>}
            <button className="submit-button" type="submit"><span>{isSignup ? "CREATE ACCOUNT" : "CONTINUE"}</span><ArrowUpRight size={18} /></button>
            {notice && <div className="notice" role="status"><Shield size={15} /><span>{notice}</span></div>}
          </form>
          <div className="form-separator"><span /> CFS / ACCOUNT <span /></div>
          <p className="terms-copy">By continuing, you agree to the <a href="#principles" onClick={(e) => { e.preventDefault(); setNotice("Community principles will be published with the platform launch."); }}>community principles</a> and <a href="#terms" onClick={(e) => { e.preventDefault(); setNotice("Terms of service will be available before public launch."); }}>terms of service</a>.</p>
          <div className="form-bottom"><span>© 2026 CFS</span><span>ALL RIGHTS RESERVED</span></div>
        </div>
      </section>
    </main>
  );
}
