import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { 
  MessageSquare, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink,
  Users
} from 'lucide-react';

export default async function AdminLeadsPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) {
    redirect('/login');
  }

  const user = JSON.parse(session.value);
  if (user.role !== 'master') redirect('/dashboard/leads');

  const leads = [
    { id: 1, name: 'João Silva', phone: '+55 (64) 9988-7766', interest: 'Residencial Amazon Life', broker: 'Guilherme Corretor', status: 'Novo', time: '14:20' },
    { id: 2, name: 'Maria Oliveira', phone: '+55 (11) 91234-5678', interest: 'Studio Hub Bueno', broker: 'Léo Churrascaria', status: 'Em Atendimento', time: 'Ontem' },
    { id: 3, name: 'Ricardo Santos', phone: '+55 (62) 98765-4321', interest: 'Loft Essence Leste', broker: 'Guilherme Corretor', status: 'Concluído', time: '2 dias' },
  ];

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Monitor de Leads Global</h1>
              <p className="text-white/40 font-medium">Visão geral de todos os contatos captados pela plataforma.</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl">
            <div className="p-8 border-b border-white/5 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/[0.02]">
              <div className="relative w-full md:w-96 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Pesquisar leads..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3 rounded-2xl transition-all text-sm font-medium">
                  <Users className="w-4 h-4 text-white/40" />
                  Todos Corretores
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-white/30 text-[10px] uppercase tracking-[0.2em] border-b border-white/5 bg-white/[0.01]">
                    <th className="px-8 py-5 font-bold">Contato</th>
                    <th className="px-8 py-5 font-bold">Imóvel / Corretor</th>
                    <th className="px-8 py-5 font-bold">Status</th>
                    <th className="px-8 py-5 font-bold">Captado em</th>
                    <th className="px-8 py-5 font-bold text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                             <span className="text-purple-500 font-bold text-sm">{lead.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-bold text-sm text-white">{lead.name}</p>
                            <p className="text-[11px] text-white/30 font-medium">{lead.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm text-white/70">{lead.interest}</p>
                        <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mt-0.5">{lead.broker}</p>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                             lead.status === 'Novo' ? 'bg-blue-500/10 text-blue-400' : 
                             lead.status === 'Em Atendimento' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                           }`}>
                             {lead.status}
                           </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs text-white/30 font-medium">{lead.time}</td>
                      <td className="px-8 py-6 text-right">
                        <button className="text-white/40 hover:text-white transition-colors">
                           <ExternalLink className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
