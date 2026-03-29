import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';

export default function Elections() {
  const [elections, setElections] = useState([]);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/elections').then((r) => setElections(r.data));
  }, []);

  const statusColor = {
    ACTIVE: 'bg-green-100 text-green-700',
    UPCOMING: 'bg-yellow-100 text-yellow-700',
    CLOSED: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Elections</h2>
        {elections.length === 0 && (
          <p className="text-gray-500">No elections available.</p>
        )}
        <div className="grid gap-4">
          {elections.map((e) => (
            <div key={e.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{e.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{e.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(e.startTime).toLocaleString()} — {new Date(e.endTime).toLocaleString()}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColor[e.status]}`}>
                  {e.status}
                </span>
                {e.status === 'ACTIVE' && (
                  <button
                    onClick={() => navigate(`/vote/${e.id}`)}
                    className="bg-blue-700 hover:bg-blue-800 text-white text-sm px-4 py-1.5 rounded-lg transition"
                  >
                    Vote
                  </button>
                )}
                <button
                  onClick={() => navigate(`/results/${e.id}`)}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Results
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
