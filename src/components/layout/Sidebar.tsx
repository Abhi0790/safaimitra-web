
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  MessageSquare, 
  Settings,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const { userData } = useAuth();

  

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Locations & Washrooms', path: '/dashboard/locations', icon: MapPin },
    { name: 'Cleaners', path: '/dashboard/cleaners', icon: Users },
    { name: 'Feedback & Submissions', path: '/dashboard/feedback', icon: MessageSquare },
  ];

  if (userData?.role === 'super_admin') {
    navItems.push({ name: 'Organizations', path: '/dashboard/organizations', icon: Settings });
  }

  return (
    <div className="flex flex-col w-64 bg-dark-900 text-gray-300 h-full border-r border-dark-800">
      <div className="flex items-center h-16 px-6 bg-dark-900 border-b border-dark-800">
        <ShieldCheck className="h-8 w-8 text-primary-500 mr-3" />
        <span className="text-xl font-bold text-white tracking-tight">SafaiMitra</span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-primary-600/10 text-primary-500' 
                    : 'text-gray-400 hover:bg-dark-800 hover:text-gray-200'
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-primary-500' : 'text-gray-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-dark-800">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
            {userData?.name?.charAt(0) || 'U'}
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">{userData?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{userData?.role.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
