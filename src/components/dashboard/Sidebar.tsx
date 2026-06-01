'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  Settings, 
  LogOut, 
  PlusCircle,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  user: {
    name: string;
    role: string;
    avatar: string;
  };
}

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  const adminLinks = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Corretores', href: '/admin/brokers', icon: Users },
    { name: 'Leads Captados', href: '/admin/leads', icon: MessageSquare },
    { name: 'Configurações', href: '/admin/settings', icon: Settings },
  ];

  const brokerLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: TrendingUp },
    { name: 'Meus Imóveis', href: '/dashboard/properties', icon: Home },
    { name: 'Novos Leads', href: '/dashboard/leads', icon: MessageSquare },
  ];

  const links = user.role === 'master' ? adminLinks : brokerLinks;

  return (
    <aside className="w-72 h-screen sticky top-0 bg-[#0A0A0A] border-r border-white/5 flex flex-col">
      {/* Header / Logo */}
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10">
            <PlusCircle className="text-white w-6 h-6" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Imob OS</span>
        </div>
      </div>

      {/* User Info */}
      <div className="p-6">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center gap-4">
          <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium text-sm truncate">{user.name}</p>
            <p className="text-white/40 text-[10px] uppercase tracking-wider font-bold">
              {user.role === 'master' ? 'Administrador Master' : 'Corretor Premium'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-2 py-4">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${
                isActive 
                ? 'bg-blue-600/10 text-blue-500 border border-blue-500/10' 
                : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <link.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-500' : ''}`} />
              <span className="font-medium text-sm">{link.name}</span>
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/5">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium text-sm">Sair da Conta</span>
        </button>
      </div>
    </aside>
  );
}
