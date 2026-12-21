import { useState, type FormEvent } from "react";
import { ArrowUpRight, Bell, Compass, Eye, EyeOff, Flame, Film, History, LockKeyhole, LogOut, Mail, Menu, MoreHorizontal, Play, Search, Shield, ThumbsUp, UserRound } from "lucide-react";

type Mode = "signin" | "signup";

export default function App() {
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [notice, setNotice] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isSignup = mode === "signup";

  function changeMode(next: Mode) { setMode(next); setNotice(""); }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthenticated(true);
  }

  if (authenticated) {
    const navItems = [{ label: "Home", icon: Compass }, { label: "Categories", icon: Flame }, { label: "Library", icon: Film }];
    const videos = [
      { title: "The case for independent media", creator: "Open Signal", views: "128K views", age: "2 days ago", duration: "18:42", tag: "COMMENTARY", art: "art-one" },
      { title: "Inside the world of open source", creator: "Field Notes", views: "84K views", age: "5 hours ago", duration: "24:16", tag: "TECHNOLOGY", art: "art-two" },
      { title: "What happens when creators own the platform?", creator: "The Long View", views: "52K views", age: "1 day ago", duration: "31:08", tag: "CULTURE", art: "art-three" },
      { title: "A different perspective on the news", creator: "Signal Report", views: "210K views", age: "3 days ago", duration: "12:54", tag: "NEWS", art: "art-four" }
    ];
    return (
      <main className="platform-shell">
        <aside className="platform-sidebar">
          <button className="platform-brand" onClick={() => setActiveNav("Home")}><span className="platform-brand-mark"><Play size={14} fill="currentColor" /></span><span>CFS<span className="brand-dot">.</span></span></button>
          <div className="sidebar-label">MENU</div>
          <nav className="side-nav">{navItems.map(({label,icon:Icon}) => <button key={label} className={activeNav===label ? "selected" : ""} onClick={() => setActiveNav(label)}><Icon size={17}/>{label}</button>)}</nav>
          <div className="sidebar-divider"/>
          <div className="sidebar-label">YOUR SPACE</div>
          <button className="side-link" onClick={() => setActiveNav("Your videos")}><Film size={17}/> Your videos</button>
          <button className="side-link" onClick={() => setActiveNav("Library")}><Film size={17}/> Watch later</button>
          <div className="sidebar-bottom"><div className="sidebar-status"><span/> DEMO ENVIRONMENT</div><button className="logout-button" onClick={() => {setAuthenticated(false);setNotice("");}}><LogOut size={16}/> Sign out</button></div>
        </aside>
        {mobileMenuOpen && <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <nav className="mobile-drawer" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading"><span>CFS<span className="brand-dot">.</span></span><button aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>×</button></div>
            <div className="sidebar-label">MENU</div>
            {navItems.map(({label,icon:Icon}) => <button key={label} className={activeNav===label ? "selected" : ""} onClick={() => {setActiveNav(label);setMobileMenuOpen(false);}}><Icon size={18}/>{label}</button>)}
            <div className="sidebar-divider"/>
            <div className="sidebar-label">YOUR SPACE</div>
            {["Your videos","History","Watch later"].map((label) => <button key={label} onClick={() => {setActiveNav("Library");setMobileMenuOpen(false);}}>{label==="History" ? <History size={18}/> : <Film size={18}/>} {label}</button>)}
            <button className="drawer-signout" onClick={() => {setAuthenticated(false);setMobileMenuOpen(false);setNotice("");}}><LogOut size={17}/> Sign out</button>
          </nav>
        </div>}
        <section className="platform-main">
          <header className="platform-header">
            <button className="mobile-menu" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}><Menu size={20}/></button>
            <div className="platform-search"><Search size={17}/><input placeholder="Search videos, creators, topics..." /></div>
            <div className="header-actions"><button className="icon-action" aria-label="Notifications"><Bell size={18}/><i/></button><button className="upload-button" onClick={() => setNotice("Video uploads will be enabled when creator tools are connected.")}><span>+</span> Upload</button><button className="avatar-button" aria-label="Account">G</button></div>
          </header>
          <div className="platform-content">
            <div className="welcome-row"><div><div className="section-eyebrow">THE OPEN PLATFORM</div><h1>{activeNav === "Home" ? "Your front row seat." : activeNav + "."}</h1><p>Discover independent voices, new perspectives, and ideas worth your time.</p></div><div className="date-stamp">CFS / 001</div></div>
            {activeNav === "Library" && <section className="library-history"><div className="section-heading"><div><div className="section-eyebrow">YOUR LIBRARY</div><h2>History</h2></div><span className="date-stamp">RECENTLY WATCHED</span></div><div className="video-grid">{videos.map((video,i) => <article className="video-card" key={"history-"+video.title}><button className={"video-art "+video.art} onClick={() => setNotice("Video preview selected. Playback will be added later.")} aria-label={"Play "+video.title}><span className="art-tag">{video.tag}</span><span className="art-play"><Play size={19} fill="currentColor"/></span><span className="video-duration">{video.duration}</span></button><div className="video-details"><div className="creator-avatar">{["O","F","L","S"][i]}</div><div className="video-meta"><h3>{video.title}</h3><p>{video.creator}</p><span>{video.views} · {video.age}</span></div></div></article>)}</div></section>}
            <section className="featured-banner">
              <div className="featured-copy"><span className="featured-kicker"><i/> FEATURED THIS WEEK</span><h2>THE SIGNAL<br/><em>THROUGH THE NOISE.</em></h2><p>Conversations and perspectives from creators who aren't afraid to think independently.</p><button className="featured-play" onClick={() => setNotice("This is a preview. Video playback will be connected in a later build.")}><Play size={15} fill="currentColor"/> Explore featured videos</button></div>
              <div className="featured-visual"><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-core">CFS<span>.</span></div><div className="visual-caption">INDEPENDENT<br/>BY PRINCIPLE</div></div>
              <div className="featured-index">01 <span>/ 04</span></div>
            </section>
            {notice && <div className="platform-notice" role="status">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
            <div className="section-heading"><div><div className="section-eyebrow">HANDPICKED FOR YOU</div><h2>Trending now</h2></div><button className="view-all" onClick={() => setActiveNav("Categories")}>Explore all <ArrowUpRight size={15}/></button></div>
            <div className="video-grid">{videos.map((video,i) => <article className="video-card" key={video.title}><button className={"video-art "+video.art} onClick={() => setNotice("Video preview selected. Playback will be added later.")} aria-label={"Play "+video.title}><span className="art-tag">{video.tag}</span><span className="art-play"><Play size={19} fill="currentColor"/></span><span className="video-duration">{video.duration}</span></button><div className="video-details"><div className="creator-avatar">{["O","F","L","S"][i]}</div><div className="video-meta"><h3>{video.title}</h3><p>{video.creator}</p><span>{video.views} · {video.age}</span></div><button className="more-button" aria-label="More options"><MoreHorizontal size={18}/></button></div></article>)}</div>
            <div className="section-heading lower-heading"><div><div className="section-eyebrow">FIND YOUR NEXT WATCH</div><h2>Explore categories</h2></div></div>
            <div className="category-grid">{[{name:"News & Current Events",code:"01"},{name:"Documentary",code:"02"},{name:"Technology",code:"03"},{name:"Culture & Ideas",code:"04"}].map(item=><button className="category-tile" key={item.code} onClick={() => setActiveNav(item.name)}><span>{item.code}</span><strong>{item.name}</strong><ArrowUpRight size={16}/></button>)}</div>
            <footer className="platform-footer"><span>CFS · CENSORSHIP FREE STREAMING</span><span>INDEPENDENT BY PRINCIPLE.</span></footer>
          </div>
        </section>
        <nav className="mobile-tabbar" aria-label="Primary navigation">
          {[{label:"Home",icon:Compass},{label:"Categories",icon:Flame},{label:"Library",icon:Film}].map(({label,icon:Icon}) => <button key={label} className={activeNav===label ? "active" : ""} onClick={() => setActiveNav(label)}><Icon size={19}/><span>{label}</span></button>)}
        </nav>
      </main>
    );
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
        <div className="mobile-brand"><div className="brand-mark"><Play size={14} fill="currentColor" strokeWidth={1.5} /></div><span className="brand-name">CFS<span>.</span></span><span className="mobile-brand-caption">INDEPENDENT BY PRINCIPLE</span></div>
        <div className="mobile-auth-intro"><div className="overline"><span/> THE OPEN PLATFORM</div><h1>NO PERMISSION<br/>TO <em>THINK.</em></h1><p>Ideas should be heard, challenged, and judged on their merits.</p></div>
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
