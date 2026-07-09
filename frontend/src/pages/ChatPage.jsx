import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHistory } from '../redux/interactionSlice';
import ChatBox from '../components/ChatBox';
import InteractionCard from '../components/InteractionCard';
import { History } from 'lucide-react';

export default function ChatPage() {
  const dispatch = useDispatch();
  const { history, status } = useSelector((state) => state.interaction);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchHistory());
    }
  }, [status, dispatch]);

  return (
    <div className="flex w-full h-full">
      <div className="w-1/2 p-8 border-r border-gray-200 h-full flex flex-col bg-white">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">AI Assistant Chat</h2>
        <div className="flex-1 overflow-hidden">
          <ChatBox />
        </div>
      </div>
      <div className="w-1/2 p-8 bg-gray-50 overflow-y-auto h-full">
        <div className="flex items-center gap-2 mb-6 text-gray-800">
          <History size={20} className="text-gray-500" />
          <h2 className="text-xl font-semibold">Interaction History</h2>
        </div>
        {status === 'loading' && <p>Loading history...</p>}
        {history.length === 0 && status === 'succeeded' && <p className="text-gray-500 text-sm">No interactions logged yet.</p>}
        <div className="space-y-4">
          {history.map((interaction, idx) => (
            <InteractionCard key={interaction.id || idx} interaction={interaction} />
          ))}
        </div>
      </div>
    </div>
  );
}
