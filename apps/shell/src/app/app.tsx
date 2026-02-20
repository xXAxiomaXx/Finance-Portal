import * as React from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import { Login } from './login';

// Imports Lazy dos Micro-frontends (Isso garante que só carregam se necessário)
const Extrato = React.lazy(() => import('extrato/Module'));
const Investimentos = React.lazy(() => import('investimentos/Module'));

export function App() {
  // Estado para saber se o usuário está logado
  // Dica: Em prod, você verificaria o localStorage aqui na inicialização
  const [token, setToken] = React.useState<string | null>(null);

  // Se não tiver token, mostra APENAS o login
  if (!token) {
    return <Login onLogin={(t) => setToken(t)} />;
  }

  // Se tiver token, mostra o Layout completo do Shell
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header do Shell */}
      <nav className="bg-blue-900 p-4 text-white shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-bold text-xl flex items-center gap-2">
             🏦 Portal Financeiro
          </div>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            <Link to="/extrato" className="hover:text-blue-200 transition">Extrato</Link>
            <Link to="/investimentos" className="hover:text-blue-200 transition">Investimentos</Link>
            <button 
              onClick={() => setToken(null)} 
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition"
            >
              Sair
            </button>
          </div>
        </div>
      </nav>

      {/* Área de Conteúdo (Onde os Micro-frontends aparecem) */}
      <main className="container mx-auto p-6">
        <React.Suspense fallback={<div className="text-center p-10">Carregando Módulo...</div>}>
          <Routes>
            <Route path="/" element={
              <div className="bg-white p-8 rounded shadow text-center">
                <h1 className="text-2xl font-bold text-gray-800">Bem-vindo ao Dashboard</h1>
                <p className="text-gray-600 mt-2">Selecione um módulo acima para começar.</p>
              </div>
            } />
            
            <Route path="/extrato" element={<Extrato />} />
            <Route path="/investimentos" element={<Investimentos />} />
          </Routes>
        </React.Suspense>
      </main>
    </div>
  );
}

export default App;