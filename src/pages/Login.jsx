import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Loader2, BookOpen, GraduationCap, School, Backpack, Pencil } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const success = login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid credentials. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      {/* Animated SVG Background */}
      <div className="animated-bg">
        {/* Subtle glowing orbs for lighting */}
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>

        {/* Floating School Icons */}
        <div className="floating-icon icon-1" style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }}>
          <School size={200} />
        </div>
        <div className="floating-icon icon-2" style={{ transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -30}px)` }}>
          <GraduationCap size={160} />
        </div>
        <div className="floating-icon icon-3" style={{ transform: `translate(${mousePos.x * 15}px, ${mousePos.y * -15}px)` }}>
          <BookOpen size={140} />
        </div>
        <div className="floating-icon icon-4" style={{ transform: `translate(${mousePos.x * -10}px, ${mousePos.y * 25}px)` }}>
          <Backpack size={120} />
        </div>
        <div className="floating-icon icon-5" style={{ transform: `translate(${mousePos.x * 35}px, ${mousePos.y * -5}px)` }}>
          <Pencil size={100} />
        </div>
      </div>

      <div className="login-glass-card">
        <div className="login-card-inner">
          <div className="school-brand-login">
            <div className="logo-container">
              <svg className="school-logo-glow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="currentColor"/>
                <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="currentColor"/>
              </svg>
            </div>
            <h2>SchoolSync</h2>
          </div>

          <div className="login-header">
            <h3>Welcome Back</h3>
            <p>Sign in to the administrative portal</p>
          </div>

          {error && <div className="error-message shake">{error}</div>}

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group-modern">
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                />
                <span className="input-border"></span>
              </div>
            </div>

            <div className="input-group-modern">
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
                <span className="input-border"></span>
              </div>
            </div>

            <div className="form-options-modern">
              <label className="checkbox-modern">
                <input type="checkbox" />
                <div className="checkbox-box"></div>
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-link">Recover account</a>
            </div>

            <button type="submit" className="login-btn-modern" disabled={isLoading}>
              {isLoading ? (
                <Loader2 size={24} className="spinner" />
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>
          
          <div className="login-footer">
            <p>Secure connection established</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
