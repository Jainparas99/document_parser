
import React, { useState, useEffect } from 'react';
import { ProcessedDocument } from '../types';
import { gemini } from '../services/geminiService';

interface ComparisonViewProps {
  documents: ProcessedDocument[];
  selectedDocIds: string[];
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ documents, selectedDocIds }) => {
  const [report, setReport] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  
  const selectedDocs = documents.filter(d => selectedDocIds.includes(d.id));

  useEffect(() => {
    const fetchComparison = async () => {
      if (selectedDocs.length < 2) return;
      setIsLoading(true);
      try {
        const res = await gemini.compareDocuments(selectedDocs);
        setReport(res || '');
      } catch (err) {
        setReport('Error generating comparison report.');
      }
      setIsLoading(false);
    };
    
    fetchComparison();
  }, [selectedDocIds.length]);

  if (selectedDocs.length < 2) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-10 bg-slate-50">
        <div className="w-24 h-24 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-200 mb-6">
          <i className="fas fa-columns text-5xl"></i>
        </div>
        <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight">Multi-Document Comparison</h3>
        <p className="max-w-md text-slate-500 leading-relaxed mb-8">
          Select at least two documents from the sidebar to generate a side-by-side intelligence comparison and identify key differences.
        </p>
        <div className="flex gap-4">
          <div className="flex -space-x-3">
            {[1,2,3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-slate-400">
                <i className="fas fa-file"></i>
              </div>
            ))}
          </div>
          <span className="text-sm font-medium text-slate-400 self-center">Ready for analysis</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Smart Comparison Report</h2>
            <p className="text-slate-500 mt-1 flex items-center gap-2">
              Analyzing {selectedDocs.length} documents: {selectedDocs.map(d => d.name).join(', ')}
            </p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95">
            <i className="fas fa-file-pdf"></i> Export Comparison
          </button>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-3xl p-20 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
            <div className="relative mb-8">
              <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-brain text-indigo-500 animate-pulse"></i>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Generating Cross-Document Insights</h3>
            <p className="text-slate-500">Our agents are identifying patterns, discrepancies, and unique attributes across your files.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="prose prose-slate max-w-none">
                  {/* Simplistic markdown rendering approach for demo */}
                  <div className="text-slate-700 leading-relaxed space-y-4">
                    {report.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-indigo-700 mt-6 mb-4">{line.replace('# ', '')}</h1>;
                      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-slate-800 mt-6 mb-4">{line.replace('## ', '')}</h2>;
                      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-slate-800 mt-4 mb-2">{line.replace('### ', '')}</h3>;
                      if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-sm">{line.replace('- ', '')}</li>;
                      return <p key={i} className="text-sm">{line}</p>;
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-indigo-600 rounded-3xl p-6 shadow-xl shadow-indigo-100 text-white">
                <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs opacity-70">Total Files</span>
                    <span className="text-lg font-black">{selectedDocs.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs opacity-70">Similarities</span>
                    <span className="text-lg font-black">High</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs opacity-70">Version Match</span>
                    <span className="text-lg font-black">No</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 mb-4">Selected Files</h3>
                <div className="space-y-3">
                  {selectedDocs.map(doc => (
                    <div key={doc.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                       <i className="fas fa-file-alt text-indigo-400"></i>
                       <span className="text-xs font-semibold text-slate-700 truncate">{doc.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonView;
