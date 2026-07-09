import { Link, useLocation } from 'react-router-dom';
import { MessageSquare, FileText } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const navItems = [
    { name: 'Log Interaction (Form)', path: '/', icon: FileText },
    { name: 'AI Chat Logging', path: '/chat', icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col h-full">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">AI CRM HCP</h1>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
