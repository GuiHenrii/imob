import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import fs from 'fs';
import path from 'path';
import AddBrokerModal from '@/components/dashboard/AddBrokerModal';
import BrokerList from '@/components/dashboard/BrokerList';

export default async function AdminBrokersPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) redirect('/login');
  
  const user = JSON.parse(session.value);
  if (user.role !== 'master') redirect('/dashboard');

  const brokersPath = path.join(process.cwd(), 'src/data/brokers.json');
  const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
  const brokers = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));
  const properties = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));

  const propertiesCounts = properties.reduce((acc: any, prop: any) => {
    acc[prop.brokerId] = (acc[prop.brokerId] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex bg-[#050505] min-h-screen text-white">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Administração</p>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Gestão de Corretores</h1>
              <p className="text-white/40">Gerencie acessos e perfis da sua equipe de vendas.</p>
            </div>
            <AddBrokerModal />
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
