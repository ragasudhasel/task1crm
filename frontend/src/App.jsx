import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LogInteraction from './pages/LogInteraction';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <div className="flex-1 flex overflow-hidden">
        <Routes>
          <Route path="/" element={<LogInteraction />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
