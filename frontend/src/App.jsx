import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CompressImage from './pages/CompressImage';
import ExamPhotoMaker from './pages/ExamPhotoMaker';
import ImageToPdf from './pages/ImageToPdf';
import MergePdf from './pages/MergePdf';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compress-image" element={<CompressImage />} />
            <Route path="/exam-photo-maker" element={<ExamPhotoMaker />} />
            <Route path="/image-to-pdf" element={<ImageToPdf />} />
            <Route path="/merge-pdf" element={<MergePdf />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}