import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Wallet, PieChart as PieIcon } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:8000/investimentos')
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <div className="p-8 text-center animate-pulse">Carregando carteira...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Cards de Topo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600"><Wallet /></div>
          <div>
            <p className="text-sm text-gray-500">Patrimônio Total</p>
            <p className="text-2xl font-bold text-gray-800">R$ {data.resumo.total.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600"><TrendingUp /></div>
          <div>
            <p className="text-sm text-gray-500">Rendimento</p>
            <p className="text-2xl font-bold text-green-600">+{data.resumo.rendimento_mes}</p>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Evolução Patrimonial */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 flex gap-2 items-center"><TrendingUp size={18}/> Evolução 6 Meses</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.historico}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="mes" />
                <Tooltip />
                <Line type="monotone" dataKey="valor" stroke="#2563eb" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alocação */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 flex gap-2 items-center"><PieIcon size={18}/> Alocação</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.alocacao} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {data.alocacao.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2 text-sm text-gray-500">
            {data.alocacao.map((item: any, i: number) => (
              <span key={i} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}}></div> {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;