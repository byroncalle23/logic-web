export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-3xl font-extrabold text-blue-700 tracking-tight">
              Logic<span className="text-gray-800">Web</span>
            </span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-600 hover:text-blue-600 font-medium transition">Inicio</a>
            <a href="#servicios" className="text-gray-600 hover:text-blue-600 font-medium transition">Servicios</a>
            <a href="#portafolio" className="text-gray-600 hover:text-blue-600 font-medium transition">Portafolio</a>
            <a href="#sobre-mi" className="text-gray-600 hover:text-blue-600 font-medium transition">Sobre Mí</a>
          </nav>
          <div>
            <a href="#contacto" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md">
              Cotizar Proyecto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
