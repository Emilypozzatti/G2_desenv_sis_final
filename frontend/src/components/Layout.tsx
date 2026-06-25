import { ClipboardList, HeartHandshake, LogOut, PawPrint, ShieldCheck, UserRound } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark"><PawPrint size={22} /></span>
          <span>Resgate Animal</span>
        </Link>

        <nav className="nav">
          <NavLink to="/"><PawPrint size={16} /> Animais</NavLink>
          {user && <NavLink to="/minhas-solicitacoes"><HeartHandshake size={16} /> Minhas solicitações</NavLink>}
          {user && <NavLink to="/resgate"><ClipboardList size={16} /> Registrar resgate</NavLink>}
          {user?.role === 'ADMIN' && (
            <NavLink to="/admin">
              <ShieldCheck size={16} />
              Admin
            </NavLink>
          )}
        </nav>

        <div className="account">
          {user ? (
            <>
              <span className="user-pill"><UserRound size={16} /> {user.name}</span>
              <button className="icon-button" type="button" onClick={logout} title="Sair">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link className="button ghost" to="/login">Entrar</Link>
              <Link className="button" to="/cadastro">
                <HeartHandshake size={16} />
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
