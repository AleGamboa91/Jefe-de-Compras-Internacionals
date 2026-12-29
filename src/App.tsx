import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  Info,
  LayoutGrid,
  Monitor,
  ShieldAlert,
} from 'lucide-react';
import {
  candidates,
  getCalificacionStyle,
  getDictamenStyle,
  getThemeClasses,
} from './data';
import { ComparativeDashboard } from './components/ComparativeDashboard';
import { CriteriaModal, type CriteriaTab } from './components/CriteriaModal';

function getFitBarWidth(label: string): string {
  const normalized = label.trim().toLowerCase();
  if (
    normalized.includes('excede') ||
    normalized.includes('sobresaliente') ||
    normalized === 'alto'
  ) {
    return '100%';
  }
  if (normalized.includes('medio-alto')) return '82%';
  if (normalized === 'medio' || normalized === 'cumple') return '65%';
  if (normalized.includes('requiere') || normalized.includes('parcial')) return '45%';
  if (normalized === 'bajo') return '28%';
  return '75%';
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function App() {
  const [activeCandidateId, setActiveCandidateId] = useState<string>(
    () => candidates[0]?.id || ''
  );
  const [activeTab, setActiveTab] = useState<string>('fortalezas');
  const [view, setView] = useState<'dashboard' | 'detail'>('dashboard');
  const [showCriteriaModal, setShowCriteriaModal] = useState(false);
  const [criteriaTab, setCriteriaTab] = useState<CriteriaTab>('competencias');

  const handleOpenCriteria = (tab: CriteriaTab = 'competencias') => {
    setCriteriaTab(tab);
    setShowCriteriaModal(true);
  };

  const handleSelectCandidate = (candidateId: string, tab?: string) => {
    setActiveCandidateId(candidateId);
    setView('detail');

    const newCandidate = candidates.find((c) => c.id === candidateId);
    if (!newCandidate) return;

    if (tab && tab !== 'star') {
      setActiveTab(tab);
    } else if (activeTab === 'cmms' && !newCandidate.cmms) {
      setActiveTab('fortalezas');
    } else if (activeTab === 'star') {
      setActiveTab('fortalezas');
    }
  };

  const db = candidates.find((c) => c.id === activeCandidateId) || candidates[0];

  return (
    <div className="flex flex-col h-screen bg-[#F3F4F6] text-gray-900 font-sans antialiased overflow-hidden">
      {/* HEADER EJECUTIVO (igual a capturas) */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-30 shrink-0 shadow-sm">
        <button
          type="button"
          onClick={() => setView('dashboard')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] via-zinc-400 to-gray-100 p-[1.5px] flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-white rounded-md flex items-center justify-center">
              <span className="font-extrabold text-[#D4AF37] text-base tracking-wider font-serif">
                P
              </span>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight text-[#1F2937] flex items-center gap-2">
              PROMETEO{' '}
              <span className="text-[9px] bg-gray-100 text-[#9A7B1C] px-2 py-0.5 rounded-full font-semibold border border-gray-300 hidden sm:inline-block">
                AUDITORÍA DE TALENTO
              </span>
            </h1>
            <p className="text-[11px] text-gray-600">
              Energía / Cadena de Suministro
            </p>
          </div>
        </button>

        <div className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => handleOpenCriteria('competencias')}
            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold border border-gray-300 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            title="Ver Criterios de Evaluación"
          >
            <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">Criterios de Evaluación</span>
          </button>
          <div className="text-right hidden md:block">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider block">
              Puesto Vacante
            </span>
            <span className="text-xs font-semibold text-[#1F2937]">
              Jefe de Compras Internacionales
            </span>
          </div>
          <div className="h-8 w-px bg-gray-200 hidden md:block" />
          <div className="text-right hidden sm:block">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider block">
              Última Actualización
            </span>
            <span className="text-xs font-bold text-[#B8921F]">Diciembre 2026</span>
          </div>
        </div>
      </header>

      {/* CONTENEDOR PRINCIPAL */}
      {view === 'dashboard' ? (
        <main className="flex-1 overflow-y-auto w-full custom-scrollbar">
          <ComparativeDashboard
            candidates={candidates}
            onSelect={handleSelectCandidate}
            onOpenCriteria={handleOpenCriteria}
          />
        </main>
      ) : !db ? (
        <main className="flex-1 p-8 flex flex-col items-center justify-center bg-[#F3F4F6]">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 font-semibold uppercase tracking-widest text-sm">
            Agrega candidatos al archivo data.ts
          </p>
        </main>
      ) : (
        <main className="flex-1 w-full min-w-0 flex flex-col md:flex-row min-h-0 overflow-hidden relative">
          {/* BARRA LATERAL IZQUIERDA (igual a captura 2) */}
          <section className="w-full md:w-[320px] lg:w-[360px] xl:w-[390px] md:h-full bg-white border-b md:border-b-0 md:border-r border-gray-200 flex flex-col p-5 shrink-0 overflow-y-auto gap-5 z-20 max-h-[35vh] md:max-h-none custom-scrollbar">
            <div>
              <span className="text-[10px] text-[#B8921F] font-bold uppercase tracking-widest block mb-1">
                AUDITORÍA GRUPAL
              </span>
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#1F2937] tracking-tight">
                  Evaluación Comparativa
                </h2>
                <button
                  type="button"
                  onClick={() => setView('dashboard')}
                  className="text-xs font-bold text-gray-500 hover:text-[#B8921F] flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Ver Cards</span>
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Haga clic en un candidato para activarlo, o use sus accesos rápidos para ir directo a la sección deseada.
              </p>
            </div>

            {candidates.map((candidate) => {
              const isActive = db.id === candidate.id;
              const theme = getThemeClasses(candidate.theme);
              const dictamenText =
                candidate.dictamen || candidate.badge || candidate.status || '';
              const califText = candidate.calificacion || candidate.score || '';
              const dictStyle = getDictamenStyle(dictamenText);
              const califStyle = getCalificacionStyle(califText);

              const tabs = [
                { key: 'fortalezas', label: 'Fortalezas Match' },
                { key: 'fit', label: 'Fit Técnico' },
                { key: 'cumplimiento', label: 'Cumplimiento' },
              ];
              if (candidate.cmms) {
                tabs.push({ key: 'cmms', label: 'Validación CMMS' });
              }

              return (
                <div
                  key={candidate.id}
                  onClick={() => handleSelectCandidate(candidate.id)}
                  className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer relative shrink-0 ${
                    isActive
                      ? `bg-[#F3F4F6] ${theme.border} shadow-sm`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-start gap-1.5 mb-2.5">
                    <span
                      className={`text-[8px] font-bold px-1.5 py-0.5 rounded border inline-flex items-center gap-1 leading-none uppercase truncate max-w-[65%] ${dictStyle.classes}`}
                    >
                      <span className="text-[9px] shrink-0">{dictStyle.symbol}</span>
                      <span className="truncate">{dictamenText}</span>
                    </span>
                    <span
                      className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded border inline-flex items-center gap-1 leading-none uppercase shrink-0 ${califStyle.classes}`}
                    >
                      <span className="text-[9px] shrink-0">{califStyle.symbol}</span>
                      <span>{califText}</span>
                    </span>
                  </div>

                  <div className="flex gap-2.5 items-center">
                    {candidate.avatar ? (
                      <img
                        src={candidate.avatar}
                        alt={candidate.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full border border-gray-300 bg-gray-100 shrink-0 flex items-center justify-center text-xs font-bold text-[#1F2937]">
                        {getInitials(candidate.name)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#1F2937] text-[13px] leading-tight truncate uppercase">
                        {candidate.name}
                      </h3>
                      {candidate.age && (
                        <span className="text-[10px] text-gray-500 block">
                          ({candidate.age})
                        </span>
                      )}
                      <p className="text-[11px] text-gray-600 mt-0.5 truncate">
                        {candidate.title}
                      </p>
                      {candidate.school && (
                        <p className="text-[10px] text-gray-500 mt-0.5 truncate">
                          {candidate.school}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-200">
                    {tabs.map((tab) => {
                      const activeBtn = isActive && activeTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCandidate(candidate.id, tab.key);
                          }}
                          className={`py-2 px-2.5 hover:bg-gray-100 border text-[10px] font-semibold rounded-lg transition-all text-left flex items-center gap-1.5 cursor-pointer ${
                            activeBtn
                              ? `bg-white text-[#1F2937] ${theme.border}`
                              : 'bg-white/70 border-gray-200 text-gray-600 hover:text-[#1F2937]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              activeBtn ? theme.bgIndicator : 'bg-zinc-400'
                            }`}
                          />
                          <span className="truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="mt-auto pt-6 space-y-2 hidden lg:block">
              <div className="bg-[#F3F4F6] border border-gray-200 rounded-lg p-3 text-left w-full">
                <p className="text-[10px] text-gray-600 leading-normal">
                  Bajo Protocolo de Evidencia Líquida. Toda información ha sido cruzada directamente con los entregables de los candidatos.
                </p>
              </div>
              <div className="flex items-start gap-2 bg-white border border-gray-200 rounded-lg p-3 text-left w-full">
                <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="text-[9.5px] font-medium text-gray-600 leading-normal">
                  Herramienta de soporte analítico basada en evidencia documental. La decisión final corresponde al líder solicitante.
                </p>
              </div>
            </div>
          </section>

          {/* ÁREA DE TRABAJO DERECHA (igual a captura 2) */}
          <section className="flex-1 flex flex-col bg-[#F3F4F6] overflow-y-auto pb-6 custom-scrollbar relative overflow-x-hidden min-w-0">
            <div className="p-4 md:p-5 border-b border-gray-200 bg-gradient-to-b from-white to-gray-50 shrink-0 sticky top-0 z-10">
              <div className="flex flex-wrap lg:flex-nowrap justify-between items-center gap-3 w-full">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-11 h-11 rounded-full border-2 border-white shadow-sm bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                    {db.avatar ? (
                      <img
                        src={db.avatar}
                        alt={db.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-bold text-[#1F2937]">
                        {getInitials(db.name)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold tracking-widest text-[#B8921F] uppercase block">
                      VISTA DETALLADA DEL EXPEDIENTE
                    </span>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <h2 className="text-lg md:text-xl font-extrabold text-[#1F2937] tracking-tight uppercase">
                        {db.name}
                      </h2>
                      {db.age && (
                        <span className="text-sm font-normal text-gray-400 whitespace-nowrap">
                          ({db.age})
                        </span>
                      )}
                      <span className="text-[9px] bg-[#D4AF37]/10 text-[#9A7B1C] px-2 py-0.5 rounded-full font-semibold border border-[#D4AF37]/30 uppercase shrink-0">
                        {db.title}
                      </span>
                    </div>
                    {db.sub && (
                      <p className="text-[11px] text-gray-600 italic mt-0.5 leading-tight max-w-3xl hidden sm:block truncate">
                        {db.sub}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full lg:w-auto shrink-0 overflow-x-auto pb-0.5 lg:pb-0">
                  {db.cv && (
                    <a
                      href={db.cv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-100 text-[#1F2937] font-bold text-[10px] px-3 py-2 rounded-lg flex items-center gap-1.5 hover:bg-gray-200 transition-colors shrink-0 border border-gray-300 whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>VER CV</span>
                    </a>
                  )}
                  <div className="flex items-center gap-3 shrink-0 bg-white border border-gray-200 py-1.5 px-3 rounded-lg shadow-sm">
                    <div className="text-left whitespace-nowrap">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[8px] text-gray-500 uppercase font-bold leading-none">
                          DICTAMEN
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenCriteria('dictamen')}
                          title="Ver Criterios de Dictamen"
                          className="text-gray-400 hover:text-[#B8921F] transition-colors cursor-pointer"
                        >
                          <Info className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      {(() => {
                        const val = db.dictamen || db.status || '';
                        const style = getDictamenStyle(val);
                        return (
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1 uppercase leading-none ${style.classes}`}
                          >
                            <span>{style.symbol}</span>
                            <span>{val}</span>
                          </span>
                        );
                      })()}
                    </div>
                    <div className="w-px h-6 bg-gray-200 shrink-0" />
                    <div className="text-right whitespace-nowrap">
                      <span className="text-[8px] text-gray-500 block uppercase font-bold leading-none mb-0.5">
                        CALIFICACIÓN
                      </span>
                      {(() => {
                        const val = db.calificacion || db.score || '';
                        const style = getCalificacionStyle(val);
                        return (
                          <span
                            className={`text-[9px] font-extrabold px-2 py-0.5 rounded border inline-flex items-center gap-1 uppercase leading-none ${style.classes}`}
                          >
                            <span>{style.symbol}</span>
                            <span>{val}</span>
                          </span>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pestañas doradas (igual a captura 2) */}
              <div
                className={`grid grid-cols-2 gap-2 mt-3.5 ${
                  db.cmms ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
                }`}
              >
                {[
                  { key: 'fortalezas', label: 'Fortalezas Match' },
                  { key: 'fit', label: 'Fit Técnico' },
                  { key: 'cumplimiento', label: 'Cumplimiento' },
                ]
                  .concat(db.cmms ? [{ key: 'cmms', label: 'Validación CMMS' }] : [])
                  .map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`py-2.5 px-4 rounded-lg font-bold text-[11px] uppercase tracking-wider border transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                        activeTab === tab.key
                          ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-[#1F2937]'
                      }`}
                    >
                      {tab.key === 'fortalezas' && <Award className="w-4 h-4 shrink-0" />}
                      {tab.key === 'fit' && <Activity className="w-4 h-4 shrink-0" />}
                      {tab.key === 'cumplimiento' && (
                        <ClipboardList className="w-4 h-4 shrink-0" />
                      )}
                      {tab.key === 'cmms' && <Monitor className="w-4 h-4 shrink-0" />}
                      <span>{tab.label}</span>
                    </button>
                  ))}
              </div>
            </div>

            <div className="p-4 md:p-6 flex-1 space-y-6">
              {/* PESTAÑA 1: FORTALEZAS MATCH */}
              {activeTab === 'fortalezas' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937] uppercase tracking-widest flex items-center gap-2">
                      <Award className="text-[#D4AF37] w-4 h-4" />
                      Fortalezas de Competencias Técnicas Evaluadas
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Cotejo directo entre las competencias explícitas del perfil y la trayectoria comprobada en documentos de soporte.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 2xl:grid-cols-2 gap-4">
                    {db.fortalezas.map((f, i) => (
                      <div
                        key={i}
                        className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors flex flex-col justify-between shadow-sm"
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h4 className="font-bold text-[#1F2937] text-[13px] uppercase tracking-wide leading-snug">
                              {f.req}
                            </h4>
                            <span className="text-[10px] text-gray-500 font-mono shrink-0 mt-0.5">
                              ID: F-{i + 1}
                            </span>
                          </div>

                          <div className="text-[11px] text-gray-500 uppercase tracking-wider mb-4 pb-3 border-b border-gray-100">
                            Nivel de dominio:{' '}
                            <strong className="text-[#B8921F] font-bold">
                              {f.level}
                            </strong>
                          </div>

                          {f.analysis && (
                            <div className="text-[12.5px] text-gray-700 leading-relaxed mb-5 whitespace-pre-line text-justify">
                              {f.analysis}
                            </div>
                          )}

                          <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-100 text-xs text-gray-600 leading-relaxed italic text-justify">
                            <span className="text-[9px] text-gray-400 font-semibold block mb-1.5 uppercase tracking-wider not-italic">
                              • Evidencia textual del perfil
                            </span>
                            "{f.ev}"
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {db.areas && db.areas.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h3 className="text-sm font-bold text-amber-700 uppercase tracking-widest flex items-center gap-2 mb-1">
                        <ShieldAlert className="text-amber-500 w-4 h-4" />
                        Áreas de Oportunidad y Riesgos Técnicos
                      </h3>
                      <p className="text-xs text-gray-600 mb-4">
                        Brechas detectadas, faltas de experiencia específica o riesgos operativos identificados durante la evaluación.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {db.areas.map((area, index) => (
                          <div
                            key={index}
                            className="bg-amber-50/50 border border-amber-200/70 rounded-xl p-4 sm:p-5"
                          >
                            <h4 className="font-bold text-[#1F2937] text-xs uppercase tracking-wide mb-2 leading-snug">
                              {area.title}
                            </h4>
                            <p className="text-xs text-gray-600 leading-relaxed text-justify">
                              {area.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {((db.education && db.education.length > 0) ||
                    (db.experience && db.experience.length > 0)) && (
                    <div className="pt-6 border-t border-gray-200 grid grid-cols-1 xl:grid-cols-5 gap-4">
                      {db.education && db.education.length > 0 && (
                        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                          <div className="px-4 py-3.5 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-[#B8921F]" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                              Formación Académica
                            </h4>
                          </div>
                          <div className="divide-y divide-gray-200">
                            {db.education.map((edu, idx) => (
                              <div key={idx} className="p-4 space-y-1">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-xs font-bold text-[#1F2937]">
                                    {edu.degree}
                                  </p>
                                  <span className="text-[11px] text-gray-500 shrink-0">
                                    {edu.year}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600">{edu.institution}</p>
                                {edu.note && (() => {
                                  const isPending = /pendiente|no concluido|tesis/i.test(edu.note);
                                  return (
                                    <p
                                      className={`text-[11px] font-semibold pt-0.5 flex items-center gap-1 ${
                                        isPending ? 'text-amber-700' : 'text-emerald-700'
                                      }`}
                                    >
                                      {isPending ? (
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                      ) : (
                                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                      )}
                                      <span>{edu.note}</span>
                                    </p>
                                  );
                                })()}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {db.experience && db.experience.length > 0 && (
                        <div className="xl:col-span-3 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                          <div className="px-4 py-3.5 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-[#B8921F]" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                              Trayectoria Laboral
                            </h4>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="border-b border-gray-200 text-gray-500 font-semibold uppercase text-[10px] tracking-wider">
                                  <th className="py-2.5 px-4">Empresa</th>
                                  <th className="py-2.5 px-4">Puesto</th>
                                  <th className="py-2.5 px-4 text-right whitespace-nowrap">
                                    Periodo
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200 text-gray-700">
                                {db.experience.map((exp, idx) => (
                                  <tr key={idx} className="hover:bg-gray-50/70">
                                    <td className="py-2.5 px-4 font-semibold text-[#1F2937] whitespace-nowrap">
                                      {exp.company}
                                    </td>
                                    <td className="py-2.5 px-4 text-gray-600">{exp.role}</td>
                                    <td className="py-2.5 px-4 text-right text-[11px] text-gray-600 whitespace-nowrap">
                                      {exp.period}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* PESTAÑA 2: FIT TÉCNICO (100% cualitativo, sin números) */}
              {activeTab === 'fit' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937] uppercase tracking-widest flex items-center gap-2">
                      <Activity className="text-[#D4AF37] w-4 h-4" />
                      Análisis de Integración y Viabilidad Operativa
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Evaluación cualitativa de habilidades, nivel de adaptabilidad y tracción.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                    {db.fit.map((item, index) => (
                      <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-sm"
                      >
                        <div className="flex justify-between items-center gap-2 text-xs">
                          <span className="font-bold text-[#B8921F] uppercase tracking-wider">
                            {item.label}
                          </span>
                          <span className="font-bold text-[#1F2937] bg-gray-100 px-2 py-0.5 rounded text-[10px] shrink-0">
                            {item.score}
                          </span>
                        </div>
                        <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 border border-gray-200 overflow-hidden">
                          <div
                            className="bg-[#D4AF37] h-full rounded-full transition-all duration-500"
                            style={{ width: getFitBarWidth(item.score) }}
                          />
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed text-justify">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PESTAÑA 3: CUMPLIMIENTO (exactamente 3 columnas, sin puntos numéricos) */}
              {activeTab === 'cumplimiento' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937] uppercase tracking-widest flex items-center gap-2">
                      <ClipboardList className="text-[#D4AF37] w-4 h-4" />
                      Tabla de Cumplimiento de Perfil
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Evaluación cualitativa desglosada por rubro y requisito oficial del puesto.
                    </p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-gray-200 bg-gray-50 font-bold text-[#B8921F] uppercase tracking-wider">
                            <th className="p-4">Rubro</th>
                            <th className="p-4">Requisito Oficial del Puesto</th>
                            <th className="p-4 text-right whitespace-nowrap">Evaluación</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 text-gray-700">
                          {db.scorecard.map((row, index) => (
                            <React.Fragment key={index}>
                              <tr className="hover:bg-gray-50/60 transition-colors">
                                <td className="p-4 font-semibold text-[#1F2937]">
                                  {row.r}
                                </td>
                                <td className="p-4 text-gray-600">{row.req}</td>
                                <td
                                  className={`p-4 text-right font-extrabold uppercase text-[10px] sm:text-xs whitespace-nowrap ${
                                    ['Cumple', 'Excede', 'Acreditado', 'Sobresaliente'].includes(
                                      row.ob
                                    )
                                      ? 'text-emerald-600'
                                      : row.ob === 'Cumple Parcialmente' ||
                                        row.ob.includes('Parcial') ||
                                        row.ob.includes('Subsanable')
                                      ? 'text-amber-600'
                                      : 'text-red-600'
                                  }`}
                                >
                                  {row.ob}
                                </td>
                              </tr>
                              {row.subItems && row.subItems.length > 0 && (
                                <tr className="bg-gray-50/40">
                                  <td colSpan={3} className="p-0 border-t border-gray-100">
                                    <div className="pl-4 pr-4 py-3 ml-4 mr-4 my-2 rounded-lg bg-gray-50 border border-gray-200/70">
                                      <h5 className="text-[10px] font-bold text-[#B8921F] uppercase tracking-wider mb-2">
                                        Desglose Referencial:
                                      </h5>
                                      <table className="w-full text-xs text-gray-600 border-collapse">
                                        <tbody>
                                          {row.subItems.map((sub, subIdx) => {
                                            const subName = sub.name || sub.text || 'Requisito';
                                            const subStatus = sub.status || sub.val || '';
                                            const subOb = sub.ob || sub.val || 'Cumple';
                                            const isPositive =
                                              [
                                                'Cumple',
                                                'Excede',
                                                'Acreditado',
                                                'Superado',
                                                'Cumple Parcialmente',
                                                'Sobresaliente',
                                              ].includes(subOb) ||
                                              subOb.startsWith('Supera') ||
                                              subOb.startsWith('Match') ||
                                              subOb.startsWith('Competente') ||
                                              subOb.startsWith('Acreditado');
                                            const isPartial =
                                              subOb === 'Cumple Parcialmente' ||
                                              subOb.includes('Parcial');
                                            return (
                                              <tr
                                                key={subIdx}
                                                className="border-b border-gray-200/40 last:border-0"
                                              >
                                                <td className="py-2 pl-1 flex items-center gap-2">
                                                  {isPositive ? (
                                                    isPartial ? (
                                                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                                    ) : (
                                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                                    )
                                                  ) : (
                                                    <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                                  )}
                                                  <span
                                                    className={`font-medium ${
                                                      isPositive
                                                        ? 'text-gray-800'
                                                        : 'text-gray-600'
                                                    }`}
                                                  >
                                                    {subName}
                                                  </span>
                                                </td>
                                                <td className="py-2 px-2 text-[10px] text-gray-500 italic hidden sm:table-cell">
                                                  {subStatus}
                                                </td>
                                                <td
                                                  className={`py-2 text-right font-bold whitespace-nowrap uppercase text-[9px] ${
                                                    isPositive
                                                      ? isPartial
                                                        ? 'text-amber-600'
                                                        : 'text-emerald-700'
                                                      : 'text-red-600'
                                                  }`}
                                                >
                                                  {subOb}
                                                </td>
                                              </tr>
                                            );
                                          })}
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* PESTAÑA: VALIDACIÓN CMMS (si aplica) */}
              {activeTab === 'cmms' && db.cmms && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#1F2937] uppercase tracking-widest flex items-center gap-2">
                        <Monitor className="text-[#D4AF37] w-4 h-4" />
                        Validación de Competencias CMMS
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Evaluación técnica sobre el dominio e implementación de sistemas informáticos para la gestión de mantenimiento naval.
                      </p>
                    </div>
                    {db.cmms.interviewUrl && (
                      <a
                        href={db.cmms.interviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#9A7B1C] font-bold text-xs px-3 py-1.5 rounded-lg border border-[#D4AF37]/30 flex items-center gap-1.5 self-start sm:self-auto"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Ver Documento Técnico (PDF)
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* NOTA FIJA: AUDITORÍA DE BRECHAS SUBSANABLES */}
              <div className="mt-6 border border-[#D4AF37]/30 bg-white rounded-xl p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5 text-[#B8921F]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-[#1F2937] uppercase tracking-widest">
                      Auditoría de Brechas Subsanables & Áreas de Oportunidad
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed max-w-4xl text-justify">
                      {db.gaps}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <CriteriaModal
        open={showCriteriaModal}
        activeTab={criteriaTab}
        onTabChange={setCriteriaTab}
        onClose={() => setShowCriteriaModal(false)}
      />
    </div>
  );
}
