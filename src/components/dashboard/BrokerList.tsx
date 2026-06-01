'use client';

import { useState } from 'react';
import { Search, ExternalLink, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BrokerList({ initialBrokers, propertiesCounts }: { initialBrokers: any[], propertiesCounts: Record<string, number> }) {
  const [search, setSearch] = useState('');
  const [brokers, setBrokers] = useState(initialBrokers);
  const [editingBroker, setEditingBroker] = useState<any>(null);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const router = useRouter();

  const filteredBrokers = brokers.filter(b => 
    b.name.toLowerCase().includes(search.toLowerCase()) || 
    b.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja remover este corretor?')) return;
    
    try {
      const res = await fetch(`/api/admin/brokers/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBrokers(brokers.filter(b => b.id !== id));
        router.refresh();
      } else {
        alert('Erro ao remover.');
      }
    } catch (err) {
      alert('Erro de conexão.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditLoading(true);
    try {
      const res = await fetch(`/api/admin/brokers/${editingBroker.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingBroker)
      });
      if (res.ok) {
        setBrokers(brokers.map(b => b.id === editingBroker.id ? editingBroker : b));
        setEditingBroker(null);
        router.refresh();
      } else {
        alert('Erro ao salvar as edições.');
      }
    } catch (err) {
      alert('Erro de conexão.');
    } finally {
      setIsEditLoading(false);
    }
  };

  return (
    <>
      <div className="mb-8 flex gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar corretor por nome ou e-mail..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '3rem' }}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-white/30 text-xs uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-5 font-bold">Corretor</th>
                <th className="px-8 py-5 font-bold">E-mail</th>
                <th className="px-8 py-5 font-bold">Imóveis</th>
                <th className="px-8 py-5 font-bold text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredBrokers.map((broker: any) => (
                <tr key={broker.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-4 align-middle">
                    <div className="flex items-center gap-4">
                      <img src={broker.avatar} alt={broker.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
                      <div>
                        <p className="font-bold text-base text-white group-hover:text-blue-400 transition-colors">{broker.name}</p>
                        <p className="text-[10px] text-white/30 uppercase font-bold tracking-wider mt-1">ID: {broker.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4 align-middle text-sm text-white/60">{broker.email}</td>
                  <td className="px-8 py-4 align-middle">
                    <span className="bg-emerald-500/10 text-emerald-500 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-500/20">
                      {propertiesCounts[broker.id] || 0} Ativos
                    </span>
                  </td>
                  <td className="px-8 py-4 align-middle text-right">
                    <div className="flex justify-end items-center gap-2">
                      <button onClick={() => setEditingBroker(broker)} className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors text-white/40 hover:text-blue-400" title="Editar">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(broker.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-white/40 hover:text-red-400" title="Remover">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredBrokers.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-10 text-center text-white/40">
                    Nenhum corretor encontrado com "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingBroker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-md rounded-3xl p-8 relative shadow-2xl">
            <button 
              onClick={() => setEditingBroker(null)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6">Editar Corretor</h2>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Nome Completo</label>
                <input 
                  type="text" required
                  value={editingBroker.name}
                  onChange={e => setEditingBroker({...editingBroker, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">E-mail</label>
                <input 
                  type="email" required
                  value={editingBroker.email}
                  onChange={e => setEditingBroker({...editingBroker, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <button 
                type="submit" disabled={isEditLoading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl mt-6 transition-colors disabled:opacity-50"
              >
                {isEditLoading ? 'Salvando...' : 'Salvar Alterações'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
