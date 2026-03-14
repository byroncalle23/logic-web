export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="text-2xl font-extrabold text-white tracking-tight">
            Logic<span className="text-blue-500">Web</span>
          </span>
          <p className="text-gray-400 text-sm mt-2">Soluciones digitales. Ingeniería y Desarrollo.</p>
        </div>
        <div className="text-gray-500 text-sm font-medium">
          &copy; 2026 Byron Dev. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
