"use client";

import { useState, useCallback, use } from "react";
import { notFound } from "next/navigation";
import { getPersonaBySlug } from "@/constants/personas";
import { useChat } from "@/hooks/use-chat";
import { useMobile } from "@/hooks/use-mobile";
import { Sidebar } from "@/components/chat/sidebar";
import { MobileDrawer } from "@/components/chat/mobile-drawer";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { SettingsDialog } from "@/components/chat/settings-dialog";

interface ChatPageProps {
  params: Promise<{ personaId: string }>;
}

export default function ChatPage({ params }: ChatPageProps) {
  const { personaId } = use(params);
  const persona = getPersonaBySlug(personaId);

  if (!persona) {
    notFound();
  }

  return <ChatView persona={persona} />;
}

function ChatView({ persona }: { persona: ReturnType<typeof getPersonaBySlug> }) {
  if (!persona) return null;

  const {
    conversations,
    activeConversation,
    activeConversationId,
    isLoading,
    isTyping,
    sendMessage,
    createNewChat,
    switchConversation,
    deleteConversation,
    clearAllConversations,
  } = useChat(persona);

  const isMobile = useMobile(1024);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleSuggestionClick = useCallback(
    (suggestion: string) => {
      sendMessage(suggestion);
    },
    [sendMessage]
  );

  const messages = activeConversation?.messages || [];

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-[#09090B]">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Sidebar
          persona={persona}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onNewChat={createNewChat}
          onSelectConversation={switchConversation}
          onDeleteConversation={deleteConversation}
          onSettingsClick={() => setSettingsOpen(true)}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <MobileDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          persona={persona}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onNewChat={createNewChat}
          onSelectConversation={switchConversation}
          onDeleteConversation={deleteConversation}
          onSettingsClick={() => setSettingsOpen(true)}
        />
      )}

      {/* Main Chat Area */}
      <main className="flex flex-1 flex-col overflow-hidden">
        <ChatHeader
          persona={persona}
          onMenuClick={() => setDrawerOpen(true)}
          showMenuButton={isMobile}
        />

        <ChatMessages
          messages={messages}
          isTyping={isTyping}
          persona={persona}
          onSuggestionClick={handleSuggestionClick}
        />

        <ChatInput
          onSend={sendMessage}
          isLoading={isLoading}
          placeholder={`Message ${persona.name}...`}
        />
      </main>

      {/* Settings Dialog */}
      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        onClearAllConversations={clearAllConversations}
      />
    </div>
  );
}
