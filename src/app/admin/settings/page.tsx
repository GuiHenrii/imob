import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { 
  Settings, 
  Shield, 
  Bell, 
  Globe,
  Save
} from 'lucide-react';

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) {
    redirect('/login');
  }

  const user = JSON.parse(session.value);

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold tracking-tight mb-2">Configurações</h1>
            <p className="text-white/40 font-medium">Gerencie suas preferências e segurança da conta.</p>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
               <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                 <Shield className="w-5 h-5 text-blue-500" />
                 Perfil e Segurança
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2 block">Nome de Exibição</label>
                    <input type="text" defaultValue={user.name} className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 transition-all" />
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2 block">E-mail</label>
                    <input type="email" defaultValue={user.email} className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 transition-all" />
                  </div>
               </div>
               <div className="mt-8 pt-8 border-t border-white/5">
                  <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-2xl transition-all flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                  </button>
               </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl opacity-50">
               <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                 <Globe className="w-5 h-5 text-emerald-500" />
                 Configurações do Site (SaaS)
               </h3>
               <p className="text-sm text-white/40 italic">Funcionalidades de personalização de domínio e cores estarão disponíveis no plano Enterprise.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
