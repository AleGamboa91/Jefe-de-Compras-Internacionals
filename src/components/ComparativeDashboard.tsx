import React from 'react';
import { ArrowRight, ExternalLink, FileText, Info, UserCheck } from 'lucide-react';
import {
  CALIFICACION_INFO,
  DICTAMEN_INFO,
  METODOLOGIA_COMPETENCIAS_INFO,
  getThemeClasses,
  type Candidate,
} from '../data';
import type { CriteriaTab } from './CriteriaModal';

interface ComparativeDashboardProps {
  candidates: Candidate[];
  onSelect: (candidateId: string, tab?: string) => void;
  onOpenCriteria: (tab: CriteriaTab) => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export const ComparativeDashboard: React.FC<ComparativeDashboardProps> = ({
  candidates,
  onSelect,
  onOpenCriteria,
}) => {
  if (candidates.length === 0) {
    return (
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937] tracking-tight">
              Dashboard Comparativo
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Vista gerencial de auditoría de talento y dictámenes de viabilidad.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenCriteria('todos')}
              className="px-3.5 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-[#1F2937] rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Criterios de Evaluación</span>
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mb-4">
            <UserCheck className="w-6 h-6 text-[#8C6D14]" />
          </div>
          <h3 className="text-base font-bold text-[#1F2937]">
            No hay candidatos cargados todavía
          </h3>
          <p className="text-xs text-gray-600 mt-1.5 max-w-md leading-relaxed">
            Pega un nuevo candidato para generar su tarjeta comparativa y expediente detallado bajo los criterios de evaluación vigentes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Dictamen de Viabilidad
              </h4>
              <button
                type="button"
                onClick={() => onOpenCriteria('dictamen')}
                className="text-xs font-semibold text-[#1D63ED] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Ver guía</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {Object.entries(DICTAMEN_INFO).map(([key, item]) => (
                <div key={key} className="p-4">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1 ${item.badgeClass}`}
                  >
                    <span>{item.icon}</span>
                    <span>{key}</span>
                  </span>
                  <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                  Calificación de Alineación
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenCriteria('calificacion')}
                  className="text-xs font-semibold text-[#1D63ED] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Ver guía</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {Object.entries(CALIFICACION_INFO).map(([key, item]) => (
                  <div key={key} className="p-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1 ${item.badgeClass}`}
                    >
                      <span>{item.icon}</span>
                      <span>{key}</span>
                    </span>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                  Competencias Técnicas (STAR)
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenCriteria('competencias')}
                  className="text-xs font-semibold text-[#1D63ED] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Ver rúbrica</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {METODOLOGIA_COMPETENCIAS_INFO.niveles.map((lvl) => (
                  <div key={lvl.nivel} className="flex items-start gap-2.5 text-xs">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border shrink-0 ${lvl.badgeClass}`}
                    >
                      {lvl.nivel}
                    </span>
                    <span className="text-gray-700 font-medium">{lvl.titulo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 sm:py-10 animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-[26px] font-bold text-[#1F2937] tracking-tight">
          Dashboard Comparativo
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Vista gerencial de auditoría de talento y dictámenes de viabilidad.
        </p>
      </div>

      {/* GRID DE TARJETAS EJECUTIVAS (replicando estructura de la captura) */}
      <div
        className={`grid gap-6 ${
          candidates.length === 1
            ? 'grid-cols-1 max-w-[460px] mx-auto'
            : candidates.length === 2
            ? 'grid-cols-1 md:grid-cols-2 max-w-[880px] mx-auto'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {candidates.map((candidate) => {
          const theme = getThemeClasses(candidate.theme);
          const highlights =
            candidate.highlights && candidate.highlights.length > 0
              ? candidate.highlights
              : candidate.fortalezas.slice(0, 3).map((f) => ({
                  title: f.req.replace(/^COMPETENCIA:\s*/i, ''),
                  desc: f.analysis || f.ev,
                }));

          return (
            <article
              key={candidate.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col overflow-hidden transition-shadow hover:shadow-md"
            >
              {/* Encabezado de tarjeta */}
              <div className="px-6 pt-7 pb-5 text-center border-b border-gray-100">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 mx-auto flex items-center justify-center mb-3.5 overflow-hidden">
                  {candidate.avatar ? (
                    <img
                      src={candidate.avatar}
                      alt={`Foto de ${candidate.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-bold text-[#1F2937] tracking-wide">
                      {getInitials(candidate.name)}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#1F2937] leading-snug">
                  {candidate.name}
                </h3>
              </div>

              {/* Cuerpo de tarjeta */}
              <div className="px-6 py-5 flex-1 flex flex-col gap-5 text-[11.5px] text-gray-700 leading-relaxed">
                {/* Bloque de datos rápidos */}
                <div className="space-y-3 pb-4 border-b border-gray-100">
                  {(candidate.age || candidate.location) && (
                    <div className="grid grid-cols-2 gap-3">
                      {candidate.age && (
                        <div>
                          <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                            Edad:
                          </span>
                          <span className="font-semibold text-[#1F2937]">
                            {candidate.age}
                          </span>
                        </div>
                      )}
                      {candidate.location && (
                        <div className={candidate.age ? '' : 'col-span-2'}>
                          <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                            Radica en:
                          </span>
                          <span className="font-semibold text-[#1F2937]">
                            {candidate.location}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {candidate.incorporation && (
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                        Incorporación:
                      </span>
                      <span className="font-medium text-[#1F2937]">
                        {candidate.incorporation}
                      </span>
                    </div>
                  )}

                  {(candidate.lastRole || candidate.lastCompany) && (
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                        Último Trabajo:
                      </span>
                      <span className="font-bold text-[#1F2937] block">
                        {candidate.lastRole}
                      </span>
                      {candidate.lastCompany && (
                        <span className="text-[11px] text-gray-500">
                          en {candidate.lastCompany}
                        </span>
                      )}
                    </div>
                  )}

                  {candidate.experienceSummary && (
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                        Experiencia:
                      </span>
                      <span className="text-[#1F2937] font-medium block text-justify">
                        {candidate.experienceSummary}
                      </span>
                    </div>
                  )}
                </div>

                {/* Perfil Académico */}
                {(candidate.academicSummary || candidate.school) && (
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F2937] mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                      <span>Perfil Académico:</span>
                    </h4>
                    <p className="text-[11px] text-gray-600 leading-relaxed text-justify">
                      {candidate.academicSummary || candidate.school}
                    </p>
                  </div>
                )}

                {/* Trayectoria Destacada */}
                {highlights.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F2937] mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                      <span>Trayectoria Destacada:</span>
                    </h4>
                    <ul className="space-y-2.5 text-[11px] text-gray-600 leading-relaxed">
                      {highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                          <span className="text-justify">
                            <strong className="text-[#1F2937]">{item.title}</strong> —{' '}
                            {item.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Análisis Integral */}
                <div className="mt-auto pt-1">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F2937] mb-2 flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.bgIndicator}`} />
                    <span>Análisis Integral:</span>
                  </h4>
                  <div
                    className={`rounded-xl border p-3.5 text-[11px] leading-relaxed text-gray-700 text-justify ${theme.boxBg} ${theme.boxBorder}`}
                  >
                    {candidate.integralAnalysis || candidate.gaps}
                  </div>
                </div>
              </div>

              {/* Pie con botones Ver CV y Expediente */}
              <div className="px-6 py-4 bg-gray-50/70 border-t border-gray-100 grid grid-cols-2 gap-3">
                {candidate.cv ? (
                  <a
                    href={candidate.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-white border border-gray-300 hover:bg-gray-100 text-[#1F2937] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5 text-gray-500" />
                    <span>Ver CV</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="py-2.5 px-3 bg-white border border-gray-200 text-gray-400 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-not-allowed whitespace-nowrap"
                    title="CV no adjunto"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Ver CV</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onSelect(candidate.id)}
                  className="py-2.5 px-3 bg-[#1D63ED] hover:bg-[#1552CC] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Expediente</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
