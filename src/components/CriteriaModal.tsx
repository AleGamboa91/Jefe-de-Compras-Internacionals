import React from 'react';
import { Award, Layers, Scale, ShieldAlert, Target, X } from 'lucide-react';
import {
  CALIFICACION_INFO,
  DICTAMEN_INFO,
  METODOLOGIA_COMPETENCIAS_INFO,
} from '../data';

export type CriteriaTab = 'competencias' | 'dictamen' | 'calificacion' | 'todos';

interface CriteriaModalProps {
  open: boolean;
  activeTab: CriteriaTab;
  onTabChange: (tab: CriteriaTab) => void;
  onClose: () => void;
}

export const CriteriaModal: React.FC<CriteriaModalProps> = ({
  open,
  activeTab,
  onTabChange,
  onClose,
}) => {
  if (!open) return null;

  const tabs: { key: CriteriaTab; label: string; icon: React.ReactNode }[] = [
    {
      key: 'competencias',
      label: 'Competencias Técnicas (STAR)',
      icon: <Target className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />,
    },
    {
      key: 'dictamen',
      label: 'Dictamen de Viabilidad',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />,
    },
    {
      key: 'calificacion',
      label: 'Calificación de Alineación',
      icon: <Award className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />,
    },
    {
      key: 'todos',
      label: 'Ver Metodología Completa',
      icon: <Layers className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />,
    },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="criteria-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-4xl w-full p-5 sm:p-7 relative max-h-[92vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pb-4 border-b border-gray-200 gap-4">
          <div className="min-w-0">
            <p className="text-[11px] text-[#8C6D14] font-semibold tracking-wide">
              Metodología de Evaluación Técnica y Auditoría
            </p>
            <h3
              id="criteria-modal-title"
              className="text-xl font-bold text-[#1F2937] mt-0.5 tracking-tight"
            >
              Criterios de Evaluación, Dictamen y Competencias (STAR)
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Marco metodológico vigente para calificar a los nuevos candidatos a Jefe de Compras Internacionales.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de criterios"
            className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2937]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 border-b border-gray-200 py-3 overflow-x-auto custom-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2937] ${
                  isActive
                    ? 'bg-[#1F2937] text-white'
                    : 'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-7">
          {(activeTab === 'competencias' || activeTab === 'todos') && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1F2937] text-[#D4AF37] flex items-center justify-center font-bold text-sm shrink-0">
                    ★
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-[#1F2937]">
                      Origen de la Evaluación: Entrevista por Competencias STAR
                    </h4>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      Esta calificación no se basa en auto-afirmaciones ni impresiones subjetivas. Se extrae de las respuestas conductuales de la{' '}
                      <strong>Entrevista por Competencias STAR (Situación, Tarea, Acción, Resultado)</strong>{' '}
                      cruzadas con la auditoría documental de su trayectoria: libretas de mar, inspecciones de clase (ABS, DNV, Lloyd’s), certificaciones de astillero y experiencia de navegación costa afuera.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 text-xs text-gray-700 leading-relaxed space-y-2">
                  <div className="font-semibold text-[#1F2937] flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-[#8C6D14]" />
                    <span>Diferenciación de los 3 ejes de evaluación</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 pl-1 text-xs text-gray-600">
                    <li>
                      <strong className="text-gray-900">Dictamen:</strong> Evalúa el cumplimiento normativo/documental obligatorio y el nivel de riesgo de contratación (Cumple, Brechas, Parcial, No Cumple).
                    </li>
                    <li>
                      <strong className="text-gray-900">Calificación:</strong> Evalúa el grado de encaje global con el Perfil de Puesto (Alta, Media, Baja).
                    </li>
                    <li>
                      <strong className="text-gray-900">Evaluación por Competencias (Nivel 1, 2 y 3):</strong> Mide con rigor técnico la autonomía de campo, el tramo de control y la madurez de mando en cada área crítica de la flota naval.
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="mb-3">
                  <h4 className="text-xs font-bold text-[#1F2937]">
                    Matriz de Ponderación (100 Puntos Totales)
                  </h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Cada una de las 5 competencias técnicas requeridas se califica sumando estas 4 dimensiones objetivas:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {METODOLOGIA_COMPETENCIAS_INFO.dimensiones.map((dim, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-gray-200 bg-gray-50/70"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-[#1F2937]">
                          {dim.titulo}
                        </span>
                        <span className="text-xs font-mono font-semibold text-[#1F2937] tabular-nums shrink-0">
                          {dim.peso} · {dim.puntos} pts
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed mb-3">
                        {dim.descripcion}
                      </p>
                      <div className="space-y-1.5 pt-2.5 border-t border-gray-200/70">
                        {dim.evidencias.map((ev, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[11.5px] text-gray-600"
                          >
                            <span className="text-emerald-700 font-bold leading-none mt-0.5">
                              ✓
                            </span>
                            <span>{ev}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#1F2937] mb-3">
                  Escala de Asignación de Nivel y Criterio de Decisión
                </h4>

                <div className="space-y-3">
                  {METODOLOGIA_COMPETENCIAS_INFO.niveles.map((lvl, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-gray-200 bg-white space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`px-2 py-0.5 text-[11px] font-bold rounded border ${lvl.badgeClass}`}
                          >
                            {lvl.nivel}
                          </span>
                          <span className="text-xs font-bold text-[#1F2937]">
                            {lvl.titulo}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 tabular-nums font-mono">
                          <span>Rango: {lvl.rango}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1F2937] font-medium">
                            Barra: {lvl.porcentaje}%
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-700 leading-relaxed">
                        {lvl.definicion}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3 text-amber-950">
                          <p className="text-[11px] font-bold text-amber-900 mb-1">
                            ¿Qué hace decir que es {lvl.nivel}?
                          </p>
                          <p className="leading-relaxed">{lvl.criterioDecision}</p>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-900">
                          <p className="text-[11px] font-bold text-slate-800 mb-1">
                            Ejemplo práctico en la flota
                          </p>
                          <p className="leading-relaxed">{lvl.ejemplo}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'dictamen' || activeTab === 'todos') && (
            <div className="pt-1 space-y-3">
              <div>
                <h4 className="text-sm font-bold text-[#1F2937]">
                  Dictamen de Viabilidad
                </h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  Evalúa si el candidato cumple los requisitos normativos y críticos del puesto y el nivel de riesgo en su incorporación.
                </p>
              </div>
              <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden bg-white">
                {Object.entries(DICTAMEN_INFO).map(([key, item]) => (
                  <div key={key} className="p-4 flex items-start gap-3">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1.5 shrink-0 ${item.badgeClass}`}
                    >
                      <span aria-hidden="true">{item.icon}</span>
                      <span>Estado Oficial</span>
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#1F2937]">{key}</p>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'calificacion' || activeTab === 'todos') && (
            <div className="pt-1 space-y-3">
              <div>
                <h4 className="text-sm font-bold text-[#1F2937]">
                  Calificación de Alineación
                </h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  Evalúa el nivel de afinidad cualitativa global del candidato respecto a la cultura, responsabilidades y perfil buscado.
                </p>
              </div>
              <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden bg-white">
                {Object.entries(CALIFICACION_INFO).map(([key, item]) => (
                  <div key={key} className="p-4 flex items-start gap-3">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1.5 shrink-0 ${item.badgeClass}`}
                    >
                      <span aria-hidden="true">{item.icon}</span>
                      <span>{key}</span>
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#1F2937]">
                        Alineación {key.charAt(0) + key.slice(1).toLowerCase()}
                      </p>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-gray-500">
            Auditoría basada en evidencia fáctica · Sistema Prometeo
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#1F2937] hover:bg-black text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer w-full sm:w-auto text-center whitespace-nowrap"
          >
            Entendido / Cerrar Guía
          </button>
        </div>
      </div>
    </div>
  );
};
