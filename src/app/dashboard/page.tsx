import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { 
  Home, 
  Plus,
  Search,
  MoreVertical,
  MapPin,
  Tag,
  Eye,
  MessageSquare,
  TrendingUp,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import fs from 'fs';
import path from 'path';
import AddPropertyModal from '@/components/dashboard/AddPropertyModal';
import PropertyList from '@/components/dashboard/PropertyList';

export default async function BrokerDashboard() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) {
    redirect('/login');
  }

  const user = JSON.parse(session.value);

  // Se for admin master, manda pro painel certo
  if (user.role === 'master') {
    redirect('/admin');
  }

  // Carrega apenas os imóveis deste corretor
  const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
  const allProperties = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));
  const myProperties = allProperties.filter((p: any) => p.brokerId === user.id);

  const stats = [
    { name: 'Meus Imóveis', value: myProperties.length, icon: Home, color: 'text-blue-500' },
    { name: 'Visualizações', value: '1.2k', icon: Eye, color: 'text-emerald-500' },
    { name: 'Contatos/Leads', value: '18', icon: MessageSquare, color: 'text-purple-500' },
  ];

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Workspace Corretor</p>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Meus Imóveis</h1>
              <p className="text-white/40">Gerencie seu portfólio e acompanhe suas vendas.</p>
            </div>
            <div className="flex gap-4">
               <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                  <button className="p-2 bg-white/10 rounded-lg text-white"><LayoutGrid className="w-4 h-4" /></button>
                  <button className="p-2 text-white/40 hover:text-white transition-colors"><ListIcon className="w-4 h-4" /></button>
               </div>
               <AddPropertyModal />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white/5 border border-white/10 p-8 rounded-3xl group hover:border-blue-500/30 transition-all">
                <div className="flex justify-between items-start mb-6">
                   <div className={`${stat.color} bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center`}>
                     <stat.icon className="w-6 h-6" />
                   </div>
                   <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
                      <TrendingUp className="w-3 h-3" />
                      +12%
                   </div>
                </div>
                <p className="text-white/40 text-sm font-medium mb-1">{stat.name}</p>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
              </div>
            ))}
          </div>

          <PropertyList initialProperties={myProperties} />
        </div>
      </main>
    </div>
  );
}
