// NO ARQUIVO src/pages/CoursesPage.tsx
import { Link } from 'react-router-dom';

function CoursesPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white">
          <i className="fas fa-graduation-cap text-brand-green mr-3"></i> Cursos de Sustentabilidade
        </h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Aprenda a reciclar como um profissional com nossos vídeos e aulas gratuitas.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card de Curso 1 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <img src="https://placehold.co/400x200/A7F3D0/1F2937?text=Introdu%C3%A7%C3%A3o" alt="Introdução à Reciclagem" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-3">Reciclagem para Iniciantes</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Descubra os materiais recicláveis mais comuns e as regras básicas de separação.</p>
            <Link to="#" className="inline-block px-4 py-2 text-sm font-semibold rounded-full bg-brand-green text-white hover:bg-green-600 transition-colors">
              Iniciar Curso
            </Link>
          </div>
        </div>
        
        {/* Card de Curso 2 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <img src="https://placehold.co/400x200/A7F3D0/1F2937?text=V%C3%ADdeos" alt="Plásticos e Vidros" className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-3">O Guia do Plástico e Vidro</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Como limpar e preparar garrafas e potes para maximizar seus pontos.</p>
            <Link to="#" className="inline-block px-4 py-2 text-sm font-semibold rounded-full bg-brand-green text-white hover:bg-green-600 transition-colors">
              Iniciar Curso
            </Link>
          </div>
        </div>
        
        {/* Card de Curso 3 (bloqueado) */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden opacity-70">
          <div className="w-full h-48 bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
            <i className="fas fa-lock text-5xl text-gray-500"></i>
          </div>
          <div className="p-6">
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-3">Metais e Papéis Avançados</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Dicas de especialista para materiais mais difíceis (requer Nível 2).</p>
            <button disabled className="px-4 py-2 text-sm font-semibold rounded-full bg-gray-400 text-white cursor-not-allowed">
              Bloqueado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursesPage;