import { Users, UserPlus, Shield, MoreHorizontal, Mail } from 'lucide-react';

export default function Team() {
  const members = [
    { id: 1, name: 'Ana Torres', email: 'ana.torres@municipio.gob.pe', role: 'Administrador', status: 'Activo' },
    { id: 2, name: 'Carlos Mendoza', email: 'cmendoza@municipio.gob.pe', role: 'Formulador', status: 'Activo' },
    { id: 3, name: 'Luis Farfán', email: 'lfarfan@municipio.gob.pe', role: 'Revisor', status: 'Pendiente' },
    { id: 4, name: 'Elena Quispe', email: 'equispe@municipio.gob.pe', role: 'Formulador', status: 'Activo' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-primary-600" />
            Mi Equipo (Plan Corporativo)
          </h1>
          <p className="text-slate-500 mt-1">Administra los accesos y roles de los colaboradores en tu organización.</p>
        </div>
        
        <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-md flex items-center gap-2 transition-colors shadow-sm">
          <UserPlus className="w-5 h-5" />
          Invitar Miembro
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex items-center gap-2">
          <Shield className="w-4 h-4 text-slate-500" />
          <span className="text-sm font-medium text-slate-700">Gestión de Accesos</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-sm text-slate-500 bg-white">
                <th className="px-6 py-4 font-medium">Nombre / Email</th>
                <th className="px-6 py-4 font-medium">Rol</th>
                <th className="px-6 py-4 font-medium">Estado</th>
                <th className="px-6 py-4 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map(member => (
                <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{member.name}</div>
                    <div className="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" /> {member.email}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded text-xs font-semibold">
                      {member.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {member.status === 'Activo' ? (
                      <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Activo
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-sm text-amber-500 font-medium">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span> Pendiente
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-primary-600 rounded-md hover:bg-primary-50 transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
