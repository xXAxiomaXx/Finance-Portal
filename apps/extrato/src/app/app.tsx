import { useEffect, useState } from 'react';
import { ArrowDownCircle, ArrowUpCircle, ShoppingBag, Home, DollarSign, Activity } from 'lucide-react';

export function App() {
  const [transacoes, setTransacoes] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/extrato').then(res => res.json()).then(setTransacoes);
  }, []);

  // Função auxiliar para escolher ícone baseado na categoria
  const getIcon = (categoria: string) => {
    switch (categoria) {
      case 'Alimentação': return <ShoppingBag size={18} />;
      case 'Moradia': return <Home size={18} />;
      case 'Salário': return <DollarSign size={18} />;
      default: return <Activity size={18} />;
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Últimos Lançamentos</h2>
          <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">30 dias</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Transação</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transacoes.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/50 transition duration-150">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${item.tipo === 'entrada' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {item.tipo === 'entrada' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                      </div>
                      <span className="font-medium text-gray-900">{item.descricao}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {getIcon(item.categoria)}
                      {item.categoria}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{item.data_formatada}</td>
                  <td className={`px-6 py-4 text-right font-bold ${item.tipo === 'entrada' ? 'text-green-600' : 'text-gray-800'}`}>
                    {item.tipo === 'saida' && '- '}
                    R$ {Math.abs(item.valor).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;