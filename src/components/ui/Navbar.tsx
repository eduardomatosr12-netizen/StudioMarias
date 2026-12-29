import { FC } from 'react';
import { useAuth } from '../lib/AuthContext';

export const Navbar: FC = () => {
  const { user, supabase } = useAuth();

  const handleLogout = () => supabase.auth.signOut();

  return (
    <nav className="navbar sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-pink-100">
      <div className="container flex items-center justify-between py-3">
        {/* Logo */}
        <div className="flex-shrink-0">
          <span className="text-2xl font-medium text-[#111111]">
            Studio Maria
            <span className="ml-1 text-pink-400">●</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sm text-[#111111] hover:text-pink-400">
            Início
          </Link>
          <Link to="/agendar" className="text-sm text-[#111111] hover:text-pink-400">
            Agendar
          </Link>
          <Link to="/minhas-consultas" className="text-sm text-[#111111] hover:text-pink-400">
            Minhas Consultas
          </Link>
        </div>

        {/* Usuário */}
        {user ? (
          <>
            <span className="ml-2 text-[#111111]">
              Bem‑vinda, {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="ml-2 bg-pink-400 text-white rounded-xl px-4 py-2 hover:bg-pink-500 focus:outline-none focus:ring-2 focus:ring-[var(--pink-500)]"
            >
              Sair
            </button>
          </>
        ) : (
          <Link to="/admin/login" className="text-sm text-[#111111] hover:text-pink-400">
            Painel Admin
          </Link>
        )}
      </div>
    </nav>
  );
};