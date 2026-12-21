import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Fingerprint,
  LockKeyhole,
  Mail,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";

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

  function changeMode(next: Mode) {
    setMode(next);
    setNotice("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      isSignup
        ? "Your demo account is ready to preview. Real account creation will be connected later."
        : "Demo sign-in complete. Authentication will be connected when the backend is ready."
    );
  }

  function handleForgotPassword() {
    setNotice("Password recovery will be available when account services are connected.");
  }

  return (
    <main className="auth-shell">
      <section className="story-panel" aria-label="About CFS">
        <div className="story-backdrop" />
        <div className="story-grain" />
        <header className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <span className="brand-mark-core"><Play size={16} fill="currentColor" strokeWidth={1.5} /></span>
          </div>
          <span className="brand-name">CFS<span className="brand-period">.</span></span>
          <span className="brand-divider" />
          <span className="brand-long">Censorship Free Streaming</span>
        </header>

        <div className="story-content">
          <div className="eyebrow"><span className="eyebrow-line" /> A different kind of platform</div>
          <h1>Watch freely.<br /><span>Think independently.</span></h1>
          <p className="story-copy">
            A home for open conversations, independent creators, and perspectives from every corner of the world.
          </p>
          <div className="story-points">
            <div className="story-point">
              <span className="point-icon"><Radio size={17} /></span>
              <div><strong>Independent voices</strong><small>Discover creators beyond the mainstream.</small></div>
            </div>
            <div className="story-point">
              <span className="point-icon"><ShieldCheck size={17} /></span>
              <div><strong>Freedom by design</strong><small>Expression is the starting point, not the exception.</small></div>
            </div>
          </div>
        </div>

        <footer className="story-footer">
          <div className="live-indicator"><span /> THE CONVERSATION IS OPEN</div>
          <span className="story-footer-note">A platform for everyone with something to say.</span>
        </footer>
      </section>

      <section className="form-panel">
        <div className="mobile-brand">
          <div className="brand-mark" aria-hidden="true"><span className="brand-mark-core"><Play size={16} fill="currentColor" strokeWidth={1.5} /></span></div>
          <span className="brand-name">CFS<span className="brand-period">.</span></span>
        </div>

        <div className="form-wrap">
          <div className="form-topline">
            <span className="form-kicker"><Sparkles size={13} /> YOUR NEXT PERSPECTIVE STARTS HERE</span>
            <span className="secure-label"><LockKeyhole size={12} /> PRIVATE SESSION</span>
          </div>

          <div className="form-heading">
            <div className="form-symbol"><Fingerprint size={23} strokeWidth={1.6} /></div>
            <h2>{isSignup ? "Make yourself at home." : "Good to have you back."}</h2>
            <p>{isSignup ? "Create an account and join the conversation." : "Sign in to pick up where you left off."}</p>
          </div>

          <div className="mode-switch" role="tablist" aria-label="Account access">
            <button type="button" role="tab" aria-selected={!isSignup} className={!isSignup ? "active" : ""} onClick={() => changeMode("signin")}>Sign in</button>
            <button type="button" role="tab" aria-selected={isSignup} className={isSignup ? "active" : ""} onClick={() => changeMode("signup")}>Create account</button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="field">
                <span className="field-label">Username</span>
                <span className="input-wrap"><UserRound size={17} /><input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Choose a username" autoComplete="username" required minLength={3} /></span>
              </label>
            )}

            <label className="field">
              <span className="field-label">Email address</span>
              <span className="input-wrap"><Mail size={17} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></span>
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <span className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isSignup ? "Create a strong password" : "Enter your password"} autoComplete={isSignup ? "new-password" : "current-password"} required minLength={8} /><button className="visibility-button" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
              {isSignup && <span className="field-hint">Use at least 8 characters.</span>}
            </label>

            {!isSignup && (
              <div className="form-options">
                <label className="remember-option"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span className="custom-check" />Remember me</label>
                <button type="button" className="text-button" onClick={handleForgotPassword}>Forgot password?</button>
              </div>
            )}

            <button className="submit-button" type="submit">
              <span>{isSignup ? "Create your account" : "Sign in to CFS"}</span><ArrowRight size={18} />
            </button>

            {notice && <div className="notice" role="status"><Zap size={15} /><span>{notice}</span></div>}
          </form>

          <div className="form-separator"><span /> <small>BUILT AROUND OPEN EXPRESSION</small> <span /></div>
          <p className="terms-copy">By continuing, you agree to use CFS in accordance with our <a href="#community-guidelines" onClick={(e) => { e.preventDefault(); setNotice("Community principles will be published with the platform launch."); }}>community principles</a> and <a href="#terms" onClick={(e) => { e.preventDefault(); setNotice("Terms of service will be available before public launch."); }}>terms of service</a>.</p>
          <div className="form-bottom"><span>© 2026 CFS</span><span className="bottom-dot" /><span>Built for open expression</span></div>
        </div>
      </section>
    </main>
  );
}