import React, { useState, useEffect } from 'react';
import { Lock, X, Star, User } from 'lucide-react';
import { useAuth, type UserRole } from '../context/AuthContext';
import './LoginModal.css';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { user, isAdmin, login, loginAs, logout } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const ok = await login(username, password);
      if (ok) {
        setUsername('');
        setPassword('');
        onClose();
      } else {
        setErrorMsg('Credenciales incorrectas. Verifica tu usuario y contraseña.');
      }
    } catch {
      setErrorMsg('Error al conectar con el servicio de autenticación.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickLogin = (role: UserRole) => {
    loginAs(role);
    onClose();
  };

  return (
    <div className="login-modal-overlay" onClick={onClose}>
      <div
        className="login-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        <div className="login-modal-header">
          <div className="login-badge-header">
            <span className="login-icon" style={{ color: 'var(--accent)', display: 'inline-flex' }}>
              <Lock size={22} />
            </span>
            <div>
              <h3 id="login-modal-title">Acceso al Sistema</h3>
              <p>Ministerio Multimedia • ICJ Santa Ana</p>
            </div>
          </div>
          <button
            type="button"
            className="login-close-btn"
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            <X size={18} />
          </button>
        </div>

        {/* Estado actual de la sesión */}
        <div className="current-session-bar">
          <div>
            <span className="session-label">Modo activo:</span>
            <strong>{user?.name || 'Visitante'}</strong>
          </div>
          <span
            className={`role-pill ${isAdmin ? 'admin' : 'user'}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            {isAdmin ? <><Star size={14} /> Administrador (Modificar)</> : <><User size={14} /> Usuario Normal (Solo Navegar)</>}
          </span>
        </div>

        {/* Descripción de roles */}
        <div className="roles-explanation-box">
          <div className="role-exp-item">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <User size={14} /> Modo Usuario (Solo Navegar):
            </strong>
            <p>Navega libremente, consulta la programación, encargados y el repertorio de alabanzas.</p>
          </div>
          <div className="role-exp-item">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Star size={14} /> Modo Administrador (Modificar):
            </strong>
            <p>Sube o reemplaza archivos Excel de programación, gestiona encargados y modifica alabanzas.</p>
          </div>
        </div>

        {/* Acceso rápido solo para modo visitante */}
        <div className="quick-access-section">
          <div className="quick-buttons-row">
            <button
              type="button"
              className="btn-quick-role user"
              onClick={() => handleQuickLogin('user')}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <User size={16} />
              Continuar como Usuario (Solo Navegar)
            </button>
          </div>
        </div>

        {/* Formulario de acceso para Administrador o cuenta registrada */}
        <form onSubmit={handleSubmit} className="login-form">
          <div style={{ textAlign: 'center', margin: '14px 0 8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Acceso Administrador (requiere contraseña):
          </div>

          {errorMsg && <div className="login-error-alert">{errorMsg}</div>}

          <div className="form-group">
            <label htmlFor="login-username">Usuario o Correo</label>
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              required
              placeholder="Usuario o correo"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
              {isSubmitting ? 'Verificando...' : 'Iniciar Sesión'}
            </button>
          </div>
        </form>

        {isAdmin && (
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => { logout(); onClose(); }}
              className="btn-logout-link"
            >
              Cambiar a modo solo navegación
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
