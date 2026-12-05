import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';

export default function AuthForm({ mode, onSignIn }) {
  const isSignUp = mode === 'signup';
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (isSignUp) {
        await apiRequest('/api/users', {
          method: 'POST',
          body: { name: name.trim(), email: email.trim(), password },
        });

        navigate('/signin', {
          replace: true,
          state: { message: 'Account created. You can now sign in.' },
        });
      } else {
        const session = await apiRequest('/auth/signin', {
          method: 'POST',
          body: { email: email.trim(), password },
        });

        onSignIn(session);
        navigate('/', { replace: true });
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>

      {error ? (
        <p role="alert">{error}</p>
      ) : (
        location.state?.message && <p role="status">{location.state.message}</p>
      )}

      <form onSubmit={handleSubmit}>
        {isSignUp && (
          <div>
            <label htmlFor="auth-name">Name</label>
            <input
              id="auth-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={isSignUp ? 6 : undefined}
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Please wait…' : isSignUp ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      {isSignUp ? (
        <p>Already have an account? <Link to="/signin">Sign in</Link></p>
      ) : (
        <p>Need an account? <Link to="/signup">Sign up</Link></p>
      )}
    </section>
  );
}