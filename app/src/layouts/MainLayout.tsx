import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BookOpenCheck, LayoutDashboard, FolderOpen, Users, LogIn, X } from 'lucide-react';

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isWorkspace = location.pathname.includes('/workspace');
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setShowLoginModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Navbar corporativa */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm z-10 sticky top-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-primary-700 hover:text-primary-800 transition-colors">
              <BookOpenCheck className="w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">Proyecta<span className="text-slate-800">Pro</span></span>
            </Link>

            {/* Links de navegación adicionales */}
            <div className="hidden md:flex items-center gap-1">
              <Link to="/templates" className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all ${location.pathname.includes('/templates') ? 'text-primary-600 bg-primary-50' : 'text-slate-600 hover:text-primary-600 hover:bg-slate-100'}`}>
                <FolderOpen className="w-4 h-4" />
                Formatos
              </Link>
              <Link to="/team" className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all ${location.pathname.includes('/team') ? 'text-primary-600 bg-primary-50' : 'text-slate-600 hover:text-primary-600 hover:bg-slate-100'}`}>
                <Users className="w-4 h-4" />
                Mi Equipo
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {location.pathname === '/' ? (
              <button 
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 hover:bg-slate-100 rounded-md transition-all"
              >
                <LogIn className="w-4 h-4" />
                Iniciar Sesión
              </button>
            ) : (
              !location.pathname.includes('/dashboard') && (
                <Link 
                  to="/dashboard" 
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 hover:bg-slate-100 rounded-md transition-all"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Mi Panel
                </Link>
              )
            )}
            <Link 
              to="/workspace" 
              className="px-5 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md shadow-sm transition-all"
            >
              Nuevo Proyecto
            </Link>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <main className={`flex-1 flex flex-col ${isWorkspace ? 'max-w-full' : 'max-w-7xl mx-auto w-full'}`}>
        <Outlet />
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="px-8 pt-8 pb-6 text-center border-b border-slate-100">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <BookOpenCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Bienvenido de nuevo</h2>
              <p className="text-sm text-slate-500 mt-1">Ingresa a tu cuenta de ProyectaPro</p>
            </div>
            <form onSubmit={handleLogin} className="p-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
                  <input 
                    type="email" 
                    required
                    placeholder="usuario@institucion.gob.pe" 
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-700">Contraseña</label>
                    <a href="#" className="text-xs text-primary-600 hover:text-primary-700 font-medium">¿Olvidaste tu contraseña?</a>
                  </div>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••" 
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full mt-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg shadow-sm transition-colors"
              >
                Iniciar Sesión
              </button>
              <div className="mt-6 text-center text-sm text-slate-500">
                ¿No tienes cuenta? <a href="#planes" onClick={() => setShowLoginModal(false)} className="text-primary-600 font-medium hover:text-primary-700">Ver planes</a>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
