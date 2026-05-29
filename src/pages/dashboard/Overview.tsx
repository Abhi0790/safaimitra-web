
import { useAuth } from '../../contexts/AuthContext';
import { Activity, CheckCircle, AlertTriangle, Users } from 'lucide-react';

export default function Overview() {
  const { userData } = useAuth();

  const stats = [
    { name: 'Total Locations', stat: '12', icon: Activity, color: 'bg-blue-500' },
    { name: 'Cleaners Active', stat: '45', icon: Users, color: 'bg-green-500' },
    { name: 'SLA Compliance', stat: '98.2%', icon: CheckCircle, color: 'bg-primary-500' },
    { name: 'Open Issues', stat: '3', icon: AlertTriangle, color: 'bg-red-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {userData?.name}. Here is what's happening today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-md ${item.color} bg-opacity-10`}>
                    <item.icon className={`h-6 w-6 ${item.color.replace('bg-', 'text-')}`} aria-hidden="true" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">{item.stat}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Additional charts will go here in Phase 3 */}
      <div className="mt-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics (Coming Soon)</h2>
        <div className="h-64 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">Charts will be populated in Phase 3</span>
        </div>
      </div>
    </div>
  );
}
