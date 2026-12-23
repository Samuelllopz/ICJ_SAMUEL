import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Clapperboard, ChevronDown, Star, User, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { areasList } from './AreaSubNav';
import LoginModal from './LoginModal';
import './Navbar.css';

const ALABANZAS_EXTERNAL_URL = import.meta.env.VITE_ALABANZAS_URL as string | undefined;

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin } = useAuth();

  const [areasOpen, setAreasOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Cerrar el menú desplegable al hacer clic fuera o presionar Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAreasOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAreasOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
    setAreasOpen(false);
  };

  const handleOpenLogin = () => {
    handleNavClick();
    setIsLoginModalOpen(true);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <button
            className="navbar-brand"
            onClick={() => { navigate('/'); handleNavClick(); }}
            type="button"
          >
            <Clapperboard size={22} className="brand-icon" style={{ color: 'var(--accent)' }} />
            <span className="brand-text">
              ICJ <span className="brand-accent">Multimedia</span>
            </span>
          </button>

          {/* Enlaces de Navegación */}
          <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
            <NavLink to="/" end onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Inicio
            </NavLink>

            <NavLink to="/encargados" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Encargados
            </NavLink>

            <NavLink to="/programacion" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Programación
            </NavLink>

            {/* Áreas Dropdown */}
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                className={`nav-link dropdown-trigger ${areasOpen ? 'active' : ''}`}
                onClick={() => setAreasOpen(prev => !prev)}
                type="button"
                aria-expanded={areasOpen}
                aria-haspopup="true"
              >
                Áreas Multimedia
                <ChevronDown size={14} className={`chevron ${areasOpen ? 'up' : ''}`} />
              </button>
              <div className={`dropdown-menu ${areasOpen ? 'show' : ''}`}>
                {areasList.map(area => (
                  <NavLink
                    key={area.to}
                    to={area.to}
                    onClick={handleNavClick}
                    className={({ isActive }) => isActive ? 'dropdown-item active' : 'dropdown-item'}
                  >
                    {area.icon}
                    <span>{area.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>

            {ALABANZAS_EXTERNAL_URL ? (
              <a
                href={ALABANZAS_EXTERNAL_URL}
                onClick={handleNavClick}
                className="nav-link"
              >
                Alabanzas
              </a>
            ) : (
              <NavLink to="/alabanzas" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Alabanzas
              </NavLink>
            )}

            <NavLink to="/consejos" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Consejos
            </NavLink>

            <NavLink to="/recursos" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Recursos
            </NavLink>

            <NavLink to="/contacto" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Contacto
            </NavLink>

            <NavLink to="/acerca-de" onClick={handleNavClick} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Acerca de
            </NavLink>
          </nav>

          {/* Controles del lado derecho */}
          <div className="navbar-controls">
            {/* Único botón de acceso / rol */}
            <button
              type="button"
              className={`auth-btn-pill ${isAdmin ? 'admin' : 'user'}`}
              onClick={handleOpenLogin}
              title={`Sesión activa: ${user?.name || (isAdmin ? 'Administrador' : 'Usuario')}. Clic para cambiar modo.`}
              aria-label={`Sesión activa: ${isAdmin ? 'Admin' : 'Usuario'}. Clic para cambiar modo.`}
            >
              <span className="auth-icon">{isAdmin ? <Star size={15} /> : <User size={15} />}</span>
              <span className="auth-role-text">{isAdmin ? 'Admin' : 'Usuario'}</span>
            </button>

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              type="button"
              title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span className="theme-label">
                {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
              </span>
            </button>

            <button
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label="Menú principal"
              aria-expanded={menuOpen}
              type="button"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default Navbar;