"use client";

import { useState } from 'react';

export default function Portfolio() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const openModal = (id: string) => {
    setActiveModal(id);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    setZoomedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <section id="portafolio" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Proyectos Destacados
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Casos de éxito reales. Haz clic en cada proyecto para ver detalles, funcionamiento y tecnologías aplicadas.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Modal ABC Trigger */}
            <div onClick={() => openModal('modal-abc')} className="cursor-pointer group rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col">
              <div className="h-64 bg-gray-200 w-full relative overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/ventana de inicio abc.png" alt="Portada ABC Biotechnic" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition duration-300 flex items-center justify-center"></div>
              </div>
              <div className="p-8 flex-1 bg-white relative">
                <div className="absolute top-8 right-8 text-blue-500 opacity-0 group-hover:opacity-100 transition">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </div>
                <span className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2 block">Web Corporativa</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">ABC Biotechnic Solutions</h3>
                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                  Plataforma web profesional para la comercialización de ácido hipocloroso a nivel industrial...
                </p>
                <div className="text-blue-600 font-semibold text-sm">Ver detalles del proyecto &rarr;</div>
              </div>
            </div>

            {/* Modal Nancy Trigger */}
            <div onClick={() => openModal('modal-nancy')} className="cursor-pointer group rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col">
              <div className="h-64 bg-gray-200 w-full relative overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/ventana de inicio despensa.png" alt="Catálogo Despensa Nancy" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition duration-300"></div>
              </div>
              <div className="p-8 flex-1 bg-white relative">
                <div className="absolute top-8 right-8 text-blue-500 opacity-0 group-hover:opacity-100 transition">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </div>
                <span className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2 block">Aplicación Web / PWA</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Plataforma Despensa Nancy</h3>
                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                  Aplicación Web Progresiva con catálogo digital, carrito conectado a WhatsApp y un panel administrativo en la nube para gestionar productos y crédito de clientes.
                </p>
                <div className="text-blue-600 font-semibold text-sm">Ver detalles del proyecto &rarr;</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL ABC */}
      {activeModal === 'modal-abc' && (
        <div className="fixed inset-0 z-50 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl transform transition-transform duration-300">
            <div className="sticky top-0 bg-white px-8 py-5 border-b border-gray-100 flex justify-between items-center z-10">
              <h3 className="text-2xl font-bold text-gray-900">ABC Biotechnic Solutions</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-red-500 transition focus:outline-none">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <div className="p-8 space-y-8">
              <div className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-full object-cover" 
                  controls 
                  preload="metadata"
                  poster="/img/ventana de inicio abc.png"
                >
                  <source src="/videos/abc_explicativo.mp4" type="video/mp4" />
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                  <h4 className="text-xl font-bold text-gray-900">Sobre el proyecto</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Esta plataforma fue desarrollada desde cero para posicionar productos de ácido hipocloroso (HOCl) en el sector industrial, avícola y acuícola. El reto principal fue crear una interfaz que transmitiera extrema higiene, profesionalismo corporativo y que explicara detalles técnicos de manera clara.
                  </p>
                  <h4 className="text-xl font-bold text-gray-900 pt-4">Capturas de Pantalla</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      '/img/catalo de servicio abc .png',
                      '/img/consola del sistema abc.png',
                      '/img/enlaces_directos_wtps abc.png',
                      '/img/galeria videospng abc.png',
                      '/img/informacion de la empresa abc.png',
                      '/img/informacion de productos abc .png',
                      '/img/informacion de proyectos abc.png',
                      '/img/informacion legal abc.png',
                      '/img/mensajes privados a wptsapp abc.png',
                      '/img/namdeja de accesos rapidos abc.png',
                      '/img/solicitudes_de_compra abc.png',
                      '/img/ventana de inicio abc.png',
                      '/img/videos informativo abc .png'
                    ].map((src, i) => (
                      <div key={i} onClick={() => setZoomedImage(src)} className="bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-200 p-2 cursor-zoom-in hover:border-blue-400 hover:ring-2 hover:ring-blue-300 transition-all group relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt={`Captura ABC ${i + 1}`} className="w-full h-auto object-contain max-h-64 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        <div className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-fit">
                  <h4 className="font-bold text-gray-900 mb-4">Tecnologías</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-600"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span> HTML5 Semántico</li>
                    <li className="flex items-center text-gray-600"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span> Tailwind CSS</li>
                    <li className="flex items-center text-gray-600"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span> JavaScript Vainilla</li>
                    <li className="flex items-center text-gray-600"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span> Diseño Responsivo</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NANCY */}
      {activeModal === 'modal-nancy' && (
        <div className="fixed inset-0 z-50 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl transform transition-transform duration-300">
            <div className="sticky top-0 bg-white px-8 py-5 border-b border-gray-100 flex justify-between items-center z-10">
              <h3 className="text-2xl font-bold text-gray-900">Plataforma Despensa Nancy</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-red-500 transition focus:outline-none">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <div className="p-8 space-y-8">
              <div className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-full object-cover" 
                  controls 
                  preload="metadata"
                  poster="/img/ventana de inicio despensa.png"
                >
                  <source src="/videos/nancy_demo.mp4" type="video/mp4" />
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                  <h4 className="text-xl font-bold text-gray-900">Sobre la plataforma</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Recientemente migrada a una arquitectura moderna con <strong>Next.js 15</strong> y <strong>React 19</strong>, esta Aplicación Web Progresiva (PWA) digitaliza por completo una tienda de barrio.
                    Incluye un catálogo inteligente para clientes con pedidos vía WhatsApp y un panel administrativo avanzado para gestionar inventario, ventas y el &quot;Libro de Fiados&quot; digital con persistencia en tiempo real.
                  </p>
                  <h4 className="text-xl font-bold text-gray-900 pt-4">Características Clave</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      '/img/apartado de aministracion despensa.png',
                      '/img/apartado de busqueda despensa.png',
                      '/img/buzon de sugerencias despensa.png',
                      '/img/calculadora frontal de compras despensa.png',
                      '/img/inventario de productos administrador despensa.png',
                      '/img/libro de creditos despensa.png',
                      '/img/panel de agregado de producto despensa .png',
                      '/img/paneles de catalogo despensa.png',
                      '/img/ventana de inicio despensa.png'
                    ].map((src, i) => (
                      <div key={i} onClick={() => setZoomedImage(src)} className="bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-200 p-2 cursor-zoom-in hover:border-blue-400 hover:ring-2 hover:ring-blue-300 transition-all group relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt={`Característica Nancy ${i + 1}`} className="w-full h-auto object-contain max-h-64 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        <div className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-fit">
                  <h4 className="font-bold text-gray-900 mb-4">Arquitectura</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-600 text-sm"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3 shrink-0"></span> Next.js 15 & React 19</li>
                    <li className="flex items-center text-gray-600 text-sm"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3 shrink-0"></span> TypeScript & Tailwind CSS</li>
                    <li className="flex items-center text-gray-600 text-sm"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3 shrink-0"></span> Supabase (BaaS & Auth)</li>
                    <li className="flex items-center text-gray-600 text-sm"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3 shrink-0"></span> PWA (Offline Support)</li>
                    <li className="flex items-center text-gray-600 text-sm"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3 shrink-0"></span> WhatsApp Business API</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ZOOMED IMAGE OVERLAY */}
      {zoomedImage && (
        <div className="fixed inset-0 z-[60] bg-black bg-opacity-90 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setZoomedImage(null)}>
          <button onClick={() => setZoomedImage(null)} className="absolute top-6 right-6 text-white hover:text-red-500 focus:outline-none z-10 bg-black bg-opacity-50 rounded-full p-2 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <div className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center select-none" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white p-2 rounded-xl h-full w-full flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={zoomedImage} alt="Zoomed View" className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
