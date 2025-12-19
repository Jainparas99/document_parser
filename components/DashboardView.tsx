
import React from 'react';
import { AppTab, ProcessedDocument } from '../types';

interface DashboardViewProps {
  documents: ProcessedDocument[];
  setActiveTab: (tab: AppTab) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ documents, setActiveTab }) => {
  const totalSize = documents.reduce((acc, doc) => acc + doc.size, 0) / 1024 / 1024;
  const entityCount = documents.reduce((acc, doc) => acc + (doc.analysis?.entities.length || 0), 0);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar">
      <div className="max-w-6xl mx-auto p-8 lg:p-12">
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-3">
             <div className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em]">Workspace Active</div>
             <span className="text-slate-400 text-xs font-medium">Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Document <span className="text-indigo-600">Intelligence</span> Control Center
          </h1>
          <p className="text-slate-500 text-lg mt-4 max-w-2xl leading-relaxed">
            Welcome back to your high-performance workspace. You have processed {documents.length} critical assets today with {entityCount} extracted intelligence nodes.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Files Processed', value: documents.length, icon: 'fa-file-invoice', color: 'indigo' },
            { label: 'Intelligence Nodes', value: entityCount, icon: 'fa-project-diagram', color: 'emerald' },
            { label: 'Storage Used', value: `${totalSize.toFixed(1)} MB`, icon: 'fa-database', color: 'blue' },
            { label: 'System Uptime', value: '99.9%', icon: 'fa-bolt', color: 'amber' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-all">
              <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center mb-4`}>
                <i className={`fas ${stat.icon} text-xl`}></i>
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div 
            onClick={() => setActiveTab(AppTab.CHAT)}
            className="group cursor-pointer relative overflow-hidden bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-indigo-200 transition-all hover:scale-[1.02]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <i className="fas fa-comment-dots text-2xl"></i>
              </div>
              <h3 className="text-3xl font-black mb-4">Semantic Chat</h3>
              <p className="text-indigo-100 mb-8 max-w-xs leading-relaxed">
                Connect your documents to our RAG engine and get answers with direct citations.
              </p>
              <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                Launch Interface <i className="fas fa-arrow-right"></i>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-all"></div>
          </div>

          <div 
            onClick={() => setActiveTab(AppTab.ANALYSIS)}
            className="group cursor-pointer relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-slate-200 transition-all hover:scale-[1.02]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <i className="fas fa-microscope text-2xl"></i>
              </div>
              <h3 className="text-3xl font-black mb-4">Entity Profiler</h3>
              <p className="text-slate-400 mb-8 max-w-xs leading-relaxed">
                Deep-dive into dates, amounts, and organizations using multi-agent parsing.
              </p>
              <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                Explore Analytics <i className="fas fa-arrow-right"></i>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 -mr-10 -mb-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:scale-125 transition-all"></div>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-2xl font-black text-slate-900 tracking-tight">Recent Activity</h3>
             <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors uppercase tracking-widest">View All Storage</button>
           </div>
           
           <div className="space-y-4">
             {documents.slice(0, 5).map((doc, i) => (
               <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-indigo-100 hover:bg-white transition-all">
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                   <i className="fas fa-file-invoice-dollar text-xl"></i>
                 </div>
                 <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-slate-800 truncate">{doc.name}</h4>
                   <p className="text-xs text-slate-500 mt-0.5">MIME: {doc.mimeType} • Added {new Date(doc.lastModified).toLocaleDateString()}</p>
                 </div>
                 <div className="hidden md:flex gap-2">
                   {doc.analysis?.sentiment && (
                     <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                       doc.analysis.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                     }`}>
                       {doc.analysis.sentiment}
                     </span>
                   )}
                   <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase">
                     {doc.analysis?.entities.length || 0} Entities
                   </span>
                 </div>
                 <button onClick={() => setActiveTab(AppTab.ANALYSIS)} className="w-10 h-10 rounded-full hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-all flex items-center justify-center">
                   <i className="fas fa-chevron-right"></i>
                 </button>
               </div>
             ))}

             {documents.length === 0 && (
               <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[2rem]">
                  <i className="fas fa-cloud-upload-alt text-4xl text-slate-200 mb-4"></i>
                  <p className="text-slate-400 font-medium">No documents uploaded yet to generate activity insights.</p>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
