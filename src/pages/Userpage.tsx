// NO ARQUIVO src/pages/UserPage.tsx

function UserPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      {/* Título Principal */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white">
          <i className="fas fa-user-circle text-brand-green mr-3"></i> Meu Painel Recycle_me
        </h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Acompanhe seu progresso, pontos e conquistas.</p>
      </header>
      
      {/* Seção de Métricas (Início do Vibe Duolingo) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-brand-green">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Pontos Totais</p>
          <p className="text-4xl font-bold text-brand-dark dark:text-white mt-1">4.520</p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-brand-green">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Material Reciclado (kg)</p>
          <p className="text-4xl font-bold text-brand-dark dark:text-white mt-1">128.7</p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-brand-green">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Conquistas Desbloqueadas</p>
          <p className="text-4xl font-bold text-brand-dark dark:text-white mt-1">5 / 12</p>
        </div>
      </section>

      {/* Exemplo de Seção de Conquistas */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-brand-dark dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Conquistas Recentes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
          <div className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <i className="fas fa-leaf text-4xl text-yellow-500 mb-2"></i>
            <p className="text-sm font-medium text-center dark:text-white">Iniciante Verde</p>
            <p className="text-xs text-gray-500">Reciclou 10kg</p>
          </div>
           <div className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <i className="fas fa-bolt text-4xl text-blue-500 mb-2"></i>
            <p className="text-sm font-medium text-center dark:text-white">Economia Rápida</p>
            <p className="text-xs text-gray-500">5 Pontos em 1 dia</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 rounded-lg opacity-50">
            <i className="fas fa-lock text-4xl text-gray-400 mb-2"></i>
            <p className="text-sm font-medium text-center dark:text-white">Mestre Plástico</p>
            <p className="text-xs text-gray-500">Bloqueado</p>
          </div>
          {/* Adicione mais cards de conquistas aqui */}
        </div>
      </section>
      
      {/* Gráfico de Progresso (apenas placeholder) */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-brand-dark dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Progresso Mensal</h2>
        <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300">
          Placeholder para Gráfico de Reciclagem
        </div>
      </section>

    </div>
  );
}

export default UserPage;