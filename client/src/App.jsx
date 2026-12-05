import { useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Services from './pages/Services';
import Contact from './pages/Contact';
import AuthForm from './pages/AuthForm';
import { apiRequest } from './api';
import './App.css';

const SESSION_KEY = 'portfolio-session';

function readSession() {
  try {
    const savedSession = sessionStorage.getItem(SESSION_KEY);
    return savedSession ? JSON.parse(savedSession) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [session, setSession] = useState(readSession);
  const [signOutError, setSignOutError] = useState('');
  const [isSigningOut, setIsSigningOut] = useState(false);

  function handleSignIn(newSession) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    setSession(newSession);
    setSignOutError('');
  }

  async function handleSignOut() {
    setIsSigningOut(true);
    setSignOutError('');

    try {
      await apiRequest('/auth/signout');
    } catch (error) {
      setSignOutError(`The backend sign-out request failed. ${error.message}`);
    } finally {
      sessionStorage.removeItem(SESSION_KEY);
      setSession(null);
      setIsSigningOut(false);
    }
  }

  return (
    <BrowserRouter>
      <nav aria-label="Main navigation">
        <NavLink to="/" end className="site-logo" aria-label="Portfolio home">
          P
        </NavLink>

        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About Me</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/education">Education</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/contact">Contact Me</NavLink></li>

          {session ? (
            <>
              <li>{session.user.name} ({session.user.role})</li>
              <li>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                >
                  {isSigningOut ? 'Signing out…' : 'Sign Out'}
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/signin">Sign In</NavLink></li>
              <li><NavLink to="/signup">Sign Up</NavLink></li>
            </>
          )}
        </ul>
      </nav>

      <main>
        {signOutError && <p role="alert">{signOutError}</p>}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects session={session} />} />
          <Route path="/education" element={<Education session={session} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact session={session} />} />
          <Route
            path="/signin"
            element={<AuthForm key="signin" mode="signin" onSignIn={handleSignIn} />}
          />
          <Route
            path="/signup"
            element={<AuthForm key="signup" mode="signup" />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}