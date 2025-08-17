import { useState } from 'react';
import LoginForm from './components/LoginForm';
import SignUpForm from './components/SignUpForm';
import Home from './components/Home';

function App() {
  const [mode, setMode] = useState<'login' | 'signup' | 'home'>('login');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  if (mode === 'home' && user) {
    return <Home user={user} onLogout={() => { setUser(null); setMode('login'); }} />;
  }

  if (mode === 'login') {
    return (
      <LoginForm
        onLogin={(u) => { setUser(u); setMode('home'); }}
        onSwitchToSignUp={() => setMode('signup')}
      />
    );
  }

  return <SignUpForm onSwitchToLogin={() => setMode('login')} />;
}

export default App;