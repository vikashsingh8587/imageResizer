import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Loader2, Sliders } from 'lucide-react';
import FileDropzone from '../components/common/FileDropzone';
import { apiService, downloadBlobFile } from '../services/api';

export default function CompressImage() {
  const [files, setFiles] = useState([]);
  const [targetKb, setTargetKb] = useState(50);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('target_kb', targetKb);
    if (width) formData.append('width', width);
    if (height) formData.append('height', height);

    try {
      const res = await apiService.compressImage(formData);
      downloadBlobFile(res.data, `compressed_${targetKb}kb.jpg`);
    } catch {
      alert('Failed to compress image. Check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Compress Image to 20KB, 50KB Online Free — QuickFile Tools</title>
        <meta
          name="description"
          content="Compress JPG and PNG images to exact target KB size (20KB, 50KB, 100KB) with custom width and height for government exam forms."
        />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Sliders className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">Image Compressor (Target KB)</h1>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Quickly shrink photo or signature size to exact KB without losing clarity.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FileDropzone
              accept="image/*"
              multiple={false}
              files={files}
              onFilesSelected={setFiles}
              label="Drop your image here, or click to select"
              sublabel="JPG, PNG, WEBP supported"
            />

            {/* Quick Presets for Students */}
            <div>
              <span className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                Quick KB Presets:
              </span>
              <div className="flex flex-wrap gap-2">
                {[20, 30, 50, 100, 200].map((kb) => (
                  <button
                    key={kb}
                    type="button"
                    onClick={() => setTargetKb(kb)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      Number(targetKb) === kb
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {kb} KB
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Target Size (KB)</label>
                <input
                  type="number"
                  value={targetKb}
                  onChange={(e) => setTargetKb(e.target.value)}
                  min="5"
                  max="5000"
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Width (px)</label>
                <input
                  type="number"
                  placeholder="Optional"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Height (px)</label>
                <input
                  type="number"
                  placeholder="Optional"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={files.length === 0 || loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
              {loading ? 'Compressing...' : 'Compress & Download Image'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}