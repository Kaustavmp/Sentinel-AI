import { Link } from 'react-router-dom';
import { AlertTriangle, BarChart3, Zap, Settings } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <span className="text-xl font-bold text-white">SentinelAI</span>
          </div>
          
          <div className="flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-white transition">
              Dashboard
            </Link>
            <Link to="/incidents" className="text-gray-300 hover:text-white transition">
              Incidents
            </Link>
            <Link to="/analytics" className="text-gray-300 hover:text-white transition flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </Link>
            <Link to="/agents" className="text-gray-300 hover:text-white transition flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Agents
            </Link>
            <button className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
