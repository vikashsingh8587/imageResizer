import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { apiService } from '../../services/api';

export default function Footer() {
  const [visitors, setVisitors] = useState(null);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem('qf_visited');
        const res = await apiService.trackVisitor(!alreadyCounted);
        setVisitors(res.data.total_visitors);

        if (!alreadyCounted) {
          sessionStorage.setItem('qf_visited', 'true');
        }
      } catch {
        console.error('Failed to fetch visitor count.');
      }
    };

    fetchVisitors();
  }, []);

  return (
    <footer className="bg-white border-t border-slate-200 mt-16 py-8 text-center text-sm text-slate-500">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-3">
        {visitors !== null && (
          <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <Users className="w-3.5 h-3.5 text-blue-600" />
            <span>Total Visitors: {visitors.toLocaleString('en-IN')}</span>
          </div>
        )}

        <div>
          <p className="font-medium text-slate-700">
            QuickFile Tools — Fast, Free & Secure File Utilities
          </p>
          <p className="mt-1 text-xs">
            All files are processed securely in memory and never saved on our servers.
          </p>
        </div>
      </div>
    </footer>
  );
}