import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';

// Importação das páginas e componentes
import App from './App.tsx';
import HomePage from './pages/HomePage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';
import MapPage from './pages/MapPage.tsx';
import UserPage from './pages/Userpage.tsx';        // Usando UserPage.tsx
import CoursesPage from './pages/CoursesPage.tsx';   // Nova página de Cursos
import NewsPage from './pages/NewsPage.tsx';         // Nova página de Notícias
import ProtectedRoute from './components/ProtectedRoute.tsx';

import './index.css';

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />, // App.tsx é o Layout principal (Header, Footer, etc.)
      children: [
        // ROTAS PÚBLICAS
        { path: "/", element: <HomePage /> },
        { path: "/cursos", element: <CoursesPage /> },
        { path: "/noticias", element: <NewsPage /> },

        // ROTAS DE AUTENTICAÇÃO
        { path: "/login", element: <LoginPage /> },
        { path: "/cadastro", element: <RegisterPage /> },
        
        // ROTAS PROTEGIDAS (Apenas para usuários logados)
        {
          path: "/mapa",
          element: (<ProtectedRoute><MapPage /></ProtectedRoute>),
        },
        {
          // Rota para o painel do usuário
          path: "/perfil", 
          element: (<ProtectedRoute><UserPage /></ProtectedRoute>),
        },
      ],
    },
  ],
  {
    basename: "/recycle-me/",
  }
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* O AuthProvider deve envolver o RouterProvider para que todas as rotas tenham acesso ao contexto */}
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
);
