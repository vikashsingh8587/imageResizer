import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Wrench className="w-6 h-6 text-blue-400" />
          <span>QuickFile<span className="text-blue-400">Tools</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link to="/compress-image" className="hover:text-white transition">Compress Image</Link>
          <Link to="/exam-photo-maker" className="hover:text-white transition">Exam Photo</Link>
          <Link to="/image-to-pdf" className="hover:text-white transition">Image to PDF</Link>
          <Link to="/merge-pdf" className="hover:text-white transition">Merge PDF</Link>
        </div>
      </div>
    </nav>
  );
}