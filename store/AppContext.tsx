import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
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
  // Badge non-lu
  unreadCount: number;
  markMessagesAsRead: () => void;
  // Actions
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

  // Timestamp de la dernière lecture — initialisé sur le 3e message mock
  // pour que les 2 derniers messages équipe apparaissent comme non-lus au démarrage.
  const [lastReadTimestamp, setLastReadTimestamp] = useState<string>(
    mockMessages[2].timestamp,
  );

  // ─── Valeurs dérivées ──────────────────────────────────────────────────────
  const progress = Math.round(
    (project.stages.filter((s) => s.status === 'completed').length / project.stages.length) * 100,
  );

  const currentStage = project.stages.find((s) => s.status === 'in-progress');

  // Nombre de messages équipe arrivés après la dernière lecture
  const unreadCount = useMemo(
    () =>
      messages.filter(
        (m) => m.sender === 'team' && m.timestamp > lastReadTimestamp,
      ).length,
    [messages, lastReadTimestamp],
  );

  // ─── Actions ──────────────────────────────────────────────────────────────
  // Appelée quand l'écran Messages prend le focus
  const markMessagesAsRead = useCallback(() => {
    setLastReadTimestamp(new Date().toISOString());
  }, []);

  // Approuver l'étape en cours → passe à la suivante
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

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'client',
        senderName: 'Vous',
        content: "J'ai approuvé l'étape actuelle. Veuillez passer à la suivante.",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  // Demander une modification → envoie un message côté client
  const requestModification = useCallback((_stageId: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'client',
        senderName: 'Vous',
        content:
          "J'aimerais demander des modifications sur l'étape actuelle. Pourrions-nous en discuter ?",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  // Envoyer un message libre
  const sendMessage = useCallback((content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'client',
        senderName: 'Vous',
        content: content.trim(),
        timestamp: new Date().toISOString(),
      },
    ]);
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
        unreadCount,
        markMessagesAsRead,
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
