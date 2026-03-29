import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    const role = user?.role;
    logout();
    navigate(role === 'ADMIN' ? '/admin/login' : '/voter/login');
  };

  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/elections" className="text-xl font-bold tracking-tight">TrueBallot</Link>
      <div className="flex items-center gap-6 text-sm">
        <Link to="/elections" className="hover:text-blue-200 transition">Elections</Link>
        {user?.role === 'ADMIN' && (
          <Link to="/admin" className="hover:text-blue-200 transition">Admin</Link>
        )}
        <span className="text-blue-300">{user?.username}</span>
        <button onClick={handleLogout} className="bg-blue-700 hover:bg-blue-600 px-3 py-1.5 rounded-lg transition">
          Logout
        </button>
      </div>
    </nav>
  );
}
