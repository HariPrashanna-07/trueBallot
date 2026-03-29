import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export function PrivateRoute({ children }) {
  const { token } = useAuthStore();
  return token ? children : <Navigate to="/" />;
}

export function AdminRoute({ children }) {
  const { token, user } = useAuthStore();
  if (!token) return <Navigate to="/" />;
  if (user?.role !== 'ADMIN') return <Navigate to="/elections" />;
  return children;
}
