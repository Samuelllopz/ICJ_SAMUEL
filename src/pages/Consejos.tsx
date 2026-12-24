import React, { useState } from 'react';
import {
  Camera,
  Radio,
  Image,
  Lightbulb,
  Wrench,
  Check,
  MonitorPlay,
  BookOpen,
  Layers,
  Tv,
  Sliders,
  FileText,
  Cast,
  Share2,
  Download,
  ExternalLink,
} from 'lucide-react';
import './Consejos.css';

interface ManualModule {
  titulo: string;
  descripcion: string;
  icon: React.ReactNode;
  pasos: string[];
}

const manualProPresenter: ManualModule[] = [
  {
    titulo: '1. Biblioteca y Listas de Reproducción (Playlists)',
    descripcion: 'Organiza todo el orden del culto antes de iniciar para evitar buscar archivos en vivo.',
    icon: <Layers size={18} />,
    pasos: [
      'En el panel izquierdo, crea o selecciona la Playlist del servicio (ej. Domingo Mañana).',
      'Agrega encabezados o secciones: Bienvenida, Alabanzas, Ofrendas, Prédica y Despedida.',
      'Arrastra las alabanzas desde la Biblioteca (Library) hacia la Playlist en el orden de los músicos.',
    ],
  },
  {
    titulo: '2. Módulo de Biblias (Anexo a Citas Bíblicas)',
    descripcion: 'Proyecta versículos al instante durante la prédica sin salir de ProPresenter 7.',
    icon: <BookOpen size={18} />,
    pasos: [
      'Abre View > Bibles o haz clic en el ícono de Biblia en la barra superior.',
      'Selecciona la traducción (ej. RVR1960) y escribe la cita (ej. Juan 3:16) o una palabra clave.',
      'En Options (Opciones), activa "Break on New Verse" para que cada versículo salga en su propia diapositiva.',
      'Aplica un Theme con cajas de texto separadas para "Verse" (versículo) y "Reference" (cita) y haz clic para proyectar.',
    ],
  },
  {
    titulo: '3. Importación de Alabanzas (.TXT) y Editor',
    descripcion: 'Convierte los archivos exportados del Libro de Alabanzas en diapositivas en segundos.',
    icon: <FileText size={18} />,
    pasos: [
      'Descarga el archivo .TXT en MAYÚSCULAS desde nuestro Libro de Alabanzas (ya viene separado por 1 línea en blanco por estrofa).',
      'En ProPresenter 7 ve a File > Import > File... y selecciona el .TXT.',
      'Elige la Biblioteca destino; ProPresenter creará una diapositiva automática por cada estrofa.',
      'Si necesitas ajustar cortes de línea, abre el Editor o Reflow para dividir en 2-4 líneas legibles.',
    ],
  },
  {
    titulo: '4. Stage Display (Monitor de Confianza)',
    descripcion: 'Muestra letra actual, siguiente estrofa, notas y reloj en la pantalla de músicos y predicador.',
    icon: <Tv size={18} />,
    pasos: [
      'Ve a Screens > Edit Stage Layouts para elegir o crear un diseño (ej. Alabanza o Predicación).',
      'Usa el botón + para añadir Current Slide (Text Only), Next Slide y Clock / Timer.',
      'Verifica en Screens > Configure Screens que la pantalla física de escenario tenga asignado ese Stage Layout.',
    ],
  },
  {
    titulo: '5. Capas, Limpieza (Clear) y Salida NDI a vMix',
    descripcion: 'Controla qué se ve en el proyector y envía citas limpias hacia la transmisión en vMix.',
    icon: <MonitorPlay size={18} />,
    pasos: [
      'Usa "Clear Text" para quitar la letra o versículo dejando el fondo en movimiento activo.',
      'Usa "Clear All" únicamente al terminar un bloque o cambiar completamente de escena.',
      'Para enviar citas bíblicas o letras a vMix, activa una salida NDI en Screens > Configure Screens (con fondo transparente / Alpha Key).',
    ],
  },
];

const manualVMix: ManualModule[] = [
  {
    titulo: '1. Entradas (Add Input) y Señal NDI',
    descripcion: 'Agrega cámaras, audio, videos de anuncios y la señal de ProPresenter 7.',
    icon: <Camera size={18} />,
    pasos: [
      'Haz clic en "Add Input" (esquina inferior izquierda) para agregar tus cámaras (SDI/HDMI/USB).',
      'Para recibir ProPresenter 7, ve a Add Input > NDI / Desktop Capture y selecciona la salida NDI de ProPresenter.',
      'Agrega también imágenes de portada, videos de bienvenida y la entrada de Audio de la consola.',
    ],
  },
  {
    titulo: '2. Preview vs. Program y Transiciones',
    descripcion: 'Prepara la siguiente toma antes de sacarla al aire para una transmisión limpia.',
    icon: <MonitorPlay size={18} />,
    pasos: [
      'La ventana izquierda (Preview / Verde) es tu preparación; la derecha (Program / Rojo) es lo que ve la congregación en vivo.',
      'Haz clic en una cámara para ponerla en Preview, verifica el encuadre y presiona Fade, Cut o Merge para pasarla a Program.',
      'Usa Cut para cambios rápidos de ritmo y Fade para transiciones suaves en adoración o prédica.',
    ],
  },
  {
    titulo: '3. Mezclador de Audio (Audio Mixer)',
    descripcion: 'Evita audio saturado o silencios accidentales en Facebook y YouTube.',
    icon: <Sliders size={18} />,
    pasos: [
      'Mantén el nivel Master entre -12 dB y -6 dB (zona verde/amarilla, sin tocar el rojo).',
      'Usa auriculares conectados a la PC de transmisión para monitorear el audio real que sale al stream.',
      'Activa el botón verde de audio (Master) solo en la entrada de consola o videos cuando corresponda.',
    ],
  },
  {
    titulo: '4. Overlays (1-4) para Citas y Cintillos',
    descripcion: 'Superpone versículos de ProPresenter o nombres del predicador sobre la cámara en vivo.',
    icon: <Layers size={18} />,
    pasos: [
      'En la entrada NDI de ProPresenter (con fondo transparente), haz clic en el número 1, 2, 3 o 4 debajo de la miniatura.',
      'Overlay 1 muestra la capa encima de la cámara en Program; vuelve a presionar 1 para ocultarla suavemente.',
      'Usa los demás canales (2, 3, 4) para títulos de predicador (Lower Thirds) o avisos de la iglesia.',
    ],
  },
  {
    titulo: '5. Grabación Local (Record) como Respaldo',
    descripcion: 'Siempre graba una copia en disco duro por si falla el internet durante el servicio.',
    icon: <Radio size={18} />,
    pasos: [
      'Antes de iniciar el culto, configura la carpeta de destino en el ícono de engranaje junto a "Record".',
      'Usa formato MP4 (H.264) a la misma resolución de tu transmisión (ej. 1080p o 720p).',
      'Activa "Record" 2 minutos antes de empezar y detenlo solo al finalizar todo el servicio.',
    ],
  },
];

const consejosGenerales = [
  {
    categoria: 'Cámara',
    icon: <Camera />,
    items: [
      'Llega 30 minutos antes para verificar el equipo y baterías.',
      'Mantén la cámara estable; usa el trípode siempre que sea posible.',
      'Verifica el balance de blancos antes de grabar.',
      'Nunca apuntes la cámara directamente a las luces de escenario.',
    ],
  },
  {
    categoria: 'Transmisión',
    icon: <Radio />,
    items: [
      'Revisa la velocidad de subida a internet antes del servicio (mínimo 10-15 Mbps estables para doble stream).',
      'Ten un plan B: grabación local activa en vMix en todo momento.',
      'Monitorea el stream en un teléfono en silencio para verificar audio y sincronía.',
      'Coordina con el sonidista la mezcla independiente para transmisión.',
    ],
  },
  {
    categoria: 'Fotografía',
    icon: <Image />,
    items: [
      'Usa modo continuo para momentos dinámicos de adoración.',
      'La luz natural de las ventanas puede ser tu mejor aliada.',
      'Prefiere ISO bajo para evitar ruido en las fotos.',
      'Edita siempre las fotos antes de publicarlas.',
    ],
  },
  {
    categoria: 'Iluminación',
    icon: <Lightbulb />,
    items: [
      'Configura las luces durante el ensayo, no en el servicio.',
      'Evita contraluz fuerte detrás del predicador.',
      'La temperatura de color debe ser consistente con la cámara.',
      'Ten repuestos de focos importantes siempre disponibles.',
    ],
  },
  {
    categoria: 'General',
    icon: <Wrench />,
    items: [
      'Lleva un kit de herramientas básicas (cables, adaptadores, baterías).',
      'Documenta cualquier falla de equipo para reportarla.',
      'El servicio al Señor requiere excelencia y preparación.',
      'Ora antes de cada servicio; el trabajo multimedia es ministerio.',
    ],
  },
];

const Consejos: React.FC = () => {
  const [manualActivo, setManualActivo] = useState<'propresenter' | 'vmix'>('propresenter');

  const modulosActuales = manualActivo === 'propresenter' ? manualProPresenter : manualVMix;

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="badge">Guía Real de Congregación</div>
        <h1>
          Consejos y <span>Manuales</span>
        </h1>
        <p>
          Por qué usamos <strong>ProPresenter 7</strong> y <strong>vMix</strong> en Iglesia Cristiana Josué,
          junto con sus manuales paso a paso por apartado.
        </p>
      </div>

      <div className="container section">
        {/* ¿Por qué ProPresenter 7 y vMix? */}
        <div className="consejos-why-grid">
          <div className="why-card">
            <div className="why-card-header">
              <div className="why-icon">
                <BookOpen size={22} />
              </div>
              <div>
                <span className="why-subtitle">Proyección y Citas Bíblicas</span>
                <h2>¿Por qué usamos ProPresenter 7?</h2>
              </div>
            </div>
            <ul className="why-list">
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Citas bíblicas al instante:</strong> permite buscar cualquier versículo en vivo sin abrir otra aplicación ni interrumpir el fondo.
                </span>
              </li>
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Capas independientes:</strong> separa texto, fondos animados, anuncios y monitor de escenario (<em>Stage Display</em>) para músicos y predicador.
                </span>
              </li>
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Flujo rápido con .TXT:</strong> importa en segundos las letras en mayúsculas exportadas desde nuestro Libro de Alabanzas.
                </span>
              </li>
            </ul>
          </div>

          <div className="why-card">
            <div className="why-card-header">
              <div className="why-icon">
                <Cast size={22} />
              </div>
              <div>
                <span className="why-subtitle">Producción y Transmisión en Vivo</span>
                <h2>¿Por qué usamos vMix?</h2>
              </div>
            </div>
            <ul className="why-list">
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Estudio completo por software:</strong> conmutación de múltiples cámaras, mezcla de audio y títulos en una sola PC.
                </span>
              </li>
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Conexión directa con ProPresenter (NDI):</strong> proyecta citas bíblicas y letras sobre el video en vivo mediante Overlays transparentes.
                </span>
              </li>
              <li>
                <Check size={16} className="why-check" />
                <span>
                  <strong>Transmisión simultánea + Respaldo:</strong> envía la señal a Facebook Live y YouTube Live al mismo tiempo mientras graba una copia local.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Manuales Interactivos por Programa */}
        <div className="manuals-section">
          <div className="manuals-header">
            <div>
              <h2>Manuales por Apartado</h2>
              <p>Selecciona el programa que estás operando para ver la guía de sus módulos internos.</p>
            </div>

            <div className="manual-tabs" role="tablist" aria-label="Manuales de programas">
              <button
                type="button"
                role="tab"
                aria-selected={manualActivo === 'propresenter'}
                className={`manual-tab-btn ${manualActivo === 'propresenter' ? 'active' : ''}`}
                onClick={() => setManualActivo('propresenter')}
              >
                <BookOpen size={16} />
                <span>ProPresenter 7</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={manualActivo === 'vmix'}
                className={`manual-tab-btn ${manualActivo === 'vmix' ? 'active' : ''}`}
                onClick={() => setManualActivo('vmix')}
              >
                <Cast size={16} />
                <span>vMix (Transmisión)</span>
              </button>
            </div>
          </div>

          <div className="manual-modules-grid">
            {modulosActuales.map((mod, idx) => (
              <article key={idx} className="manual-module-card">
                <div className="module-card-top">
                  <div className="module-badge-icon">{mod.icon}</div>
                  <h3>{mod.titulo}</h3>
                </div>
                <p className="module-desc">{mod.descripcion}</p>
                <ol className="module-steps">
                  {mod.pasos.map((paso, pIdx) => (
                    <li key={pIdx}>
                      <span className="step-num">{pIdx + 1}</span>
                      <span>{paso}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          {/* Bloque específico: Facebook + YouTube simultáneo en vMix */}
          {manualActivo === 'vmix' && (
            <div className="multistream-box">
              <div className="multistream-title">
                <Share2 size={20} style={{ color: 'var(--accent)' }} />
                <h3>Cómo transmitir simultáneamente a Facebook Live y YouTube Live en vMix</h3>
              </div>

              <div className="multistream-methods">
                <div className="method-card">
                  <span className="method-tag">Método 1 • Nativo en vMix (Directo)</span>
                  <h4>Múltiples destinos desde Streaming Settings</h4>
                  <ol>
                    <li>Abre el ícono de engranaje junto al botón <strong>Stream</strong> en vMix.</li>
                    <li>En la pestaña <strong>Streaming</strong>, verás las pestañas numéricas de destino (<strong>1, 2, 3...</strong>).</li>
                    <li>En el <strong>Destino 1</strong> elige <strong>YouTube Live</strong>, inicia sesión o pega el URL y <em>Stream Key</em> de YouTube Studio.</li>
                    <li>En el <strong>Destino 2</strong> elige <strong>Facebook Live</strong> (o <em>Custom RTMP Server</em>) y pega la URL del servidor y clave de transmisión de Facebook.</li>
                    <li>Verifica que tu tarjeta gráfica (NVENC) soporte 2 codificaciones simultáneas y presiona <strong>Start All</strong>.</li>
                  </ol>
                </div>

                <div className="method-card">
                  <span className="method-tag">Método 2 • Ahorro de Internet</span>
                  <h4>Usando un servicio de Restreaming (Restream / Castr)</h4>
                  <ol>
                    <li>Si el internet de la iglesia no soporta subir 2 transmisiones HD a la vez, crea una cuenta en <strong>Restream.io</strong> o similar.</li>
                    <li>Conecta tus cuentas de <strong>YouTube</strong> y <strong>Facebook</strong> dentro del panel web de Restream.</li>
                    <li>En vMix configura <strong>solo 1 destino</strong> usando el URL RTMP y clave de Restream.</li>
                    <li>vMix sube una sola señal y la nube la distribuye a ambas plataformas sin cargar tu PC ni tu conexión.</li>
                  </ol>
                </div>

                <div className="method-card">
                  <span className="method-tag">Método 3 • Respaldo por NDI</span>
                  <h4>Segunda PC u OBS recibiendo señal de vMix</h4>
                  <ol>
                    <li>En vMix ve a <strong>Settings &gt; Outputs / NDI</strong> y activa <strong>NDI</strong> en <em>Output 1</em>.</li>
                    <li>En una segunda computadora en la misma red local, abre OBS Studio con el plugin NDI y captura el <em>Output 1</em> de vMix.</li>
                    <li>Usa la PC principal solo para cámaras/overlays y la segunda PC para enviar una de las transmisiones.</li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="accent-divider" />

        {/* Documentos Descargables y Guías Oficiales */}
        <div className="docs-section">
          <div className="docs-header">
            <h2>Documentos y Manuales Descargables</h2>
            <p>
              Abre los manuales listos para imprimir/guardar en PDF o consulta la documentación oficial en línea.
            </p>
          </div>

          <div className="docs-grid">
            <div className="doc-card">
              <div className="doc-card-head">
                <div className="module-badge-icon">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h3>Manual ProPresenter 7 (ICJ)</h3>
                  <span>Biblias, Playlists, .TXT, Stage Display y NDI</span>
                </div>
              </div>
              <div className="doc-actions">
                <a
                  href="/docs/Manual_ProPresenter_7_ICJ.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-btn-primary"
                >
                  <FileText size={15} />
                  <span>Abrir / Imprimir PDF</span>
                </a>
                <a
                  href="/docs/Manual_ProPresenter_7_ICJ.html"
                  download="Manual_ProPresenter_7_ICJ.html"
                  className="doc-btn-secondary"
                >
                  <Download size={15} />
                  <span>Descargar</span>
                </a>
                <a
                  href="https://support.renewedvision.com/hc/en-us/categories/360002854694-ProPresenter-7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-btn-link"
                >
                  <ExternalLink size={14} />
                  <span>Guía Oficial Renewed Vision</span>
                </a>
              </div>
            </div>

            <div className="doc-card">
              <div className="doc-card-head">
                <div className="module-badge-icon">
                  <Cast size={18} />
                </div>
                <div>
                  <h3>Manual vMix (ICJ)</h3>
                  <span>Entradas NDI, Audio, Overlays y Facebook + YouTube</span>
                </div>
              </div>
              <div className="doc-actions">
                <a
                  href="/docs/Manual_vMix_ICJ.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-btn-primary"
                >
                  <FileText size={15} />
                  <span>Abrir / Imprimir PDF</span>
                </a>
                <a
                  href="/docs/Manual_vMix_ICJ.html"
                  download="Manual_vMix_ICJ.html"
                  className="doc-btn-secondary"
                >
                  <Download size={15} />
                  <span>Descargar</span>
                </a>
                <a
                  href="https://www.vmix.com/help27/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-btn-link"
                >
                  <ExternalLink size={14} />
                  <span>Guía Oficial vMix</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="accent-divider" />

        {/* Buenas prácticas por área */}
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 18 }}>
          Buenas Prácticas por Área
        </h2>
        <div className="card-grid">
          {consejosGenerales.map((cat, i) => (
            <div key={i} className="card">
              <div className="card-icon">{cat.icon}</div>
              <div className="badge">{cat.categoria}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {cat.items.map((item, j) => (
                  <li
                    key={j}
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--accent)',
                        flexShrink: 0,
                        marginTop: 2,
                        display: 'inline-flex',
                      }}
                    >
                      <Check size={16} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Consejos;
