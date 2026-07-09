import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { logInteraction } from '../redux/interactionSlice';
import { Send } from 'lucide-react';

export default function Form() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    hcp_id: 1,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: "numeric", minute: "numeric"}),
    topic: '',
    sentiment: 'Positive',
    outcome: '',
    followup: '',
    summary: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(logInteraction(formData));
    setFormData({...formData, topic: '', outcome: '', followup: '', summary: ''});
    alert('Logged successfully');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
      <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-gray-800">Log New Interaction</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
        <input type="text" name="topic" value={formData.topic} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. Diabetes, Oncology" required/>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Sentiment</label>
        <select name="sentiment" value={formData.sentiment} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500">
          <option>Positive</option>
          <option>Neutral</option>
          <option>Negative</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Outcome</label>
        <input type="text" name="outcome" value={formData.outcome} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm p-2 border" placeholder="e.g. Samples Distributed" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up</label>
        <input type="text" name="followup" value={formData.followup} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm p-2 border" placeholder="e.g. Schedule product demo next week" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Summary / Materials Shared</label>
        <textarea name="summary" value={formData.summary} onChange={handleChange} rows="3" className="w-full border-gray-300 rounded-lg shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" placeholder="Discussed clinical trial results and shared brochure." />
      </div>
      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2">
        <Send size={18} /> Log Interaction
      </button>
    </form>
  );
}
