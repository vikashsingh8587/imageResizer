import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Loader2, Files } from 'lucide-react';
import FileDropzone from '../components/common/FileDropzone';
import { apiService, downloadBlobFile } from '../services/api';

export default function MergePdf() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length < 2) {
      alert('Please select at least 2 PDF files to merge.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));

    try {
      const res = await apiService.mergePdfs(formData);
      downloadBlobFile(res.data, 'merged_document.pdf');
    } catch {
      alert('Failed to merge PDF files.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Merge PDF Files Online Free — Combine PDFs Easily</title>
        <meta
          name="description"
          content="Combine multiple PDF documents into a single PDF file online for free. Fast, secure, and no file limits."
        />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Files className="w-6 h-6 text-amber-600" />
            <h1 className="text-2xl font-bold text-slate-900">Merge PDF Files</h1>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Select two or more PDF files to combine them into one document in order.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FileDropzone
              accept="application/pdf"
              multiple={true}
              files={files}
              onFilesSelected={setFiles}
              label="Drop PDF files here, or click to select"
              sublabel="Only .pdf files supported (Select at least 2)"
            />

            <button
              type="submit"
              disabled={files.length < 2 || loading}
              className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
              {loading ? 'Merging PDFs...' : `Merge ${files.length || ''} PDFs`}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}