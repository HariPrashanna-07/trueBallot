import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import VoterLogin from './pages/VoterLogin';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import Elections from './pages/Elections';
import Vote from './pages/Vote';
import Results from './pages/Results';
import Admin from './pages/Admin';
import { PrivateRoute, AdminRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/voter/login" element={<VoterLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/elections" element={<PrivateRoute><Elections /></PrivateRoute>} />
        <Route path="/vote/:electionId" element={<PrivateRoute><Vote /></PrivateRoute>} />
        <Route path="/results/:electionId" element={<PrivateRoute><Results /></PrivateRoute>} />
        <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
