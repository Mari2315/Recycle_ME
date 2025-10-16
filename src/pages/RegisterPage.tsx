import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// Não precisamos de useAuth aqui, pois o cadastro só redireciona.

function RegisterPage() {
 const [showPassword, setShowPassword] = useState(false);
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState<string | null>(null);

 const navigate = useNavigate();

const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
 event.preventDefault();
 setLoading(true);
 setError(null);

try {
// 1. LIGUE PARA O SEU BACKEND AQUI!
const response = await fetch('http://localhost:3000/auth/register', {
 method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ name, email, password }),
 });

 const data = await response.json();
if (!response.ok) {
 throw new Error(data.message || 'Erro ao tentar cadastrar');
 }

// SUCESSO!
 alert('Cadastro realizado com sucesso! Faça login para continuar.');
 navigate('/login', { replace: true });

 } catch (err: unknown) { // CORRIGIDO: usa 'unknown' em vez de 'any'
 // Type Guard: Verifica se o erro é um objeto e tem a propriedade 'message'
 if (err instanceof Error) {
  setError(err.message);
 } else {
 // Para outros tipos de erro (como strings ou objetos não-Error)
 setError('Ocorreu um erro desconhecido.'); 
 }
 } finally {

  setLoading(false);

 }
};

return (
 <main className="min-h-screen flex items-center justify-center bg-brand-cream dark:bg-brand-dark p-4">
<div className="max-w-4xl w-full grid md:grid-cols-2 rounded-2xl shadow-2xl overflow-hidden bg-white dark:bg-gray-900 border-t border-l border-gray-100 dark:border-gray-700/50 border-b border-r border-gray-300 dark:border-black/20">

<div className="hidden md:block">
<img 
 src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1913&auto=format&fit=crop" 
 alt="Mãos a segurar um punhado de terra com uma planta a brotar"
className="w-full h-full object-cover"
 />
 </div>

<div className="p-8 md:p-12">
<div className="text-center mb-8">
 <Link to="/" className="inline-block text-2xl font-extrabold tracking-tighter text-brand-dark dark:text-white">
♻️ RECYCLE_ME
 </Link>
<h1 className="mt-4 text-3xl font-bold text-brand-dark dark:text-white">Crie sua Conta</h1>
 <p className="text-gray-500 dark:text-gray-400 mt-2">Comece sua jornada de sustentabilidade hoje!</p>
</div>

<form onSubmit={handleSubmit}>
{error && (
 <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-md relative mb-4" role="alert">
 <span className="block sm:inline">{error}</span>
 </div>
 )}
 <div className="space-y-6">
                {/* Campo Nome */}
 <div>
<label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nome Completo</label>
<div className="mt-1 relative">
 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i className="fas fa-user text-gray-400"></i></div>
 <input type="text" id="name" name="name" required placeholder="Seu nome"
className="block w-full pl-10 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"
 value={name}
 onChange={(e) => setName(e.target.value)}
 />
</div>
</div>
                {/* Campo Email */}
<div>
<label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
 <div className="mt-1 relative">
 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i className="fas fa-envelope text-gray-400"></i></div>
 <input type="email" id="email" name="email" required placeholder="seu@email.com"
 className="block w-full pl-10 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
/>
 </div>
</div>
                {/* Campo Senha */}
<div>
<label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Senha</label>
<div className="mt-1 relative">
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i className="fas fa-lock text-gray-400"></i></div>
<input type={showPassword ? 'text' : 'password'} id="password" name="password" required placeholder="Crie uma senha segura"
className="block w-full pl-10 pr-10 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"
value={password}
onChange={(e) => setPassword(e.target.value)}
 />
<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-brand-green">
 <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
 </button>
 </div>
 </div>
 <div>
 <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-bold text-white bg-brand-green hover:scale-105 transform transition-all duration-300 btn-glow-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:opacity-50 disabled:cursor-not-allowed">
 {loading ? 'Cadastrando...' : 'Cadastrar'}
 </button>
 </div>
 </div>
 </form>
          
          <div className="mt-8 text-center">
            <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Já tem uma conta?{' '}
                         <Link to="/login" className="font-medium text-brand-green hover:underline">Faça Login</Link>
            </p>
          </div>
 </div>
 </div>
 </main>
 );
}

export default RegisterPage;