import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TOOLS_LIST } from '../config/toolsConfig';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>QuickFile Tools — Free Online Image Compressor & PDF Utilities</title>
        <meta
          name="description"
          content="Free online tools to compress images to exact 20KB/50KB, make SSC/UPSC exam photos with name and date, convert images to PDF, and merge PDFs."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 pt-12">
        {/* Hero Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-blue-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free, Fast & No Sign-up Required</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Every File Tool You Need, <span className="text-blue-600">In One Place</span>
          </h1>
          <p className="text-slate-600 mt-4 text-base md:text-lg">
            Resize exam photos to exact KB, convert images to PDF, and merge documents instantly with zero privacy risk.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {TOOLS_LIST.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {tool.category}
                  </span>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">
                  {tool.title}
                </h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 flex items-center text-sm font-semibold text-blue-600">
                <span>Open Tool</span>
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}