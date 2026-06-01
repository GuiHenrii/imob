import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import { 
  MessageSquare, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink
} from 'lucide-react';

export default async function LeadsPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session_user');

  if (!session) {
    redirect('/login');
  }

  const user = JSON.parse(session.value);

  // Mock de leads vindos do WhatsApp Bot
  const leads = [
    { id: 1, name: 'João Silva', phone: '+55 (64) 9988-7766', interest: 'Residencial Amazon Life', status: 'Novo', time: '14:20' },
    { id: 2, name: 'Maria Oliveira', phone: '+55 (11) 91234-5678', interest: 'Studio Hub Bueno', status: 'Em Atendimento', time: 'Ontem' },
    { id: 3, name: 'Ricardo Santos', phone: '+55 (62) 98765-4321', interest: 'Loft Essence Leste', status: 'Concluído', time: '2 dias' },
  ];

  return (
    <div className="flex bg-[#050505] min-h-screen text-white font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Central de Leads</h1>
              <p className="text-white/40 font-medium">Contatos captados pelo Robô de Atendimento WhatsApp.</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl">
            <div className="p-8 border-b border-white/5 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/[0.02]">
              <div className="relative w-full md:w-96 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Pesquisar por nome ou telefone..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3 rounded-2xl transition-all text-sm font-medium">
                  <Filter className="w-4 h-4 text-white/40" />
                  Filtrar
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-white/30 text-[10px] uppercase tracking-[0.2em] border-b border-white/5 bg-white/[0.01]">
                    <th className="px-8 py-5 font-bold">Contato</th>
                    <th className="px-8 py-5 font-bold">Interesse</th>
                    <th className="px-8 py-5 font-bold">Status</th>
                    <th className="px-8 py-5 font-bold">Hora/Data</th>
                    <th className="px-8 py-5 font-bold text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                             <span className="text-blue-500 font-bold text-sm">{lead.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-bold text-sm text-white">{lead.name}</p>
                            <p className="text-[11px] text-white/30 font-medium">{lead.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm text-white/70">{lead.interest}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           {lead.status === 'Novo' && <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />}
                           {lead.status === 'Em Atendimento' && <Clock className="w-3 h-3 text-amber-500" />}
                           {lead.status === 'Concluído' && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                           <span className={`text-[11px] font-bold uppercase tracking-wider ${
                             lead.status === 'Novo' ? 'text-blue-400' : 
                             lead.status === 'Em Atendimento' ? 'text-amber-400' : 'text-emerald-400'
                           }`}>
                             {lead.status}
                           </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs text-white/30 font-medium">{lead.time}</td>
                      <td className="px-8 py-6 text-right">
                        <button className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 p-2.5 rounded-xl transition-all border border-emerald-500/10 flex items-center gap-2 ml-auto text-xs font-bold">
                           <MessageSquare className="w-4 h-4" />
                           WhatsApp
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-8 border-t border-white/5 bg-white/[0.01] text-center">
               <p className="text-white/20 text-xs">Os leads são sincronizados automaticamente em tempo real com a API do WhatsApp Bot.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
