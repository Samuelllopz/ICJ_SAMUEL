import React, { useState, useEffect, useMemo } from 'react';
import {
  ClipboardCheck,
  RotateCcw,
  CheckCircle2,
  Circle,
  Camera,
  Lightbulb,
  Radio,
  Monitor,
} from 'lucide-react';
import AreaSubNav from '../components/AreaSubNav';
import { CHECKLIST_AREAS, type ChecklistArea } from '../data/checklistPreServicio';
import './ChecklistPreServicio.css';

const STORAGE_KEY = 'icj-checklist-preservicio-v1';

const AREA_ICONS: Record<ChecklistArea['id'], React.ReactNode> = {
  camara: <Camera size={18} />,
  'fotos-y-luces': <Lightbulb size={18} />,
  transmision: <Radio size={18} />,
  proyeccion: <Monitor size={18} />,
};

const ChecklistPreServicio: React.FC = () => {
  const [areaFiltro, setAreaFiltro] = useState<'todas' | ChecklistArea['id']>('todas');
  const [marcados, setMarcados] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(marcados));
    } catch {
      // fallback
    }
  }, [marcados]);

  const areasVisibles = useMemo(
    () =>
      areaFiltro === 'todas'
        ? CHECKLIST_AREAS
        : CHECKLIST_AREAS.filter((a) => a.id === areaFiltro),
    [areaFiltro]
  );

  const { totalTareas, completadas } = useMemo(() => {
    let total = 0;
    let hechas = 0;
    for (const area of areasVisibles) {
      total += area.tareas.length;
      hechas += area.tareas.filter((t) => Boolean(marcados[t.id])).length;
    }
    return { totalTareas: total, completadas: hechas };
  }, [areasVisibles, marcados]);

  const porcentaje = totalTareas > 0 ? Math.round((completadas / totalTareas) * 100) : 0;

  const toggleTarea = (id: string) => {
    setMarcados((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const reiniciarVisible = () => {
    if (areaFiltro === 'todas') {
      setMarcados({});
      return;
    }
    const areaActual = CHECKLIST_AREAS.find((a) => a.id === areaFiltro);
    if (!areaActual) return;
    setMarcados((prev) => {
      const copia = { ...prev };
      for (const t of areaActual.tareas) {
        delete copia[t.id];
      }
      return copia;
    });
  };

  return (
    <div className="page-wrapper">
      <AreaSubNav />

      <div className="page-hero">
        <div className="badge">30 Minutos Antes del Culto</div>
        <h1>
          Checklist <span>Pre-Servicio</span>
        </h1>
        <p>
          Verifica cada punto de tu área antes de iniciar el servicio. Tu progreso se guarda automáticamente en este dispositivo.
        </p>
      </div>

      <div className="container section">
        {/* Barra de progreso y filtros */}
        <div className="checklist-top-panel">
          <div className="checklist-progress-row">
            <div className="progress-label-group">
              <ClipboardCheck size={20} style={{ color: 'var(--accent)' }} />
              <span>
                Progreso: <strong>{completadas}</strong> de <strong>{totalTareas}</strong> tareas listas ({porcentaje}%)
              </span>
            </div>
            <button
              type="button"
              onClick={reiniciarVisible}
              className="btn-reset-checklist"
            >
              <RotateCcw size={15} />
              <span>
                {areaFiltro === 'todas' ? 'Reiniciar todo' : 'Reiniciar área'}
              </span>
            </button>
          </div>

          <div className="progress-track" aria-label="Progreso del checklist">
            <div
              className="progress-fill"
              style={{ width: `${porcentaje}%` }}
            />
          </div>

          <div className="checklist-filter-tabs">
            <button
              type="button"
              onClick={() => setAreaFiltro('todas')}
              className={`filter-tab-btn ${areaFiltro === 'todas' ? 'active' : ''}`}
            >
              Todas las Áreas
            </button>
            {CHECKLIST_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setAreaFiltro(area.id)}
                className={`filter-tab-btn ${areaFiltro === area.id ? 'active' : ''}`}
              >
                {AREA_ICONS[area.id]}
                <span>{area.nombre}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tarjetas por Área */}
        <div className="checklist-grid">
          {areasVisibles.map((area) => {
            const hechasArea = area.tareas.filter((t) => Boolean(marcados[t.id])).length;
            const listaCompleta = hechasArea === area.tareas.length;

            return (
              <section
                key={area.id}
                className={`card checklist-area-card ${listaCompleta ? 'completed' : ''}`}
              >
                <div className="area-card-head">
                  <div className="area-title-wrap">
                    <div className="area-icon-box">{AREA_ICONS[area.id]}</div>
                    <div>
                      <h3>{area.nombre}</h3>
                      <p className="area-sub">{area.subtitulo}</p>
                    </div>
                  </div>
                  <span className={`area-counter ${listaCompleta ? 'done' : ''}`}>
                    {hechasArea}/{area.tareas.length}
                  </span>
                </div>

                <ul className="checklist-items-list">
                  {area.tareas.map((tarea) => {
                    const checked = Boolean(marcados[tarea.id]);
                    return (
                      <li key={tarea.id}>
                        <button
                          type="button"
                          onClick={() => toggleTarea(tarea.id)}
                          className={`checklist-item-btn ${checked ? 'checked' : ''}`}
                          aria-pressed={checked}
                        >
                          <span className="check-icon-wrap">
                            {checked ? <CheckCircle2 size={19} /> : <Circle size={19} />}
                          </span>
                          <span className="check-text">{tarea.texto}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ChecklistPreServicio;
