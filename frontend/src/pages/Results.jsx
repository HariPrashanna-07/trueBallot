import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../api/axios';
import Navbar from '../components/Navbar';

const COLORS = ['#1d4ed8', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'];

export default function Results() {
  const { electionId } = useParams();
  const [results, setResults] = useState([]);
  const [election, setElection] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get(`/elections/${electionId}`),
      api.get(`/results/${electionId}`),
    ]).then(([e, r]) => {
      setElection(e.data);
      setResults(r.data);
    });
  }, [electionId]);

  const total = results.reduce((sum, r) => sum + r.voteCount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-1">{election?.title} — Results</h2>
        <p className="text-gray-500 mb-6">Total votes cast: {total}</p>

        {results.length === 0 ? (
          <p className="text-gray-500">No votes have been cast yet.</p>
        ) : (
          <>
            <div className="bg-white rounded-xl shadow p-6 mb-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={results} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="candidateName" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="voteCount" name="Votes" radius={[6, 6, 0, 0]}>
                    {results.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {[...results].sort((a, b) => b.voteCount - a.voteCount).map((r, i) => (
                <div key={r.candidateId} className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-blue-700">#{i + 1}</span>
                    <span className="font-medium text-gray-800">{r.candidateName}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{r.voteCount} votes</p>
                    <p className="text-sm text-gray-400">{total > 0 ? ((r.voteCount / total) * 100).toFixed(1) : 0}%</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
