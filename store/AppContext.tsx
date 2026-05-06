import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  mockProject,
  mockMessages,
  mockDocuments,
  mockClient,
  Stage,
  Message,
  Project,
  Document,
  ClientProfile,
} from '@/data/mockData';

// ─── Types ────────────────────────────────────────────────────────────────────
interface AppContextType {
  project: Project;
  messages: Message[];
  documents: Document[];
  client: ClientProfile;
  progress: number;
  currentStage: Stage | undefined;
  approveStage: (stageId: string) => void;
  requestModification: (stageId: string) => void;
  sendMessage: (content: string) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext<AppContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [project, setProject] = useState<Project>(mockProject);
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const progress = Math.round(
    (project.stages.filter((s) => s.status === 'completed').length / project.stages.length) * 100,
  );

  const currentStage = project.stages.find((s) => s.status === 'in-progress');

  // Approve the current in-progress stage and start the next one
  const approveStage = useCallback((stageId: string) => {
    setProject((prev) => {
      const stages = prev.stages.map((s) => ({ ...s }));
      const idx = stages.findIndex((s) => s.id === stageId);
      if (idx === -1) return prev;

      stages[idx].status = 'completed';
      stages[idx].completedAt = new Date().toISOString();

      if (idx + 1 < stages.length) {
        stages[idx + 1].status = 'in-progress';
        stages[idx + 1].startedAt = new Date().toISOString();
      }

      return { ...prev, stages };
    });

    // Notify team via message
    const msg: Message = {
      id: Date.now().toString(),
      sender: 'client',
      senderName: 'You',
      content: 'I have approved the current stage. Please proceed to the next one.',
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
  }, []);

  // Request a modification on the in-progress stage
  const requestModification = useCallback((_stageId: string) => {
    const msg: Message = {
      id: Date.now().toString(),
      sender: 'client',
      senderName: 'You',
      content: 'I would like to request some modifications to the current stage. Could we discuss the details?',
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
  }, []);

  // Send a chat message
  const sendMessage = useCallback((content: string) => {
    const msg: Message = {
      id: Date.now().toString(),
      sender: 'client',
      senderName: 'You',
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        project,
        messages,
        documents: mockDocuments,
        client: mockClient,
        progress,
        currentStage,
        approveStage,
        requestModification,
        sendMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within <AppProvider>');
  return ctx;
}
