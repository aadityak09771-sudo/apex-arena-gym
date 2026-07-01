import React, { useState } from 'react';
import { X, Lock, User, Scale, Target } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [currentWeight, setCurrentWeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name || !password) {
      setError('Please fill in name and password.');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('gym_app_users') || '[]');

    if (isLogin) {
      // Login flow
      const user = storedUsers.find(u => u.name.toLowerCase() === name.toLowerCase() && u.password === password);
      if (user) {
        localStorage.setItem('gym_app_currentUser', JSON.stringify(user));
        onLoginSuccess(user);
        onClose();
      } else {
        setError('Invalid name or password.');
      }
    } else {
      // Signup flow
      if (!currentWeight || !goalWeight) {
        setError('Please enter your current and goal weights.');
        return;
      }

      const userExists = storedUsers.some(u => u.name.toLowerCase() === name.toLowerCase());
      if (userExists) {
        setError('Username already exists.');
        return;
      }

      const newUser = {
        name,
        password,
        currentWeight: parseFloat(currentWeight),
        goalWeight: parseFloat(goalWeight),
        history: [{ date: new Date().toLocaleDateString(), weight: parseFloat(currentWeight) }],
        loggedMacros: [],
        completedWorkouts: {}
      };

      storedUsers.push(newUser);
      localStorage.setItem('gym_app_users', JSON.stringify(storedUsers));
      localStorage.setItem('gym_app_currentUser', JSON.stringify(newUser));
      onLoginSuccess(newUser);
      onClose();
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-modal bg-glassmorphism">
        <button className="auth-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="auth-tabs">
          <button 
            className={`auth-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(true); setError(''); }}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(false); setError(''); }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}

          <div className="form-group">
            <label><User size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Username</label>
            <input 
              type="text" 
              required 
              placeholder="Enter your username" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label><Lock size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Password</label>
            <input 
              type="password" 
              required 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {!isLogin && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label><Scale size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  required 
                  placeholder="e.g. 75" 
                  value={currentWeight}
                  onChange={(e) => setCurrentWeight(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label><Target size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Goal (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  required 
                  placeholder="e.g. 70" 
                  value={goalWeight}
                  onChange={(e) => setGoalWeight(e.target.value)}
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {isLogin ? 'Log In' : 'Register & Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
