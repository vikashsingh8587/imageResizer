import { useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

export default function FileDropzone({
  accept = 'image/*',
  multiple = false,
  files = [],
  onFilesSelected,
  label = 'Drag & drop files here, or click to browse',
  sublabel = 'Supports JPG, PNG, WEBP',
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      onFilesSelected(multiple ? [...files, ...droppedFiles] : [droppedFiles[0]]);
    }
  };

  const handleInputChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
      onFilesSelected(multiple ? [...files, ...selectedFiles] : [selectedFiles[0]]);
    }
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    onFilesSelected(updated);
  };

  return (
    <div className="space-y-4">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 cursor-pointer transition ${
          isDragging
            ? 'border-blue-600 bg-blue-50'
            : 'border-slate-300 hover:border-blue-500 hover:bg-slate-50'
        }`}
      >
        <UploadCloud className="w-12 h-12 text-blue-600 mb-3" />
        <span className="font-semibold text-slate-800 text-center">{label}</span>
        <span className="text-xs text-slate-400 mt-1">{sublabel}</span>
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-slate-100 px-4 py-2.5 rounded-xl border border-slate-200"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                {file.type.startsWith('image/') ? (
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="w-10 h-10 rounded object-cover border"
                  />
                ) : (
                  <FileText className="w-8 h-8 text-blue-600 shrink-0" />
                )}
                <div className="truncate">
                  <p className="text-sm font-medium text-slate-800 truncate">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                className="text-slate-400 hover:text-red-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}