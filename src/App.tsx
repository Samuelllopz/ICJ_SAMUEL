import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import InstallAppBanner from './components/InstallAppBanner';

const Inicio = lazy(() => import('./pages/Inicio'));
const EncargadosMultimedia = lazy(() => import('./pages/EncargadosMultimedia'));
const ProgramacionMultimedia = lazy(() => import('./pages/ProgramacionMultimedia'));
const GaleriaServicios = lazy(() => import('./pages/GaleriaServicios'));
const Camara = lazy(() => import('./pages/areas/Camara'));
const FotosYLuces = lazy(() => import('./pages/areas/FotosYLuces'));
const Transmision = lazy(() => import('./pages/areas/Transmision'));
const Proyeccion = lazy(() => import('./pages/areas/Proyeccion'));
const ChecklistPreServicio = lazy(() => import('./pages/ChecklistPreServicio'));
const Alabanzas = lazy(() => import('./pages/Alabanzas'));
const Consejos = lazy(() => import('./pages/Consejos'));
const Recursos = lazy(() => import('./pages/Recursos'));
const Contacto = lazy(() => import('./pages/Contacto'));
const AcercaDe = lazy(() => import('./pages/AcercaDe'));

const PageLoader = () => (
  <div
    className="page-wrapper"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      color: 'var(--text-secondary)',
    }}
  >
    <span>Cargando...</span>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/encargados" element={<EncargadosMultimedia />} />
              <Route path="/programacion" element={<ProgramacionMultimedia />} />
              <Route path="/galeria" element={<GaleriaServicios />} />

              {/* Áreas individuales */}
              <Route path="/areas" element={<Navigate to="/areas/camara" replace />} />
              <Route path="/areas/camara" element={<Camara />} />
              <Route path="/areas/fotos-y-luces" element={<FotosYLuces />} />
              <Route path="/areas/transmision" element={<Transmision />} />
              <Route path="/areas/proyeccion" element={<Proyeccion />} />
              <Route path="/areas/checklist" element={<ChecklistPreServicio />} />

              {/* Redirección para compatibilidad previa */}
              <Route path="/areas/transmision-y-proyeccion" element={<Navigate to="/areas/transmision" replace />} />

              {/* Nuevo apartado de Alabanzas */}
              <Route path="/alabanzas" element={<Alabanzas />} />

              <Route path="/consejos" element={<Consejos />} />
              <Route path="/recursos" element={<Recursos />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/acerca-de" element={<AcercaDe />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Footer />
          <InstallAppBanner appName="ICJ Multimedia" />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
