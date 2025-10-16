import { createContext, useContext, useState, ReactNode } from 'react';
// IMPORTANTE: Removemos 'React' e 'useEffect' da importação, pois o linter reclamou

// --- Tipos de Dados ---

// 1. Tipo para o objeto de usuário logado
type User = {
  uid: string;
  email: string;
  // Adicione outras propriedades do seu backend (e.g., name, points) aqui
} | null; // Pode ser um objeto User ou null (deslogado)

// 2. Tipo para o Contexto de Autenticação
type AuthContextType = {
  user: User; // CORRIGIDO: Propriedade 'user' adicionada
  login: (email: string, password: string) => Promise<void>;
  logout: () => void; // CORRIGIDO: Propriedade 'logout' adicionada
  isAuthReady: boolean; // CORRIGIDO: Propriedade 'isAuthReady' adicionada
};

// --- Criação e Hook ---

// Valor padrão do contexto (tipos definidos acima)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hook para uso fácil do contexto (uso no App.tsx e Header)
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// --- Componente Provider ---

// Propriedades esperadas pelo AuthProvider (apenas filhos React)
type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  // Estado de Autenticação:
  const [user, setUser] = useState<User>(null);
  
  // Estado de Prontidão: O App.tsx espera que isso seja 'true' para carregar o conteúdo principal.
  const [isAuthReady, setIsAuthReady] = useState(false);
  
  // No futuro, aqui você fará a inicialização do Firebase/API para verificar se há um usuário logado.
  // Por enquanto, simulamos o carregamento:
  useState(() => {
      // Simula o tempo de verificação inicial
      setTimeout(() => {
          // Aqui você verificaria o token ou cookie de sessão.
          // Por enquanto, apenas marca como pronto.
          setIsAuthReady(true);
      }, 500);
  });

  // Função de Login (Simulação)
   const login = async (email: string, _password: string) => {
    console.log(`Tentativa de Login: ${email}`);
    // **Atenção:** A lógica real de login deve ser implementada aqui, 
    // com uma chamada para a sua API (similar ao que está no LoginPage.tsx)
    try {
        // Exemplo: Simular um sucesso com um token fake
        const mockUser: User = { uid: 'user-123', email: email };
        setUser(mockUser);
    } catch (_error) {
        throw new Error("Falha na autenticação. Verifique suas credenciais.");
    }
  };

  // Função de Logout (Simulação)
  const logout = () => {
    // **Atenção:** A lógica real de logout deve ser implementada aqui (limpar token/sessão).
    setUser(null);
  };


  const value = {
    user,
    login,
    logout,
    isAuthReady,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}