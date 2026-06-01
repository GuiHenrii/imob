import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { 
  Users, 
  Home, 
  TrendingUp, 
  Plus,
  Search,
  MoreVertical,
  ExternalLink,
  Shield
} from 'lucide-react';
import fs from 'fs';
import path from 'path';
import AddBrokerModal from '@/components/dashboard/AddBrokerModal';
import BrokerList from '@/components/dashboard/BrokerList';

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) {
    redirect('/login');
  }

  const user = JSON.parse(session.value);

  if (user.role !== 'master') {
    redirect('/dashboard');
  }

  // Carrega dados para o dashboard
  const brokersPath = path.join(process.cwd(), 'src/data/brokers.json');
  const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
  
  const brokers = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));
  const properties = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));

  const propertiesCounts = properties.reduce((acc: any, prop: any) => {
    acc[prop.brokerId] = (acc[prop.brokerId] || 0) + 1;
    return acc;
  }, {});

  const stats = [
    { name: 'Corretores Ativos', value: brokers.length - 1, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Imóveis Totais', value: properties.length, icon: Home, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Leads Gerados', value: '124', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="flex bg-[#050505] min-h-screen text-white">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Painel Administrativo</h1>
              <p className="text-white/40 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Bem-vindo ao controle central da Imob Experience
              </p>
            </div>
            <div className="flex gap-4">
               <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all flex items-center gap-2 text-sm font-medium">
                  <Search className="w-4 h-4 text-white/40" />
                  Buscar
               </button>
               <AddBrokerModal />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white/5 border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-white/20 transition-all">
                <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-7 h-7" />
                </div>
                <p className="text-white/40 text-sm font-medium mb-1">{stat.name}</p>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                
                {/* Efeito Visual */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all" />
              </div>
            ))}
          </div>

            <BrokerList 
              initialBrokers={brokers.filter((b: any) => b.role !== 'master')} 
              propertiesCounts={propertiesCounts} 
            />
        </div>
      </main>
    </div>
  );
}
