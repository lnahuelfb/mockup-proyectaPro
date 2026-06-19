import { Link } from 'react-router-dom';
import { Plus, FileText, Clock, TrendingUp, MoreVertical } from 'lucide-react';

export default function Dashboard() {
  const projects = [
    { id: 1, name: 'Ampliación de Sistema de Agua Potable - Zona Sur', type: 'PIP', progress: 65, lastUpdated: 'Hace 2 horas', status: 'En redacción' },
    { id: 2, name: 'Renovación de Equipos Médicos Hospital General', type: 'IOARR', progress: 90, lastUpdated: 'Ayer', status: 'Revisión final' },
    { id: 3, name: 'Mejoramiento de Infraestructura Educativa IE 5040', type: 'PIP', progress: 15, lastUpdated: 'Hace 3 días', status: 'Identificación' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mi Panel de Control</h1>
          <p className="text-slate-500">Bienvenido de vuelta. Continúa con la formulación de tus proyectos.</p>
        </div>
        <Link 
          to="/workspace" 
          className="mt-4 md:mt-0 px-4 py-2 bg-primary-600 text-white font-medium rounded-md hover:bg-primary-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Nuevo Proyecto
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Proyectos Activos</p>
              <h3 className="text-2xl font-bold text-slate-900">3</h3>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Progreso Promedio</p>
              <h3 className="text-2xl font-bold text-slate-900">56%</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Horas Asesoría</p>
              <h3 className="text-2xl font-bold text-slate-900">12h</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-900">Documentos Recientes</h2>
          <button className="text-sm font-medium text-primary-600 hover:text-primary-700">Ver todos</button>
        </div>
        
        <div className="divide-y divide-slate-200">
          {projects.map(project => (
            <div key={project.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex-1 mb-4 sm:mb-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${project.type === 'PIP' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {project.type}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900">{project.name}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {project.lastUpdated}</span>
                  <span>Estado: {project.status}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-32 hidden md:block">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Progreso</span>
                    <span className="text-slate-900 font-bold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Link 
                    to={`/workspace/${project.id}`} 
                    className="px-3 py-1.5 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded border border-primary-200 transition-colors"
                  >
                    Continuar
                  </Link>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
