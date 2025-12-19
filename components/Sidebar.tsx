
import React from 'react';
import { AppTab, ProcessedDocument } from '../types';

interface SidebarProps {
  documents: ProcessedDocument[];
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isProcessing: boolean;
  selectedDocIds: string[];
  toggleDocSelection: (id: string) => void;
  onDelete: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  documents, activeTab, setActiveTab, onUpload, isProcessing, selectedDocIds, toggleDocSelection, onDelete
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <aside className="w-80 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <i className="fas fa-brain text-xl"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight leading-none">
            DocIntel <span className="text-indigo-600">Studio</span>
          </h1>
        </div>

        <nav className="space-y-1 mb-8">
          {[
            { id: AppTab.DASHBOARD, icon: 'fa-chart-pie', label: 'Overview' },
            { id: AppTab.CHAT, icon: 'fa-comments', label: 'Smart Chat' },
            { id: AppTab.ANALYSIS, icon: 'fa-microscope', label: 'Analysis' },
            { id: AppTab.COMPARISON, icon: 'fa-columns', label: 'Compare' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <input
            type="file"
            multiple
            className="hidden"
            ref={fileInputRef}
            onChange={onUpload}
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,image/*"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md active:scale-95 disabled:opacity-70"
          >
            {isProcessing ? (
              <i className="fas fa-spinner fa-spin"></i>
            ) : (
              <i className="fas fa-plus"></i>
            )}
            {isProcessing ? 'Processing...' : 'Upload Documents'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 custom-scrollbar">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Documents</h3>
          <span className="text-xs font-medium text-slate-400">{documents.length} files</span>
        </div>
        
        <div className="space-y-2">
          {documents.map((doc) => (
            <div 
              key={doc.id}
              className={`group relative p-3 rounded-xl border transition-all cursor-pointer ${
                selectedDocIds.includes(doc.id) 
                  ? 'border-indigo-200 bg-indigo-50/50' 
                  : 'border-slate-100 hover:border-slate-300 bg-white'
              }`}
              onClick={() => toggleDocSelection(doc.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  doc.type.includes('pdf') ? 'bg-red-50 text-red-600' :
                  doc.type.includes('word') ? 'bg-blue-50 text-blue-600' :
                  doc.type.includes('excel') ? 'bg-green-50 text-green-600' :
                  'bg-slate-50 text-slate-600'
                }`}>
                  <i className={`fas ${
                    doc.type.includes('pdf') ? 'fa-file-pdf' :
                    doc.type.includes('word') ? 'fa-file-word' :
                    doc.type.includes('excel') ? 'fa-file-excel' :
                    doc.type.includes('image') ? 'fa-file-image' :
                    'fa-file-alt'
                  }`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate pr-6">{doc.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {(doc.size / 1024 / 1024).toFixed(2)} MB • {new Date(doc.lastModified).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(doc.id); }}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-opacity"
              >
                <i className="fas fa-times-circle"></i>
              </button>

              {selectedDocIds.includes(doc.id) && (
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-full"></div>
              )}
            </div>
          ))}

          {documents.length === 0 && !isProcessing && (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                <i className="fas fa-file-upload"></i>
              </div>
              <p className="text-xs text-slate-400">No documents uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-100">
        <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3">
          <img src="https://picsum.photos/seed/user/32/32" className="w-8 h-8 rounded-full ring-2 ring-white" alt="User" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">Enterprise Demo</p>
            <p className="text-[10px] text-slate-500 font-medium">Free Tier</p>
          </div>
          <button className="text-slate-400 hover:text-indigo-600 transition-colors">
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
