import axios from 'axios';


const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
  console.error('VITE_API_URL is missing in .env file!');
}



export const downloadBlobFile = (blobData, filename) => {
  const url = window.URL.createObjectURL(new Blob([blobData]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const apiService = {
  compressImage: (formData) =>
    axios.post(`${BASE_URL}/image/compress`, formData, { responseType: 'blob' }),

  createExamPhoto: (formData) =>
    axios.post(`${BASE_URL}/image/exam-photo`, formData, { responseType: 'blob' }),

  imagesToPdf: (formData) =>
    axios.post(`${BASE_URL}/pdf/from-images`, formData, { responseType: 'blob' }),

  mergePdfs: (formData) =>
    axios.post(`${BASE_URL}/pdf/merge`, formData, { responseType: 'blob' }),

  trackVisitor: (isNewSession) =>
    isNewSession
      ? axios.post(`${BASE_URL}/stats/visit`)
      : axios.get(`${BASE_URL}/stats/count`),

};