
import React, { useState, useCallback, useRef } from 'react';
import { AppTab, ProcessedDocument, ChatMessage } from './types';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import AnalysisView from './components/AnalysisView';
import ComparisonView from './components/ComparisonView';
import DashboardView from './components/DashboardView';
import { gemini } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [documents, setDocuments] = useState<ProcessedDocument[]>([]);
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    const newDocs: ProcessedDocument[] = [];

    // Fix: Explicitly cast Array.from(files) to File[] to resolve TypeScript 'unknown' type errors for file properties
    for (const file of Array.from(files) as File[]) {
      const content = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
          reader.readAsDataURL(file);
          reader.onload = () => resolve((reader.result as string).split(',')[1]);
        } else {
          reader.readAsText(file);
          reader.onload = () => resolve(reader.result as string);
        }
      });

      const doc: ProcessedDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified,
        content,
        mimeType: file.type || 'text/plain'
      };

      try {
        const analysis = await gemini.analyzeDocument(doc);
        doc.analysis = analysis;
        doc.summary = analysis.summary;
      } catch (err) {
        console.error("Failed to analyze doc", doc.name, err);
      }

      newDocs.push(doc);
    }

    setDocuments(prev => [...prev, ...newDocs]);
    setIsProcessing(false);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { role: 'user', content: text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);

    const docsToQuery = documents.filter(d => selectedDocIds.includes(d.id));
    if (docsToQuery.length === 0 && documents.length > 0) {
      // Default to all if none selected
    }

    try {
      const response = await gemini.queryDocuments(text, docsToQuery.length > 0 ? docsToQuery : documents);
      const aiMsg: ChatMessage = { role: 'assistant', content: response || '', timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = { role: 'assistant', content: "Sorry, I encountered an error processing your request.", timestamp: Date.now() };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  const toggleDocSelection = (id: string) => {
    setSelectedDocIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    setSelectedDocIds(prev => prev.filter(i => i !== id));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar 
        documents={documents} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onUpload={handleFileUpload}
        isProcessing={isProcessing}
        selectedDocIds={selectedDocIds}
        toggleDocSelection={toggleDocSelection}
        onDelete={deleteDocument}
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {activeTab === AppTab.DASHBOARD && <DashboardView documents={documents} setActiveTab={setActiveTab} />}
        {activeTab === AppTab.CHAT && <ChatView messages={messages} onSendMessage={handleSendMessage} selectedDocsCount={selectedDocIds.length} />}
        {activeTab === AppTab.ANALYSIS && <AnalysisView documents={documents} selectedDocIds={selectedDocIds} />}
        {activeTab === AppTab.COMPARISON && <ComparisonView documents={documents} selectedDocIds={selectedDocIds} />}
      </main>
    </div>
  );
};

export default App;
