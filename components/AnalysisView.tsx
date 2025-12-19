
import React from 'react';
import { ProcessedDocument } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface AnalysisViewProps {
  documents: ProcessedDocument[];
  selectedDocIds: string[];
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ documents, selectedDocIds }) => {
  const selectedDocs = documents.filter(d => selectedDocIds.includes(d.id));
  const activeDoc = selectedDocs[0] || documents[0];

  if (!activeDoc) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-10">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
          <i className="fas fa-search text-2xl"></i>
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">No documents to analyze</h3>
        <p className="text-slate-500">Please upload and select a document to view deep analysis.</p>
      </div>
    );
  }

  const analysis = activeDoc.analysis;
  if (!analysis) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-10">
        <i className="fas fa-spinner fa-spin text-indigo-500 text-4xl mb-4"></i>
        <h3 className="text-lg font-bold text-slate-800">Analyzing Document Structure...</h3>
        <p className="text-slate-500">Extracting entities and insights using Agentic workflows.</p>
      </div>
    );
  }

  // Sentiment mapping for visualization
  const sentimentScore = analysis.sentiment === 'Positive' ? 80 : analysis.sentiment === 'Neutral' ? 50 : 20;
  const sentimentColor = analysis.sentiment === 'Positive' ? '#10b981' : analysis.sentiment === 'Neutral' ? '#f59e0b' : '#ef4444';

  const entityTypes = Array.from(new Set(analysis.entities.map(e => e.type)));
  const entityCounts = entityTypes.map(type => ({
    name: type,
    value: analysis.entities.filter(e => e.type === type).length
  }));

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded-full uppercase tracking-wider mb-2 inline-block">Analysis Intelligence</span>
            <h2 className="text-3xl font-bold text-slate-900">{activeDoc.name}</h2>
            <p className="text-slate-500 text-sm mt-1">Detailed entity extraction and document profiling.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
              <i className="fas fa-file-export text-slate-400"></i> Export JSON
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
              <i className="fas fa-print text-slate-400"></i> Print Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Summary Card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i className="fas fa-quote-left text-indigo-500 opacity-50"></i>
              Executive Summary
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm lg:text-base mb-6">
              {analysis.summary}
            </p>
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Key Takeaways</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analysis.keyPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="mt-1 w-4 h-4 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] text-indigo-600 font-bold">
                      {i + 1}
                    </div>
                    <p className="text-xs font-medium text-slate-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats & Sentiment */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex-1 flex flex-col items-center justify-center text-center">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Sentiment Profile</h3>
              <div className="relative w-32 h-32 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[{ value: sentimentScore }, { value: 100 - sentimentScore }]}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={60}
                      startAngle={180}
                      endAngle={0}
                      paddingAngle={0}
                      dataKey="value"
                    >
                      <Cell fill={sentimentColor} />
                      <Cell fill="#f1f5f9" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                  <span className="text-2xl font-black" style={{ color: sentimentColor }}>{analysis.sentiment}</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 max-w-[200px]">The overall tone of the document is characterized as {analysis.sentiment.toLowerCase()}.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex-1">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Entity Density</h3>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={entityCounts}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} tick={{ fill: '#94a3b8' }} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Dates Timeline */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i className="fas fa-calendar-alt text-indigo-500 opacity-50"></i>
              Key Dates & Timeline
            </h3>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {analysis.keyDates.map((kd, i) => (
                <div key={i} className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-4 border-indigo-500 flex-shrink-0 z-10"></div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[10px] font-black text-indigo-600 uppercase mb-1 block">{kd.date}</span>
                    <p className="text-sm font-semibold text-slate-800">{kd.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Entities List */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i className="fas fa-tags text-indigo-500 opacity-50"></i>
              Extracted Entities
            </h3>
            <div className="space-y-3 h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {analysis.entities.map((entity, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    entity.type === 'Amount' ? 'bg-emerald-100 text-emerald-600' :
                    entity.type === 'Person' ? 'bg-blue-100 text-blue-600' :
                    entity.type === 'Organization' ? 'bg-purple-100 text-purple-600' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    <i className={`fas ${
                      entity.type === 'Amount' ? 'fa-dollar-sign' :
                      entity.type === 'Person' ? 'fa-user' :
                      entity.type === 'Organization' ? 'fa-building' :
                      'fa-tag'
                    }`}></i>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-800 truncate">{entity.value}</p>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter bg-slate-100 px-2 py-0.5 rounded-full">{entity.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{entity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
