'use client';

import { useState } from 'react';
import { Plus, X, Home, MapPin, Tag, Image as ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AddPropertyModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    neighborhood: '',
    price: '',
    stats: '',
    minIncome: 'R$ 10.000 - R$ 25.000',
    image: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/broker/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setIsOpen(false);
        setFormData({ title: '', neighborhood: '', price: '', stats: '', minIncome: 'R$ 10.000 - R$ 25.000', image: '' });
        router.refresh(); 
      } else {
        alert('Erro ao cadastrar o imóvel.');
      }
    } catch (err) {
      alert('Erro de conexão.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 px-6 py-3 rounded-2xl transition-all flex items-center gap-2 text-sm font-bold shadow-lg shadow-blue-500/20"
      >
        <Plus className="w-5 h-5" />
        Novo Imóvel
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto pt-20">
          <div className="bg-[#0A0A0A] border border-white/10 w-full max-w-xl rounded-3xl p-8 relative shadow-2xl my-8">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6">Cadastrar Novo Imóvel</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Título do Imóvel</label>
                <div className="relative">
                  <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                  <input 
                    type="text" required placeholder="Apartamento Luxo Vaca Brava"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    style={{ paddingLeft: '3rem' }}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pr-4 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Preço</label>
                   <div className="relative">
                     <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                     <input 
                       type="text" required placeholder="R$ 850.000"
                       value={formData.price}
                       onChange={e => setFormData({...formData, price: e.target.value})}
                       style={{ paddingLeft: '3rem' }}
                       className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pr-4 text-white focus:outline-none focus:border-blue-500"
                     />
                   </div>
                 </div>
                 <div>
                   <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Bairro</label>
                   <div className="relative">
                     <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                     <input 
                       type="text" required placeholder="Bueno"
                       value={formData.neighborhood}
                       onChange={e => setFormData({...formData, neighborhood: e.target.value})}
                       style={{ paddingLeft: '3rem' }}
                       className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pr-4 text-white focus:outline-none focus:border-blue-500"
                     />
                   </div>
                 </div>
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Quartos, Área, etc</label>
                <input 
                  type="text" required placeholder="3 Quartos • 89m² • Varanda"
                  value={formData.stats}
                  onChange={e => setFormData({...formData, stats: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Faturamento Mínimo Ideal</label>
                <select 
                  value={formData.minIncome}
                  onChange={e => setFormData({...formData, minIncome: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 appearance-none"
                >
                   <option value="Até R$ 10.000">Até R$ 10.000</option>
                   <option value="R$ 10.000 - R$ 25.000">R$ 10.000 - R$ 25.000</option>
                   <option value="R$ 25.000 - R$ 50.000">R$ 25.000 - R$ 50.000</option>
                   <option value="Acima de R$ 50.000">Acima de R$ 50.000</option>
                </select>
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">Link do Tour 360 (Opcional)</label>
                <input 
                  type="url" placeholder="https://matterport.com/..."
                  value={(formData as any).tour360 || ''}
                  onChange={e => setFormData({...formData, tour360: e.target.value} as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2 block ml-1">URL da Foto (Opcional)</label>
                <div className="relative">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                  <input 
                    type="url" placeholder="https://unsplash.com/foto.jpg"
                    value={formData.image}
                    onChange={e => setFormData({...formData, image: e.target.value})}
                    style={{ paddingLeft: '3rem' }}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pr-4 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl mt-6 transition-colors disabled:opacity-50"
              >
                {loading ? 'Salvando Imóvel...' : 'Publicar Imóvel'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
