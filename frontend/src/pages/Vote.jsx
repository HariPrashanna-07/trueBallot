import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';

export default function Vote() {
  const { electionId } = useParams();
  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.get(`/elections/${electionId}`),
      api.get(`/elections/${electionId}/candidates`),
      api.get(`/votes/check/${electionId}`),
    ]).then(([e, c, v]) => {
      setElection(e.data);
      setCandidates(c.data);
      setHasVoted(v.data);
    });
  }, [electionId]);

  const handleVote = async () => {
    if (!selected) return;
    try {
      const { data } = await api.post('/votes', { electionId, candidateId: selected });
      setMessage(data);
      setHasVoted(true);
    } catch (err) {
      setMessage(err.response?.data || 'Failed to cast vote');
    }
  };

  if (!election) return <div className="min-h-screen bg-gray-50"><Navbar /><p className="p-6 text-gray-500">Loading...</p></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-1">{election.title}</h2>
        <p className="text-gray-500 mb-6">{election.description}</p>

        {hasVoted ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <p className="text-green-700 font-semibold text-lg">✓ You have already voted in this election.</p>
            <button onClick={() => navigate(`/results/${electionId}`)} className="mt-4 text-blue-600 hover:underline">
              View Results
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="font-medium text-gray-700 mb-2">Select a candidate:</p>
            {candidates.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelected(c.id)}
                className={`cursor-pointer border-2 rounded-xl p-4 transition ${
                  selected === c.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <p className="font-semibold text-gray-800">{c.name}</p>
                {c.party && <p className="text-sm text-gray-500">{c.party}</p>}
                {c.description && <p className="text-xs text-gray-400 mt-1">{c.description}</p>}
              </div>
            ))}
            {message && <p className="text-sm text-blue-700 mt-2">{message}</p>}
            <button
              onClick={handleVote}
              disabled={!selected}
              className="w-full mt-4 bg-blue-700 hover:bg-blue-800 disabled:bg-gray-300 text-white font-semibold py-3 rounded-lg transition"
            >
              Cast Vote
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
