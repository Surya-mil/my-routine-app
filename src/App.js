import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (loading) return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
      fontFamily: 'Georgia, serif', gap: 16,
    }}>
      <div style={{ fontSize: 40 }}>✨</div>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Loading...</div>
    </div>
  );

  return session ? <Dashboard session={session} /> : <Auth />;
}
