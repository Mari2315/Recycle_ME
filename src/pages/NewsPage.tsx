// NO ARQUIVO src/pages/NewsPage.tsx
import { Link } from 'react-router-dom';

function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white">
          <i className="fas fa-globe text-brand-green mr-3"></i> Últimas Notícias
        </h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Fique por dentro das novidades sobre sustentabilidade e meio ambiente no Brasil e no mundo.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card de Notícia 1 */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <img src="https://placehold.co/600x400/34D399/FFFFFF?text=Not%C3%ADcia+1" alt="Redução de carbono" className="w-full h-56 object-cover" />
          <div className="p-6">
            <span className="text-xs font-semibold uppercase text-brand-green">Meio Ambiente</span>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mt-2 mb-3">Grandes cidades brasileiras alcançam meta de redução de carbono.</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">Um novo relatório mostra que a iniciativa de coleta seletiva porta-a-porta foi crucial...</p>
            <Link to="#" className="text-brand-green font-semibold text-sm hover:underline">
              Leia Mais <i className="fas fa-arrow-right ml-1"></i>
            </Link>
          </div>
        </article>
        
        {/* Card de Notícia 2 */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <img src="https://placehold.co/600x400/34D399/FFFFFF?text=Not%C3%ADcia+2" alt="Tecnologia na reciclagem" className="w-full h-56 object-cover" />
          <div className="p-6">
            <span className="text-xs font-semibold uppercase text-brand-green">Tecnologia</span>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mt-2 mb-3">Startup usa IA para classificar resíduos em 0.5 segundos.</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">O futuro da separação está na automatização, com ganhos de eficiência de 300%...</p>
            <Link to="#" className="text-brand-green font-semibold text-sm hover:underline">
              Leia Mais <i className="fas fa-arrow-right ml-1"></i>
            </Link>
          </div>
        </article>
        
        {/* Card de Notícia 3 */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <img src="https://placehold.co/600x400/34D399/FFFFFF?text=Not%C3%ADcia+3" alt="Parceria empresarial" className="w-full h-56 object-cover" />
          <div className="p-6">
            <span className="text-xs font-semibold uppercase text-brand-green">Economia Circular</span>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mt-2 mb-3">Parceria com supermercados aumenta volume de plástico reciclado.</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">Novos pontos de coleta foram instalados em mais de 500 lojas parceiras...</p>
            <Link to="#" className="text-brand-green font-semibold text-sm hover:underline">
              Leia Mais <i className="fas fa-arrow-right ml-1"></i>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export default NewsPage;