import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Loader2, FileImage } from 'lucide-react';
import FileDropzone from '../components/common/FileDropzone';
import { apiService, downloadBlobFile } from '../services/api';

export default function ImageToPdf() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));

    try {
      const res = await apiService.imagesToPdf(formData);
      downloadBlobFile(res.data, 'converted_images.pdf');
    } catch {
      alert('Failed to convert images to PDF.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>JPG / PNG to PDF Converter Online Free — QuickFile Tools</title>
        <meta
          name="description"
          content="Convert single or multiple JPG, PNG images into a single PDF document online for free without watermark."
        />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <FileImage className="w-6 h-6 text-emerald-600" />
            <h1 className="text-2xl font-bold text-slate-900">Image to PDF Converter</h1>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Select one or multiple images to combine them into a clean PDF document.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FileDropzone
              accept="image/*"
              multiple={true}
              files={files}
              onFilesSelected={setFiles}
              label="Drop images here, or click to select multiple"
              sublabel="Supports JPG, PNG, WEBP"
            />

            <button
              type="submit"
              disabled={files.length === 0 || loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
              {loading ? 'Creating PDF...' : `Convert ${files.length || ''} Image(s) to PDF`}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}