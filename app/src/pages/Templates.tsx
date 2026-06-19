import { Link } from 'react-router-dom';
import { Search, Filter, Lock, FilePlus, Zap } from 'lucide-react';

export default function Templates() {
  const templates = [
    { id: 1, name: 'Formato N° 07-A: Proyecto de Inversión (PIP)', category: 'PIP', premium: false, desc: 'Para proyectos estándar con montos de inversión menores a 407,000 UIT.' },
    { id: 2, name: 'Formato N° 07-C: Registro de IOARR', category: 'IOARR', premium: false, desc: 'Inversiones de Optimización, Ampliación Marginal, Reposición y Rehabilitación.' },
    { id: 3, name: 'Formato N° 07-D: IOARR de Emergencia', category: 'IOARR', premium: true, desc: 'Para intervenciones rápidas ante desastres inminentes o declaratorias de emergencia.' },
    { id: 4, name: 'Ficha Técnica Estándar (Agua y Saneamiento)', category: 'Específico', premium: true, desc: 'Plantilla especializada con indicadores pre-cargados para proyectos de saneamiento.' },
    { id: 5, name: 'Ficha Técnica Simplificada (Educación)', category: 'Específico', premium: true, desc: 'Para proyectos educativos menores a 750 UIT según normatividad MINEDU.' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Biblioteca de Formatos</h1>
          <p className="text-slate-500 mt-1">Encuentra y utiliza las plantillas actualizadas según la normativa vigente.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar formato..." 
              className="pl-9 pr-4 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
          <button className="px-3 py-2 border border-slate-300 rounded-md flex items-center gap-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(tpl => (
          <div key={tpl.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col relative group hover:border-primary-300 hover:shadow-md transition-all">
            {tpl.premium && (
              <div className="absolute top-4 right-4 bg-amber-100 text-amber-700 p-1.5 rounded-full" title="Requiere Plan Profesional">
                <Lock className="w-4 h-4" />
              </div>
            )}
            
            <span className={`w-max px-2.5 py-0.5 rounded text-xs font-semibold mb-3 ${tpl.category === 'PIP' ? 'bg-indigo-100 text-indigo-700' : tpl.category === 'IOARR' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'}`}>
              {tpl.category}
            </span>
            
            <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight pr-6">{tpl.name}</h3>
            <p className="text-sm text-slate-500 flex-1 mb-6">{tpl.desc}</p>
            
            {tpl.premium ? (
              <Link to="/#planes" className="w-full py-2.5 bg-slate-100 hover:bg-amber-50 hover:text-amber-700 text-slate-600 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                <Zap className="w-4 h-4" />
                Desbloquear Plantilla
              </Link>
            ) : (
              <Link to="/workspace" className="w-full py-2.5 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                <FilePlus className="w-4 h-4" />
                Usar Formato
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
