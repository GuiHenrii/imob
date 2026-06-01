'use client';

import { useState } from 'react';
import { Search, MoreVertical, Tag, Eye, LayoutGrid, List as ListIcon, Trash2, Edit2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PropertyList({ initialProperties }: { initialProperties: any[] }) {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [properties, setProperties] = useState(initialProperties);
  const [editingProp, setEditingProp] = useState<any>(null);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const router = useRouter();

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.neighborhood.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja remover este imóvel do portfólio?')) return;
    
    try {
      const res = await fetch(`/api/broker/properties/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProperties(properties.filter(p => p.id !== id));
        router.refresh();
      } else {
        alert('Erro ao remover o imóvel.');
      }
    } catch (err) {
      alert('Erro de conexão.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditLoading(true);
    try {
      const res = await fetch(`/api/broker/properties/${editingProp.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProp)
      });
      if (res.ok) {
        setProperties(properties.map(p => p.id === editingProp.id ? editingProp : p));
        setEditingProp(null);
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
            placeholder="Buscar por título ou bairro..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '3rem' }}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
      </div>

      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-4"}>
        {filteredProperties.map((prop: any) => (
          <div key={prop.id} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all flex flex-col">
            <div className="h-56 relative overflow-hidden">
              <img src={prop.image} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 left-4" style={{ top: '1rem', left: '1rem' }}>
                 <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-white/10">
                    {prop.neighborhood}
                 </span>
              </div>
              <div className="absolute" style={{ top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                 <button onClick={() => handleDelete(prop.id)} className="bg-red-500 hover:bg-red-600 p-2 rounded-xl transition-all text-white shadow-lg" title="Remover">
                    <Trash2 className="w-4 h-4" />
                 </button>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{prop.title}</h3>
              <div className="flex items-center gap-2 text-white/40 text-sm mb-4">
                <Tag className="w-4 h-4" />
                {prop.price}
              </div>
              
              <div className="flex items-center gap-4 text-xs text-white/30 mb-6 pt-4 border-t border-white/5">
                 <div className="flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5" />
                    {prop.stats.split('•')[1] || prop.stats}
                 </div>
                 <div className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    84 views
                 </div>
                 {prop.tour360 && (
                   <div className="flex items-center gap-1.5 text-blue-400 font-bold" title="Possui Tour 360">
                      360°
                   </div>
                 )}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-3">
                 <button onClick={() => window.open(`/?prop=${prop.id}`, '_blank')} className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    Ver Site
                 </button>
                 <button onClick={() => setEditingProp(prop)} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-sm transition-all" title="Editar Imóvel">
                    Editar
                 </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProperties.length === 0 && (
          <div className="col-span-full py-12 text-center text-white/40 bg-white/5 rounded-3xl border border-white/10">
            Nenhum imóvel encontrado.
          </div>
        )}
      </div>

      {editingProp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto pt-20">
          <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-xl rounded-3xl p-8 relative shadow-2xl my-8">
            <button 
              onClick={() => setEditingProp(null)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6">Editar Imóvel</h2>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Título do Imóvel</label>
                <input 
                  type="text" required
                  value={editingProp.title}
                  onChange={e => setEditingProp({...editingProp, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Preço</label>
                   <input 
                     type="text" required
                     value={editingProp.price}
                     onChange={e => setEditingProp({...editingProp, price: e.target.value})}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                   />
                 </div>
                 <div>
                   <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Bairro</label>
                   <input 
                     type="text" required
                     value={editingProp.neighborhood}
                     onChange={e => setEditingProp({...editingProp, neighborhood: e.target.value})}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                   />
                 </div>
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Quartos, Área, etc</label>
                <input 
                  type="text" required
                  value={editingProp.stats}
                  onChange={e => setEditingProp({...editingProp, stats: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Link do Tour 360 (Opcional)</label>
                <input 
                  type="url"
                  value={editingProp.tour360 || ''}
                  onChange={e => setEditingProp({...editingProp, tour360: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">URL da Foto</label>
                <input 
                  type="url"
                  value={editingProp.image}
                  onChange={e => setEditingProp({...editingProp, image: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <button 
                type="submit" disabled={isEditLoading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl mt-6 transition-colors disabled:opacity-50"
              >
                {isEditLoading ? 'Salvando Imóvel...' : 'Salvar Alterações'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
