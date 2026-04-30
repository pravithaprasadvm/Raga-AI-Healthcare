import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Activity, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import styles from './Login.module.css';

export default function Login() {
  const [email, setEmail] = useState('demo@raaga.ai');
  const [password, setPassword] = useState('raaga2026');
  const { login, user, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    await login(email, password);
  };

  return (
    <div 
      className={styles.loginContainer} 
      style={{ backgroundImage: `url('/login-bg.png')` }}
    >
      <div className={`glass-panel animate-fade-in ${styles.loginBox}`}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <Activity size={48} color="var(--primary)" strokeWidth={1.5} />
          </div>
          <h1 className={`${styles.title} gradient-text`}>Raaga Health OS</h1>
          <p className={styles.subtitle}>Secure Clinical Authentication Portal</p>
        </div>

        {error && (
          <div className={`${styles.errorBox} animate-fade-in`}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Clinical Email</label>
            <div className={styles.inputWrapper}>
              <Mail className={styles.inputIcon} size={18} />
              <input 
                type="email" 
                className={styles.input}
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="dr.smith@hospital.org"
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Access Key</label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.inputIcon} size={18} />
              <input 
                type="password" 
                className={styles.input}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? (
              <Activity size={20} className="animate-spin" />
            ) : (
              <>
                <LogIn size={20} />
                <span>Authenticate</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
