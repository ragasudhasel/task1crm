import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHistory } from '../redux/interactionSlice';
import Form from '../components/Form';
import InteractionCard from '../components/InteractionCard';
import { ListFilter } from 'lucide-react';

export default function LogInteraction() {
  const dispatch = useDispatch();
  const { history, status } = useSelector((state) => state.interaction);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchHistory());
    }
  }, [status, dispatch]);

  return (
    <div className="flex w-full h-full">
      <div className="w-1/2 p-8 overflow-y-auto border-r border-gray-200 bg-white">
        <Form />
      </div>
      <div className="w-1/2 p-8 bg-gray-50 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Recent Interactions</h2>
          <ListFilter size={20} className="text-gray-500" />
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
