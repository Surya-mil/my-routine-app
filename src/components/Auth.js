import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Auth() {
  const [mode, setMode]       = useState('login'); // 'login' | 'signup' | 'reset'
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [name, setName]       = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError]     = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);

    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) { setError(error.message); }
      else {
        // Save name to profile
        if (data.user) {
          await supabase.from('profiles').update({ name }).eq('id', data.user.id);
        }
        setMessage('Account created! Check your email to confirm.');
      }
    } else if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError('Invalid email or password.');
    } else if (mode === 'reset') {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) setError(error.message);
      else setMessage('Password reset email sent!');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Georgia, serif', padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>✨</div>
          <div style={{ color: '#fff', fontSize: 26, fontWeight: 'bold' }}>My Routine</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 4 }}>
            Your personal life organizer
          </div>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <div style={{ fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 20 }}>
            {mode === 'login'  && 'Welcome back'}
            {mode === 'signup' && 'Create your account'}
            {mode === 'reset'  && 'Reset password'}
          </div>

          {error   && <div style={{ background: '#FFF0F0', border: '1px solid #FFCDD2', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#c62828', marginBottom: 14 }}>{error}</div>}
          {message && <div style={{ background: '#EBF7F1', border: '1px solid #A5D6A7', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#1B6B3A', marginBottom: 14 }}>{message}</div>}

          {mode === 'signup' && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 5 }}>Your name</div>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Joyce"
                style={{ width: '100%', padding: '11px 14px', borderRadius: 12, border: '1.5px solid #eee', fontSize: 14, boxSizing: 'border-box', outline: 'none' }} />
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: '#888', marginBottom: 5 }}>Email</div>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
              style={{ width: '100%', padding: '11px 14px', borderRadius: 12, border: '1.5px solid #eee', fontSize: 14, boxSizing: 'border-box', outline: 'none' }} />
          </div>

          {mode !== 'reset' && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 5 }}>Password</div>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                style={{ width: '100%', padding: '11px 14px', borderRadius: 12, border: '1.5px solid #eee', fontSize: 14, boxSizing: 'border-box', outline: 'none' }} />
            </div>
          )}

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', padding: '13px', borderRadius: 14, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            background: loading ? '#ccc' : 'linear-gradient(135deg, #F4845F, #E91E8C)',
            color: '#fff', fontSize: 15, fontWeight: 'bold',
          }}>
            {loading ? 'Loading...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Email'}
          </button>

          {/* Mode switchers */}
          <div style={{ marginTop: 18, textAlign: 'center', fontSize: 13, color: '#888' }}>
            {mode === 'login' && <>
              <span>Don't have an account? </span>
              <button onClick={() => setMode('signup')} style={{ background: 'none', border: 'none', color: '#F4845F', cursor: 'pointer', fontWeight: 'bold', fontSize: 13 }}>Sign up</button>
              <br /><br />
              <button onClick={() => setMode('reset')} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: 12 }}>Forgot password?</button>
            </>}
            {mode === 'signup' && <>
              <span>Already have an account? </span>
              <button onClick={() => setMode('login')} style={{ background: 'none', border: 'none', color: '#F4845F', cursor: 'pointer', fontWeight: 'bold', fontSize: 13 }}>Sign in</button>
            </>}
            {mode === 'reset' && <>
              <button onClick={() => setMode('login')} style={{ background: 'none', border: 'none', color: '#F4845F', cursor: 'pointer', fontWeight: 'bold', fontSize: 13 }}>Back to sign in</button>
            </>}
          </div>
        </div>
      </div>
    </div>
  );
}
