export default function Hero() {
  return (
    <section id="inicio" className="bg-white py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 bg-blue-50 px-4 py-1.5 rounded-full">
          Ingeniería de Software a tu Alcance
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight max-w-4xl">
          Transformamos tu negocio con <span className="text-blue-600">soluciones digitales</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
          Desde páginas web corporativas de alta velocidad hasta sistemas de gestión a medida. Construimos la
          tecnología exacta que tu empresa necesita para escalar.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center w-full">
          <a href="#portafolio" className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-blue-700 transition shadow-lg text-center">
            Ver Proyectos Anteriores
          </a>
          <a href="#contacto" className="bg-white text-gray-700 border-2 border-gray-200 px-8 py-3.5 rounded-lg font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition text-center">
            Hablemos de tu idea
          </a>
        </div>
      </div>
    </section>
  );
}
