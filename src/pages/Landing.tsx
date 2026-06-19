import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, BrainCircuit, Users } from 'lucide-react';

export default function Landing() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-32 bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight">
          La forma inteligente de formular <span className="text-primary-600">Proyectos de Inversión Pública</span>
        </h1>
        <p className="mt-6 text-xl text-slate-600 max-w-2xl">
          Transforma la complejidad en resultados. Aprende, redacta y valida tus documentos técnicos con la asistencia de un mentor experto 24/7.
        </p>
        <div className="mt-10 flex gap-4">
          <Link to="/workspace" className="px-8 py-3.5 text-base font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-md transition-all flex items-center gap-2">
            Iniciar Demo <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#planes" className="px-8 py-3.5 text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-lg shadow-sm transition-all">
            Ver planes
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">¿Por qué usar ProyectaPro?</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Formatos Estructurados</h3>
              <p className="text-slate-600">
                Acceso guiado a plantillas y formatos actualizados según la normativa vigente para IOARR y PIP.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <BrainCircuit className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Asistencia Inteligente</h3>
              <p className="text-slate-600">
                Recibe orientación metodológica, ejemplos y sugerencias en tiempo real mientras redactas tu documento.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Acompañamiento Experto</h3>
              <p className="text-slate-600">
                No estás solo frente a un formato complejo. Nuestro equipo de consultores está disponible cuando lo necesites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planes" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Planes adaptados a tu necesidad</h2>
            <p className="mt-4 text-lg text-slate-600">Evoluciona desde un entorno de aprendizaje hasta soluciones corporativas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plan Basico */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
              <h3 className="text-xl font-semibold text-slate-900">Estudiante / Básico</h3>
              <p className="text-slate-500 mt-2 text-sm">Ideal para aprender e iniciar.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-900">$19</span>
                <span className="text-slate-500">/mes</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                {['Capacitación práctica con ejercicios', 'Acceso a formatos básicos', 'Asistente de IA (limitado)'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-lg transition-colors">
                Seleccionar Básico
              </button>
            </div>

            {/* Plan Profesional */}
            <div className="bg-white rounded-2xl shadow-xl border-2 border-primary-500 p-8 flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Recomendado
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Profesional</h3>
              <p className="text-slate-500 mt-2 text-sm">Para consultores independientes.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-900">$49</span>
                <span className="text-slate-500">/mes</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                {['Todo lo del plan Básico', 'Acceso ilimitado a formatos IOARR y PIP', 'Asistente de IA avanzado (Mentor 24/7)', 'Exportación de documentos listos'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg shadow-md transition-colors">
                Comenzar Prueba Gratis
              </button>
            </div>

            {/* Plan Corporativo */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
              <h3 className="text-xl font-semibold text-slate-900">Corporativo</h3>
              <p className="text-slate-500 mt-2 text-sm">Para entidades y equipos de trabajo.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-900">Personalizado</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                {['Todo lo del plan Profesional', 'Trabajo colaborativo multi-usuario', 'Revisión por consultores humanos', 'Capacitación a medida para la entidad'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-lg transition-colors">
                Contactar Ventas
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
