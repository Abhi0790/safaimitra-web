import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Plus, UserCircle } from 'lucide-react';

interface Cleaner {
  uid: string;
  name: string;
  email: string;
  status: string;
}

export default function Cleaners() {
  const { userData } = useAuth();
  const [cleaners, setCleaners] = useState<Cleaner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCleaners();
  }, [userData]);

  const fetchCleaners = async () => {
    if (!userData?.tenantId) return;
    try {
      const q = query(
        collection(db, 'users'), 
        where('tenantId', '==', userData.tenantId),
        where('role', '==', 'cleaner')
      );
      const querySnapshot = await getDocs(q);
      const fetched: Cleaner[] = [];
      querySnapshot.forEach((doc) => {
        fetched.push({ uid: doc.id, ...doc.data() } as Cleaner);
      });
      setCleaners(fetched);
    } catch (error) {
      console.error("Error fetching cleaners:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold text-gray-900">Cleaners</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage cleaning staff, view their assignments, and track performance.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Cleaner
          </button>
        </div>
      </div>

      {/* Cleaners List */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full py-10 text-center text-gray-500">Loading cleaners...</div>
        ) : cleaners.length === 0 ? (
          <div className="col-span-full py-10 text-center text-gray-500">No cleaners found. Add one to get started.</div>
        ) : (
          cleaners.map((cleaner) => (
            <div key={cleaner.uid} className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
              <div className="p-6 flex flex-col items-center text-center">
                <UserCircle className="h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">{cleaner.name || 'Unnamed Cleaner'}</h3>
                <p className="text-sm text-gray-500">{cleaner.email}</p>
                <span className="mt-4 px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  {cleaner.status || 'Active'}
                </span>
              </div>
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                <div className="flex justify-between items-center w-full text-sm font-medium text-primary-600">
                  <button className="hover:text-primary-800">View Assignments</button>
                  <button className="hover:text-primary-800">Edit Profile</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
