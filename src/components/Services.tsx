import { supabase } from '@/lib/supabaseClient';

// Define the shape of the data
type Paquete = {
  id: string;
  nombre: string;
  descripcion_corta: string;
  precio_base: number;
  tiempo_estimado: string;
  caracteristicas: string[];
};

export default async function Services() {
  const { data: paquetes, error } = await supabase
    .from('paquetes_servicios')
    .select('*')
    .eq('activo', true)
    .order('precio_base', { ascending: true });

  if (error) {
    console.error('Error fetching services:', error);
  }

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Soluciones a la medida de tu empresa
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Diseñamos y desarrollamos herramientas digitales enfocadas en dar resultados, desde presencia online hasta control interno.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {paquetes?.map((paquete: Paquete) => (
            <div key={paquete.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-lg transition duration-300 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 bg-blue-600 text-white font-bold px-4 py-1 rounded-bl-xl text-sm shadow-md">
                Desde ${paquete.precio_base}
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{paquete.nombre}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed flex-grow">{paquete.descripcion_corta}</p>
              <div className="text-sm font-semibold text-gray-500 mb-4 flex items-center bg-gray-50 w-fit px-3 py-1 rounded-full border border-gray-200">
                ⏱️ Est: {paquete.tiempo_estimado}
              </div>
              <ul className="space-y-2 text-gray-600 font-medium border-t border-gray-100 pt-4">
                {paquete.caracteristicas.map((c, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-blue-500 mr-2">✓</span> {c}
                  </li>
                ))}
              </ul>
              <a href="#contacto" className="mt-8 w-full block text-center bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white border border-blue-200 font-bold py-3 rounded-lg transition">
                Solicitar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
