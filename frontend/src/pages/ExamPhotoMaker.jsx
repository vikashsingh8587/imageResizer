import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Loader2, UserCheck } from 'lucide-react';
import FileDropzone from '../components/common/FileDropzone';
import { apiService, downloadBlobFile } from '../services/api';

export default function ExamPhotoMaker() {
  const [files, setFiles] = useState([]);
  const [name, setName] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [targetKb, setTargetKb] = useState(40);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('name', name);
    formData.append('date_str', dateStr);
    formData.append('target_kb', targetKb);

    try {
      const res = await apiService.createExamPhoto(formData);
      downloadBlobFile(res.data, `exam_photo_${targetKb}kb.jpg`);
    } catch {
      alert('Failed to generate exam photo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>SSC & Exam Photo Maker with Name and Date Online — QuickFile Tools</title>
        <meta
          name="description"
          content="Add Name and Date of Photo (DOP) on passport size photo and resize between 20KB to 50KB for SSC, UPSC, Railway, and IBPS forms."
        />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <UserCheck className="w-6 h-6 text-indigo-600" />
            <h1 className="text-2xl font-bold text-slate-900">Exam Photo & Date Maker</h1>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Automatically resize to passport dimensions (350x450px), add Name & DOP strip, and set KB size.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <FileDropzone
              accept="image/*"
              multiple={false}
              files={files}
              onFilesSelected={setFiles}
              label="Upload your passport photo"
              sublabel="Clear front-facing photo recommended"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Candidate Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. VIKASH KUMAR"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Date of Photo (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 11-12-2026"
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Max File Size (KB)</label>
              <input
                type="number"
                value={targetKb}
                onChange={(e) => setTargetKb(e.target.value)}
                min="10"
                max="500"
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={files.length === 0 || loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
              {loading ? 'Generating Photo...' : 'Generate & Download Exam Photo'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}