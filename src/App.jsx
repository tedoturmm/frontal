import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import UpdateNotification from './components/UpdateNotification';
import ContextMenu from './components/ContextMenu';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  const handleLogout = () => {
    setToken(null);
    setView('login');
  };

  if (!token) {
    return (
      <div className="app">
        <ContextMenu />
        {view === 'login' ? (
          <Login setToken={setToken} switchToRegister={() => setView('register')} />
        ) : (
          <Register setToken={setToken} switchToLogin={() => setView('login')} />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <ContextMenu />
      <UpdateNotification />
      <Dashboard token={token} onLogout={handleLogout} />
    </div>
  );
}

export default App;
