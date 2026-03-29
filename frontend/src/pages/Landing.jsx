import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-800 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-3">TrueBallot</h1>
        <p className="text-blue-200 text-lg mb-12">Secure Electronic Voting Platform</p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {/* Voter Card */}
          <div
            onClick={() => navigate('/voter/login')}
            className="cursor-pointer bg-white rounded-2xl shadow-2xl p-8 w-64 hover:scale-105 transition-transform"
          >
            <div className="text-5xl mb-4">🗳️</div>
            <h2 className="text-xl font-bold text-blue-900 mb-2">Voter</h2>
            <p className="text-gray-500 text-sm">Cast your vote in active elections</p>
            <button className="mt-6 w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-lg transition">
              Voter Login
            </button>
          </div>

          {/* Admin Card */}
          <div
            onClick={() => navigate('/admin/login')}
            className="cursor-pointer bg-white rounded-2xl shadow-2xl p-8 w-64 hover:scale-105 transition-transform"
          >
            <div className="text-5xl mb-4">⚙️</div>
            <h2 className="text-xl font-bold text-blue-900 mb-2">Admin</h2>
            <p className="text-gray-500 text-sm">Manage elections and candidates</p>
            <button className="mt-6 w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2.5 rounded-lg transition">
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
