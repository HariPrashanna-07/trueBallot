import { useEffect, useState } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';

const emptyElection = { title: '', description: '', startTime: '', endTime: '', status: 'UPCOMING' };
const emptyCandidate = { name: '', party: '', description: '' };

export default function Admin() {
  const [elections, setElections] = useState([]);
  const [electionForm, setElectionForm] = useState(emptyElection);
  const [editingId, setEditingId] = useState(null);
  const [selectedElection, setSelectedElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [candidateForm, setCandidateForm] = useState(emptyCandidate);
  const [message, setMessage] = useState('');

  const loadElections = () => api.get('/elections').then((r) => setElections(r.data));

  useEffect(() => { loadElections(); }, []);

  const loadCandidates = (id) => {
    setSelectedElection(id);
    api.get(`/elections/${id}/candidates`).then((r) => setCandidates(r.data));
  };

  const saveElection = async (e) => {
    e.preventDefault();
    const payload = {
      ...electionForm,
      startTime: electionForm.startTime ? electionForm.startTime + ':00' : '',
      endTime: electionForm.endTime ? electionForm.endTime + ':00' : '',
    };
    if (editingId) {
      await api.put(`/admin/elections/${editingId}`, payload);
      setMessage('Election updated');
    } else {
      await api.post('/admin/elections', payload);
      setMessage('Election created');
    }
    setElectionForm(emptyElection);
    setEditingId(null);
    loadElections();
  };

  const deleteElection = async (id) => {
    await api.delete(`/admin/elections/${id}`);
    loadElections();
    if (selectedElection === id) { setSelectedElection(null); setCandidates([]); }
  };

  const startEdit = (el) => {
    setEditingId(el.id);
    setElectionForm({
      title: el.title,
      description: el.description || '',
      startTime: el.startTime?.slice(0, 16) || '',
      endTime: el.endTime?.slice(0, 16) || '',
      status: el.status,
    });
  };

  const addCandidate = async (e) => {
    e.preventDefault();
    await api.post(`/admin/elections/${selectedElection}/candidates`, candidateForm);
    setCandidateForm(emptyCandidate);
    loadCandidates(selectedElection);
  };

  const deleteCandidate = async (id) => {
    await api.delete(`/admin/candidates/${id}`);
    loadCandidates(selectedElection);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6 space-y-8">
        <h2 className="text-2xl font-bold text-blue-900">Admin Panel</h2>
        {message && <p className="text-green-600 text-sm">{message}</p>}

        {/* Election Form */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-gray-700 mb-4">{editingId ? 'Edit Election' : 'Create Election'}</h3>
          <form onSubmit={saveElection} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border rounded-lg px-3 py-2 col-span-2" placeholder="Title" value={electionForm.title}
              onChange={(e) => setElectionForm({ ...electionForm, title: e.target.value })} required />
            <input className="border rounded-lg px-3 py-2 col-span-2" placeholder="Description" value={electionForm.description}
              onChange={(e) => setElectionForm({ ...electionForm, description: e.target.value })} />
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Start Time</label>
              <input type="datetime-local" className="border rounded-lg px-3 py-2 w-full" value={electionForm.startTime}
                onChange={(e) => setElectionForm({ ...electionForm, startTime: e.target.value })} required />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">End Time</label>
              <input type="datetime-local" className="border rounded-lg px-3 py-2 w-full" value={electionForm.endTime}
                onChange={(e) => setElectionForm({ ...electionForm, endTime: e.target.value })} required />
            </div>
            <select className="border rounded-lg px-3 py-2" value={electionForm.status}
              onChange={(e) => setElectionForm({ ...electionForm, status: e.target.value })}>
              <option>UPCOMING</option>
              <option>ACTIVE</option>
              <option>CLOSED</option>
            </select>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg transition">
                {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setElectionForm(emptyElection); }}
                  className="border border-gray-300 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Elections List */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-gray-700 mb-4">All Elections</h3>
          {elections.length === 0 && <p className="text-gray-400 text-sm">No elections yet.</p>}
          <div className="space-y-3">
            {elections.map((el) => (
              <div key={el.id} className={`border rounded-xl p-4 flex justify-between items-center cursor-pointer transition ${selectedElection === el.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                onClick={() => loadCandidates(el.id)}>
                <div>
                  <p className="font-medium text-gray-800">{el.title}</p>
                  <p className="text-xs text-gray-400">{el.status}</p>
                </div>
                <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => startEdit(el)} className="text-blue-600 hover:underline text-sm">Edit</button>
                  <button onClick={() => deleteElection(el.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Candidates */}
        {selectedElection && (
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-gray-700 mb-4">
              Candidates for: {elections.find((e) => e.id === selectedElection)?.title}
            </h3>
            <form onSubmit={addCandidate} className="flex flex-wrap gap-3 mb-4">
              <input className="border rounded-lg px-3 py-2 flex-1 min-w-32" placeholder="Name" value={candidateForm.name}
                onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })} required />
              <input className="border rounded-lg px-3 py-2 flex-1 min-w-32" placeholder="Party" value={candidateForm.party}
                onChange={(e) => setCandidateForm({ ...candidateForm, party: e.target.value })} />
              <input className="border rounded-lg px-3 py-2 flex-1 min-w-32" placeholder="Description" value={candidateForm.description}
                onChange={(e) => setCandidateForm({ ...candidateForm, description: e.target.value })} />
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                Add
              </button>
            </form>
            <div className="space-y-2">
              {candidates.length === 0 && <p className="text-gray-400 text-sm">No candidates yet.</p>}
              {candidates.map((c) => (
                <div key={c.id} className="flex justify-between items-center border border-gray-100 rounded-lg px-4 py-2">
                  <div>
                    <span className="font-medium text-gray-800">{c.name}</span>
                    {c.party && <span className="text-gray-400 text-sm ml-2">— {c.party}</span>}
                  </div>
                  <button onClick={() => deleteCandidate(c.id)} className="text-red-500 hover:underline text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
