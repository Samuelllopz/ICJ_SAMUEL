export interface ChecklistArea {
  id: 'camara' | 'fotos-y-luces' | 'transmision' | 'proyeccion';
  nombre: string;
  subtitulo: string;
  tareas: {
    id: string;
    texto: string;
  }[];
}

/**
 * EDITA AQUÍ LAS TAREAS DE CADA ÁREA:
 * Puedes agregar, quitar o modificar cualquier línea de `tareas` manteniendo un `id` único.
 */
export const CHECKLIST_AREAS: ChecklistArea[] = [
  {
    id: 'camara',
    nombre: 'Cámara',
    subtitulo: 'Preparación de video y encuadre (30 min antes)',
    tareas: [
      { id: 'cam-1', texto: 'Verificar baterías cargadas y conectadas (o fuente AC).' },
      { id: 'cam-2', texto: 'Revisar que el trípode esté nivelado y seguro.' },
      { id: 'cam-3', texto: 'Confirmar señal limpia de video hacia vMix (SDI / HDMI).' },
      { id: 'cam-4', texto: 'Ajustar balance de blancos y exposición con luces de culto.' },
      { id: 'cam-5', texto: 'Probar enfoque y encuadre del púlpito y banda.' },
    ],
  },
  {
    id: 'fotos-y-luces',
    nombre: 'Fotos y Luces',
    subtitulo: 'Iluminación de escenario y fotografía',
    tareas: [
      { id: 'luz-1', texto: 'Encender consola/escenas de iluminación con 30 min de anticipación.' },
      { id: 'luz-2', texto: 'Verificar luz frontal del predicador sin contraluz excesivo.' },
      { id: 'luz-3', texto: 'Revisar tarjeta SD con espacio libre y batería en cámara fotográfica.' },
      { id: 'luz-4', texto: 'Configurar ISO bajo y modo ráfaga para alabanza.' },
      { id: 'luz-5', texto: 'Confirmar que todas las luminarias principales funcionen sin parpadeo.' },
    ],
  },
  {
    id: 'transmision',
    nombre: 'Transmisión (vMix)',
    subtitulo: 'Streaming a Facebook / YouTube y respaldo',
    tareas: [
      { id: 'vmix-1', texto: 'Verificar velocidad de subida a internet y estabilidad de red.' },
      { id: 'vmix-2', texto: 'Comprobar que todas las cámaras aparezcan en sus Inputs de vMix.' },
      { id: 'vmix-3', texto: 'Confirmar entrada NDI de ProPresenter 7 y probar Overlay 1.' },
      { id: 'vmix-4', texto: 'Probar nivel de audio desde consola entre -12 dB y -6 dB con audífonos.' },
      { id: 'vmix-5', texto: 'Configurar destinos de Stream (YouTube y Facebook) y activar Record local.' },
    ],
  },
  {
    id: 'proyeccion',
    nombre: 'Proyección (ProPresenter 7)',
    subtitulo: 'Letras, citas bíblicas y Stage Display',
    tareas: [
      { id: 'pro-1', texto: 'Abrir Playlist del servicio y confirmar el orden con el grupo de alabanza.' },
      { id: 'pro-2', texto: 'Verificar que todas las alabanzas estén completas y sin errores.' },
      { id: 'pro-3', texto: 'Probar Módulo de Biblias (ej. Juan 3:16) con el Theme de proyección.' },
      { id: 'pro-4', texto: 'Confirmar que el Stage Display (pantalla de escenario) muestre letra y reloj.' },
      { id: 'pro-5', texto: 'Verificar salida NDI activa hacia vMix y limpiar capas antes de iniciar.' },
    ],
  },
];
