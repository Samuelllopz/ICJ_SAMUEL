import React from 'react';
import { NavLink } from 'react-router-dom';
import { Camera, Lightbulb, Radio, Monitor, ClipboardCheck } from 'lucide-react';
import './AreaSubNav.css';

export const areasList = [
  { to: '/areas/camara', label: 'Cámara', icon: <Camera size={16} /> },
  { to: '/areas/fotos-y-luces', label: 'Fotos y Luces', icon: <Lightbulb size={16} /> },
  { to: '/areas/transmision', label: 'Transmisión', icon: <Radio size={16} /> },
  { to: '/areas/proyeccion', label: 'Proyección', icon: <Monitor size={16} /> },
  { to: '/areas/checklist', label: 'Checklist Pre-Servicio', icon: <ClipboardCheck size={16} /> },
];

const AreaSubNav: React.FC = () => {
  return (
    <nav className="area-subnav" aria-label="Subnavegación de áreas">
      <div className="area-subnav-inner">
        {areasList.map(area => (
          <NavLink
            key={area.to}
            to={area.to}
            className={({ isActive }) =>
              isActive ? 'area-subnav-link active' : 'area-subnav-link'
            }
          >
            {area.icon}
            <span>{area.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default AreaSubNav;
