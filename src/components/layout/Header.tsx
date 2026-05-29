
import { LogOut, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function Header() {
  const { logout } = useAuth();

  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 border-b border-gray-200 z-10">
      <div className="flex items-center">
        {/* Mobile menu button could go here */}
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-gray-400 hover:text-gray-500 relative">
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
        </button>
        <div className="h-6 w-px bg-gray-200 mx-2"></div>
        <button 
          onClick={logout}
          className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          <LogOut className="h-5 w-5 mr-2 text-gray-400" />
          Sign out
        </button>
      </div>
    </header>
  );
}
