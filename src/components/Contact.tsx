"use client";

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function Contact() {
  // Step state
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  // Form states
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  
  const [tipoProyecto, setTipoProyecto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  
  const [estilo, setEstilo] = useState('');
  const [funcionalidades, setFuncionalidades] = useState<string[]>([]);
  
  const [tiempo, setTiempo] = useState('');
  const [presupuesto, setPresupuesto] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleFuncionalidad = (func: string) => {
    setFuncionalidades(prev => 
      prev.includes(func) ? prev.filter(f => f !== func) : [...prev, func]
    );
  };

  const isStepValid = () => {
    if (step === 1) return nombre.trim() !== '' && email.trim() !== '' && email.includes('@');
    if (step === 2) return tipoProyecto !== '' && descripcion.trim() !== '';
    if (step === 3) return estilo !== '';
    if (step === 4) return tiempo !== '' && presupuesto !== '';
    return false;
  };

  const nextStep = () => {
    if (isStepValid() && step < totalSteps) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStepValid()) return;
    
    setIsSubmitting(true);

    const mensajeFormateado = `
**TIPO DE PROYECTO:** ${tipoProyecto}
**DESCRIPCIÓN:** ${descripcion}
**ESTILO/DISEÑO:** ${estilo}
**FUNCIONALIDADES:** ${funcionalidades.length > 0 ? funcionalidades.join(', ') : 'Ninguna específica'}
**TIEMPO:** ${tiempo}
**PRESUPUESTO:** ${presupuesto}
    `.trim();

    const { error } = await supabase.from('mensajes_contacto').insert([
      { nombre, email, mensaje: mensajeFormateado }
    ]);

    if (!error) {
      setIsSuccess(true);
      // Reset form
      setStep(1);
      setNombre(''); setEmail(''); setTipoProyecto(''); setDescripcion('');
      setEstilo(''); setFuncionalidades([]); setTiempo(''); setPresupuesto('');
    } else {
      console.error('Error submitting form:', error);
      alert('Hubo un error al enviar el mensaje. Inténtalo de nuevo.');
    }

    setIsSubmitting(false);
  };

  const SelectionButton = ({ label, selected, onClick }: { label: string, selected: boolean, onClick: () => void }) => (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-3 border rounded-xl text-sm font-semibold transition-all duration-200 text-left ${
        selected 
          ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-[0_0_0_2px_rgba(59,130,246,0.2)]' 
          : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            ¿Listo para empezar tu proyecto?
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Completa esta breve solicitud para entender mejor lo que necesitas y prepararte una cotización a medida.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative">
          
          {/* Progress Bar */}
          {!isSuccess && (
            <div className="h-2 w-full bg-gray-100">
              <div 
                className="h-full bg-blue-600 transition-all duration-500 ease-in-out" 
                style={{ width: (step / totalSteps) * 100 + '%' }}
              ></div>
            </div>
          )}

          <div className="p-8 sm:p-12 relative">
            
            {/* Success Message overlay */}
            {isSuccess && (
              <div className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-4">¡Solicitud Enviada!</h3>
                <p className="text-lg text-gray-600 max-w-md mx-auto">
                  He recibido los detalles de tu proyecto. Los revisaré detenidamente y me pondré en contacto contigo muy pronto.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-blue-600 font-bold px-6 py-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                >
                  Enviar otra solicitud
                </button>
              </div>
            )}

            {!isSuccess && (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* STEP 1: Info Básica */}
                {step === 1 && (
                  <div className="space-y-6 animate-in slide-in-from-left-4 fade-in duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">1. Información de Contacto</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre o Empresa *</label>
                        <input
                          type="text"
                          id="nombre"
                          required
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 py-3 px-4 bg-gray-50 border outline-none transition"
                          placeholder="¿Cómo te llamas?"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico *</label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 py-3 px-4 bg-gray-50 border outline-none transition"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Sobre el Proyecto */}
                {step === 2 && (
                  <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">2. Sobre el Proyecto</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">¿Qué tipo de proyecto necesitas? *</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {['Landing Page', 'Web Corporativa', 'E-commerce', 'Aplicación Web (PWA)', 'Panel Administrativo', 'Otro'].map(tipo => (
                          <SelectionButton 
                            key={tipo} 
                            label={tipo} 
                            selected={tipoProyecto === tipo} 
                            onClick={() => setTipoProyecto(tipo)} 
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">Cuéntame brevemente de qué trata *</label>
                      <textarea
                        id="descripcion"
                        required
                        rows={3}
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 py-3 px-4 bg-gray-50 border outline-none transition resize-none"
                        placeholder="Ej: Necesito una tienda para vender mis productos de..."
                      ></textarea>
                    </div>
                  </div>
                )}

                {/* STEP 3: Diseño y Funcionalidades */}
                {step === 3 && (
                  <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">3. Requisitos Técnicos y Diseño</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">¿Qué estilo visual prefieres? *</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Minimalista / Limpio', 'Elegante / Corporativo', 'Dinámico / Animado', 'Oscuro / Tecnológico'].map(est => (
                          <SelectionButton 
                            key={est} 
                            label={est} 
                            selected={estilo === est} 
                            onClick={() => setEstilo(est)} 
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">¿Funcionalidades extras? (Opcional)</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Botón de WhatsApp', 'Pasarela de Pagos', 'Multilingüe', 'Base de Datos', 'Panel Autoadministrable', 'Autenticación de Usuarios'].map(func => (
                          <SelectionButton 
                            key={func} 
                            label={func} 
                            selected={funcionalidades.includes(func)} 
                            onClick={() => toggleFuncionalidad(func)} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: Presupuesto y Tiempos */}
                {step === 4 && (
                  <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">4. Detalles Finales</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">¿Para cuándo lo necesitas? *</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['Urgente', '1 Mes', '2 a 3 Meses', 'Sin prisa'].map(t => (
                          <SelectionButton 
                            key={t} 
                            label={t} 
                            selected={tiempo === t} 
                            onClick={() => setTiempo(t)} 
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">¿Rango de presupuesto aproximado? *</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Menor a $500', '$500 - $1,000', '$1,000 - $2,500', 'Mayor a $2,500'].map(pres => (
                          <SelectionButton 
                            key={pres} 
                            label={pres} 
                            selected={presupuesto === pres} 
                            onClick={() => setPresupuesto(pres)} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Form Navigation Controls */}
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between mt-8">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 text-gray-600 font-semibold hover:text-gray-900 transition"
                    >
                      &larr; Anterior
                    </button>
                  ) : (
                    <div></div> // Empty div for flex spacing
                  )}

                  {step < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStepValid()}
                      className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-sm hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Siguiente
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!isStepValid() || isSubmitting}
                      className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-sm hover:bg-green-700 transition flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Enviando...' : 'Finalizar y Enviar'}
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Direct WhatsApp Link */}
            <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between">
              <p className="text-sm text-gray-500">¿Prefieres algo más directo? Escríbeme:</p>
              <a
                href="https://wa.me/593986879932"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 sm:mt-0 inline-flex items-center text-green-600 font-bold hover:text-green-700 transition"
              >
                <svg className="w-6 h-6 mr-2 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

