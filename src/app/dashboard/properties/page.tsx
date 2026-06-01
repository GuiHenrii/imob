import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { Plus, Search, MoreVertical, Tag, Eye, LayoutGrid, List as ListIcon } from 'lucide-react';
import fs from 'fs';
import path from 'path';
import AddPropertyModal from '@/components/dashboard/AddPropertyModal';
import PropertyList from '@/components/dashboard/PropertyList';

export default async function BrokerPropertiesPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) redirect('/login');
  const user = JSON.parse(session.value);
  if (user.role === 'master') redirect('/admin');

  const propertiesPath = path.join(process.cwd(), 'src/data/properties.json');
  const allProperties = JSON.parse(fs.readFileSync(propertiesPath, 'utf8'));
  const myProperties = allProperties.filter((p: any) => p.brokerId === user.id);

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Meus Imóveis</h1>
              <p className="text-white/40">Gerencie seu portfólio completo.</p>
            </div>
            <AddPropertyModal />
          </div>

          <PropertyList initialProperties={myProperties} />
        </div>
      </main>
    </div>
  );
}
