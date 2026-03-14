export default function About() {
  return (
    <section id="sobre-mi" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-5/12">
            <div className="aspect-[4/5] sm:aspect-square bg-gray-200 rounded-3xl relative overflow-hidden flex items-center justify-center border-4 border-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/img/byron.png" 
                alt="Byron - Desarrollador de Software" 
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>
          </div>
          <div className="w-full lg:w-7/12 space-y-6">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Conoce al Desarrollador</span>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Hola, soy Byron.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Combinando mi formación académica en Ingeniería de Software con experiencia práctica en el mundo
              real, mi objetivo es construir tecnología que funcione como el motor de tu negocio.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Entiendo que detrás de cada página web o base de datos hay objetivos comerciales claros:
              automatizar procesos, mejorar la imagen de marca o aumentar ventas. Por eso, aplico principios
              sólidos de arquitectura de software para entregarte soluciones que no solo se ven modernas, sino
              que son rápidas, seguras y altamente funcionales.
            </p>
            <div className="pt-6">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Tecnologías y Herramientas</h4>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg shadow-sm">HTML5 & CSS3</span>
                <span className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg shadow-sm">JavaScript (ES6+)</span>
                <span className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg shadow-sm">Tailwind CSS</span>
                <span className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg shadow-sm">PostgreSQL</span>
                <span className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg shadow-sm">Supabase (BaaS)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
