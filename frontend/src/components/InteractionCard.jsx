import { Calendar, Clock, User, HeartPulse, FileText } from 'lucide-react';

export default function InteractionCard({ interaction }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col space-y-3 mb-4 transition hover:shadow-md">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <User size={18} className="text-blue-500" /> HCP ID: {interaction.hcp_id || 'Unknown'}
        </h3>
        <span className="text-sm font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
          {interaction.sentiment || 'Neutral'}
        </span>
      </div>
      <div className="flex items-center text-sm text-gray-500 space-x-4">
        <div className="flex items-center gap-1"><Calendar size={14} /> {interaction.date}</div>
        <div className="flex items-center gap-1"><Clock size={14} /> {interaction.time}</div>
      </div>
      <div className="pt-2">
        <p className="text-sm text-gray-700 font-medium flex items-center gap-2">
          <HeartPulse size={16} className="text-red-400"/> Topic: {interaction.topic}
        </p>
      </div>
      <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 mt-2 border border-gray-100">
        <strong>Summary: </strong> {interaction.summary || 'No summary provided.'}
      </div>
      <div className="flex justify-between items-center text-sm mt-2">
        <p className="text-indigo-600 font-medium">Follow-up: {interaction.followup || 'None'}</p>
        <p className="text-green-600 font-medium">Outcome: {interaction.outcome || 'N/A'}</p>
      </div>
    </div>
  );
}
