
import { GoogleGenAI, Type } from "@google/genai";
import { ProcessedDocument, DocumentAnalysis } from "../types";

// Upgrade to gemini-3-pro-preview for complex document reasoning and extraction tasks
const MODEL_NAME = 'gemini-3-pro-preview';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fix: Initialize GoogleGenAI with the API key from environment variables as required by guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private async generate(prompt: string, docs: ProcessedDocument[], systemInstruction?: string, schema?: any) {
    const contents = docs.map(doc => {
      if (doc.mimeType === 'application/pdf' || doc.mimeType.startsWith('image/')) {
        return {
          inlineData: {
            mimeType: doc.mimeType,
            data: doc.content
          }
        };
      }
      return { text: `Document Name: ${doc.name}\nContent:\n${doc.content}` };
    });

    // Fix: Call generateContent with model and content in a single request to comply with guidelines
    const response = await this.ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        { parts: [...contents, { text: prompt }] }
      ],
      config: {
        systemInstruction,
        responseMimeType: schema ? "application/json" : "text/plain",
        responseSchema: schema
      }
    });

    // Fix: Access response.text as a property directly, not as a method call
    return response.text;
  }

  async analyzeDocument(doc: ProcessedDocument): Promise<DocumentAnalysis> {
    const schema = {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        sentiment: { type: Type.STRING, enum: ['Positive', 'Neutral', 'Negative'] },
        keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
        entities: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              value: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ['type', 'value', 'description']
          }
        },
        keyDates: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              event: { type: Type.STRING }
            },
            required: ['date', 'event']
          }
        }
      },
      required: ['summary', 'sentiment', 'keyPoints', 'entities', 'keyDates']
    };

    const prompt = `Perform a comprehensive intelligence analysis of this document. Extract all key entities (People, Organizations, Amounts, Locations), key dates, a detailed summary, and sentiment.`;
    const res = await this.generate(prompt, [doc], "You are a professional Document Intelligence Analyst.", schema);
    return JSON.parse(res || '{}');
  }

  async queryDocuments(query: string, docs: ProcessedDocument[]): Promise<string> {
    const systemInstruction = `You are an expert RAG (Retrieval-Augmented Generation) agent. Answer questions based ONLY on the provided documents. 
    Use the following format for citations: [Source: DocumentName, Page: X]. If page number isn't available, just use [Source: DocumentName].
    Be concise and professional. If the information is not in the documents, state it clearly.`;
    
    return await this.generate(query, docs, systemInstruction);
  }

  async compareDocuments(docs: ProcessedDocument[]): Promise<string> {
    const prompt = `Compare the provided documents side-by-side. Identify key differences, similarities, version changes (if applicable), and provide a final summary report in Markdown format. Use tables where appropriate.`;
    return await this.generate(prompt, docs, "You are a specialized Document Comparison Agent.");
  }
}

export const gemini = new GeminiService();
