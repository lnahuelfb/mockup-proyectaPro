import { useState } from 'react';
import { 
  Save, 
  Download, 
  MessageSquare, 
  Info, 
  ChevronRight, 
  FileText, 
  Send,
  Wand2,
  AlertCircle,
  BrainCircuit,
  Check
} from 'lucide-react';

export default function Workspace() {
  const [showChat, setShowChat] = useState(true);
  const [activeSection, setActiveSection] = useState('resumen');
  
  // Estados para simular la IA rellenando campos
  const [objetivoText, setObjetivoText] = useState("Brindar un adecuado acceso a los servicios de agua potable en la zona sur del distrito.");
  const [iaSugerido, setIaSugerido] = useState(false);

  // Chat del mentor
  const [chatMessages, setChatMessages] = useState([
    { role: 'mentor', text: 'Hola, soy tu Mentor Experto. Veo que estás trabajando en tu proyecto. ¿Necesitas ayuda con alguna sección?' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    setChatMessages([...chatMessages, { role: 'user', text: inputText }]);
    setInputText('');
    
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: 'mentor', 
        text: 'Excelente pregunta. Te sugiero revisar la guía metodológica o hacer clic en "Ver lineamiento" en el campo que estás llenando para más detalles.' 
      }]);
    }, 1000);
  };

  const handleSugerirIA = () => {
    setObjetivoText("Brindar acceso universal, continuo y de calidad a los servicios de agua potable para los 15,000 habitantes de la zona sur del distrito de San Marcos, reduciendo la incidencia de enfermedades gastrointestinales para el año 2028.");
    setIaSugerido(true);
    
    // Añadir mensaje al mentor automáticamente
    setChatMessages(prev => [...prev, { 
      role: 'mentor', 
      text: 'He mejorado el objetivo de tu proyecto. Recuerda que un buen objetivo central debe estar vinculado directamente con la solución del problema central e incluir la población beneficiaria y el horizonte de tiempo.' 
    }]);
  };

  return (
    <div className="flex h-[calc(100vh-73px)] overflow-hidden w-full bg-slate-100">
      {/* Sidebar - Navegación del Documento */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-600" />
            Estructura (PIP)
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          <ul className="space-y-1">
            <li 
              onClick={() => setActiveSection('resumen')}
              className={`px-4 py-2 font-medium cursor-pointer text-sm ${activeSection === 'resumen' ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              1. Resumen Ejecutivo
            </li>
            <li 
              onClick={() => setActiveSection('identificacion')}
              className={`px-4 py-2 font-medium cursor-pointer text-sm ${activeSection === 'identificacion' ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              2. Identificación
            </li>
            <li 
              onClick={() => setActiveSection('identificacion')}
              className="px-8 py-1 text-slate-500 hover:text-slate-800 cursor-pointer text-xs flex items-center gap-1"
            >
              <ChevronRight className="w-3 h-3" /> 2.1 Diagnóstico
            </li>
            <li 
              onClick={() => setActiveSection('identificacion')}
              className="px-8 py-1 text-slate-500 hover:text-slate-800 cursor-pointer text-xs flex items-center gap-1"
            >
              <ChevronRight className="w-3 h-3" /> 2.2 Problema Central
            </li>
            <li 
              onClick={() => setActiveSection('formulacion')}
              className={`px-4 py-2 font-medium cursor-pointer text-sm ${activeSection === 'formulacion' ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              3. Formulación
            </li>
            <li 
              onClick={() => setActiveSection('evaluacion')}
              className={`px-4 py-2 font-medium cursor-pointer text-sm ${activeSection === 'evaluacion' ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              4. Evaluación
            </li>
          </ul>
        </div>
      </div>

      {/* Editor Principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded">Borrador</span>
            <span className="text-sm text-slate-500">Última modificación: Hace un momento</span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors" title="Guardar">
              <Save className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors" title="Exportar PDF">
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setShowChat(!showChat)}
              className={`p-2 rounded transition-colors ${showChat ? 'bg-primary-100 text-primary-700' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
              title="Abrir/Cerrar Mentor"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 shadow-sm border border-slate-200 rounded-lg min-h-full">
            
            {/* SECCIÓN 1: RESUMEN EJECUTIVO */}
            {activeSection === 'resumen' && (
              <>
                <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">1. Resumen Ejecutivo</h1>
                <div className="space-y-8">
                  
                  {/* Campo 1 */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      A. Nombre del Proyecto
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-2 py-1 rounded">
                        <Info className="w-3 h-3" /> Ver lineamiento
                      </span>
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full border border-slate-300 rounded-md p-3 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm"
                        defaultValue="Ampliación de Sistema de Agua Potable - Zona Sur"
                      />
                      {/* Tooltip inline / Ayuda contextual */}
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                          <p className="font-semibold text-sm">Lineamiento para Nombre</p>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          El nombre debe estar estructurado en 3 partes obligatorias:<br/>
                          <strong>1. Naturaleza:</strong> ¿Qué se va a hacer? (ej. Creación, Mejoramiento, Ampliación).<br/>
                          <strong>2. Objeto:</strong> ¿Sobre qué bien o servicio? (ej. Servicio de agua potable).<br/>
                          <strong>3. Ubicación:</strong> ¿Dónde? (Distrito, Provincia, Región).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Campo 2 */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      B. Objetivo del Proyecto
                      {!iaSugerido ? (
                        <button 
                          onClick={handleSugerirIA}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 hover:text-primary-800 hover:bg-primary-100 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-3 py-1.5 rounded-md font-medium"
                        >
                          <Wand2 className="w-3.5 h-3.5" /> Sugerir con IA
                        </button>
                      ) : (
                        <span className="text-emerald-600 flex items-center gap-1 text-xs bg-emerald-50 px-3 py-1.5 rounded-md font-medium">
                          <Check className="w-3.5 h-3.5" /> Mejorado por IA
                        </span>
                      )}
                    </label>
                    <div className="relative">
                      <textarea 
                        className={`w-full border rounded-md p-3 text-slate-800 min-h-[120px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm ${iaSugerido ? 'border-primary-300 bg-primary-50/30' : 'border-slate-300'}`}
                        value={objetivoText}
                        onChange={(e) => setObjetivoText(e.target.value)}
                      ></textarea>
                      {/* Tooltip inline / Ayuda contextual */}
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <Info className="w-4 h-4 text-blue-400 shrink-0" />
                          <p className="font-semibold text-sm">¿Cómo redactar el objetivo?</p>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          El objetivo central debe ser la solución directa al problema central identificado. Redáctalo en positivo e intenta ser específico sobre los beneficios esperados para la población objetivo.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* SECCIÓN 2: IDENTIFICACIÓN */}
            {activeSection === 'identificacion' && (
              <>
                <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">2. Identificación</h1>
                <div className="space-y-8">
                  
                  {/* Diagnóstico */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      2.1 Diagnóstico de la situación actual
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-2 py-1 rounded">
                        <Info className="w-3 h-3" /> Ver lineamiento
                      </span>
                    </label>
                    <div className="relative">
                      <textarea 
                        className="w-full border border-slate-300 rounded-md p-3 text-slate-800 min-h-[150px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm"
                        placeholder="Describa el área de estudio, la población afectada y la provisión actual de los bienes o servicios..."
                      ></textarea>
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                          <p className="font-semibold text-sm">Estructura del Diagnóstico</p>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Debes incluir 3 ejes fundamentales:<br/>
                          1. <strong>El territorio:</strong> Características geográficas, económicas y sociales.<br/>
                          2. <strong>La población afectada:</strong> Datos demográficos y características socioeconómicas.<br/>
                          3. <strong>La Unidad Productora (si existe):</strong> Evaluación de la infraestructura y servicios actuales.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Problema Central */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      2.2 Problema Central
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-2 py-1 rounded">
                        <Info className="w-3 h-3" /> Ejemplos
                      </span>
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full border border-slate-300 rounded-md p-3 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm"
                        placeholder="Ej: Alta incidencia de enfermedades gastrointestinales en la localidad..."
                      />
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <p className="font-semibold text-sm">¿Cómo redactar el problema?</p>
                        </div>
                        <div className="text-slate-300 leading-relaxed space-y-2">
                          <p>El problema central <strong>NO es la ausencia de una solución</strong>, sino una situación negativa que afecta a la población.</p>
                          <p className="text-emerald-400 mt-2 font-medium">✓ Correcto:</p>
                          <p className="pl-4 border-l-2 border-emerald-500">"Alta incidencia de enfermedades gastrointestinales en la localidad de San Marcos."</p>
                          <p className="text-red-400 mt-2 font-medium">✗ Incorrecto:</p>
                          <p className="pl-4 border-l-2 border-red-500">"Falta de un sistema de agua potable en San Marcos."</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* SECCIÓN 3: FORMULACIÓN */}
            {activeSection === 'formulacion' && (
              <>
                <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">3. Formulación</h1>
                <div className="space-y-8">
                  <div className="bg-primary-50 text-primary-800 p-4 rounded-lg border border-primary-200 flex items-start gap-3">
                    <Info className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-sm">En esta sección debes definir el horizonte de evaluación, el estudio de mercado del servicio público y plantear las alternativas de solución técnica.</p>
                  </div>
                  
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      3.1 Horizonte de Evaluación
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-2 py-1 rounded">
                        <Info className="w-3 h-3" /> Ver lineamiento
                      </span>
                    </label>
                    <div className="relative">
                      <select className="w-full border border-slate-300 rounded-md p-3 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm bg-white">
                        <option>Seleccione un periodo...</option>
                        <option>10 años (Por defecto para la mayoría de PIP)</option>
                        <option>15 años (Proyectos de saneamiento mayores)</option>
                        <option>20 años (Infraestructura vial principal)</option>
                      </select>
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
                          <p className="font-semibold text-sm">Sobre el Horizonte de Evaluación</p>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          El horizonte de evaluación es el período de tiempo en el que se estiman los costos y beneficios del proyecto. <br/><br/>
                          Por normativa general (Invierte.pe), el horizonte predeterminado es de <strong>10 años</strong>, pero puede ser mayor dependiendo de la vida útil del activo principal (ej. carreteras, represas) o según las guías específicas del sector.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* SECCIÓN 4: EVALUACIÓN */}
            {activeSection === 'evaluacion' && (
              <>
                <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">4. Evaluación</h1>
                <div className="space-y-8">
                  
                  {/* Evaluación Social */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      4.1 Indicadores de Rentabilidad Social
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 flex items-center gap-1 cursor-pointer text-xs bg-primary-50 px-2 py-1 rounded">
                        <Info className="w-3 h-3" /> Ver fórmulas
                      </span>
                    </label>
                    <div className="relative">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-xs text-slate-500 mb-1 block">VANS (S/)</span>
                          <input 
                            type="text" 
                            className="w-full border border-slate-300 rounded-md p-3 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm"
                            placeholder="Ej: 1,250,000"
                          />
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 mb-1 block">TIRS (%)</span>
                          <input 
                            type="text" 
                            className="w-full border border-slate-300 rounded-md p-3 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm"
                            placeholder="Ej: 14.5"
                          />
                        </div>
                      </div>
                      <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 text-white text-xs p-4 rounded shadow-xl opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity z-20">
                        <div className="flex gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
                          <p className="font-semibold text-sm">Evaluación Social</p>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          La Tasa de Descuento Social aplicable vigente suele ser del <strong>8%</strong>.<br/><br/>
                          Si el Valor Actual Neto Social (VANS) es mayor a 0, el proyecto es rentable para la sociedad. La Tasa Interna de Retorno Social (TIRS) debe ser mayor a la tasa de descuento social.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Sostenibilidad */}
                  <div className="group">
                    <label className="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
                      4.2 Análisis de Sostenibilidad
                    </label>
                    <textarea 
                      className="w-full border border-slate-300 rounded-md p-3 text-slate-800 min-h-[120px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all shadow-sm"
                      placeholder="Describa los arreglos institucionales y la capacidad de operación y mantenimiento..."
                    ></textarea>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>

      {/* Sidebar - Mentor / Chat Inteligente */}
      {showChat && (
        <div className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-xl z-20 transition-all">
          <div className="p-4 border-b border-slate-200 bg-primary-600 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5" />
              <h3 className="font-semibold">Mentor Inteligente</h3>
            </div>
            <button onClick={() => setShowChat(false)} className="text-white/80 hover:text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm shadow-sm ${msg.role === 'user' ? 'bg-primary-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 bg-white border-t border-slate-200">
            <form onSubmit={handleSendMessage} className="relative">
              <input 
                type="text" 
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Pregúntale a tu mentor..."
                className="w-full border border-slate-300 rounded-full pl-4 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-700 p-1">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
