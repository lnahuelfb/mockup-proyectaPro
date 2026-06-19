import { ChevronRight, FileText } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const getListItemClass = (sectionId: string) => 
    `px-4 py-2 font-medium cursor-pointer text-sm ${
      activeSection === sectionId 
        ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' 
        : 'text-slate-600 hover:bg-slate-50'
    }`;

  const getSubItemClass = (sectionId: string) => 
    "px-8 py-1 text-slate-500 hover:text-slate-800 cursor-pointer text-xs flex items-center gap-1";

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex shrink-0">
      <div className="p-4 border-b border-slate-200">
        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary-600" />
          Estructura (PIP)
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        <ul className="space-y-1">
          <li onClick={() => setActiveSection('resumen')} className={getListItemClass('resumen')}>
            1. Resumen Ejecutivo
          </li>
          <li onClick={() => setActiveSection('identificacion')} className={getListItemClass('identificacion')}>
            2. Identificación
          </li>
          <li onClick={() => setActiveSection('identificacion')} className={getSubItemClass('identificacion')}>
            <ChevronRight className="w-3 h-3" /> 2.1 Diagnóstico
          </li>
          <li onClick={() => setActiveSection('identificacion')} className={getSubItemClass('identificacion')}>
            <ChevronRight className="w-3 h-3" /> 2.2 Problema Central
          </li>
          <li onClick={() => setActiveSection('formulacion')} className={getListItemClass('formulacion')}>
            3. Formulación
          </li>
          <li onClick={() => setActiveSection('evaluacion')} className={getListItemClass('evaluacion')}>
            4. Evaluación
          </li>
        </ul>
      </div>
    </div>
  );
}
