'use client';

import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Message, Conversation, Persona } from '@/types';
import { useLocalStorage } from './use-local-storage';
import { sendChatMessage } from '@/services/chat';

export function useChat(persona: Persona) {
  const [conversations, setConversations] = useLocalStorage<Conversation[]>(
    `persona-chat-${persona.id}`,
    []
  );
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;

  const createNewChat = useCallback(() => {
    let newId = '';
    setConversations((prev) => {
      // Remove any existing empty conversations to prevent 'New Chat' pile-up
      const cleaned = prev.filter((c) => c.messages.length > 0);
      newId = uuidv4();
      const newConversation: Conversation = {
        id: newId,
        personaId: persona.id,
        personaName: persona.name,
        messages: [],
        title: 'New Chat',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      return [newConversation, ...cleaned];
    });
    setActiveConversationId(newId);
    return newId;
  }, [persona, setConversations]);

  useEffect(() => {
    if (conversations.length > 0 && !activeConversationId) {
      setActiveConversationId(conversations[0].id);
    } else if (conversations.length === 0) {
      createNewChat();
    }
  }, [conversations.length, activeConversationId, createNewChat]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      let conversationId = activeConversationId;

      if (!conversationId) {
        conversationId = createNewChat();
      }

      const userMessage: Message = {
        id: uuidv4(),
        role: 'user',
        content: content.trim(),
        timestamp: Date.now(),
        personaId: persona.id,
      };

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === conversationId) {
            const isFirstMessage = c.messages.length === 0;
            return {
              ...c,
              messages: [...c.messages, userMessage],
              title: isFirstMessage
                ? content.trim().slice(0, 50) + (content.trim().length > 50 ? '...' : '')
                : c.title,
              updatedAt: Date.now(),
            };
          }
          return c;
        })
      );

      setIsLoading(true);
      setIsTyping(true);

      try {
        const response = await sendChatMessage(
          conversationId,
          persona.id,
          content.trim()
        );

        const assistantMessage: Message = {
          id: uuidv4(),
          role: 'assistant',
          content: response.response,
          timestamp: Date.now(),
          personaId: persona.id,
        };

        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === conversationId) {
              return {
                ...c,
                messages: [...c.messages, assistantMessage],
                updatedAt: Date.now(),
              };
            }
            return c;
          })
        );
      } catch (error) {
        const errorText = error instanceof Error ? error.message : 'Unknown error';
        console.warn(`Failed to send message: ${errorText}`);
        
        const errorMessage: Message = {
          id: uuidv4(),
          role: 'assistant',
          // Show the specific backend error if available, otherwise generic
          content: errorText.includes('rate limit') || errorText !== 'Unknown error' 
            ? `⚠️ ${errorText}` 
            : 'Sorry, I encountered an error. Please try again.',
          timestamp: Date.now(),
          personaId: persona.id,
        };

        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === conversationId) {
              return {
                ...c,
                messages: [...c.messages, errorMessage],
                updatedAt: Date.now(),
              };
            }
            return c;
          })
        );
      } finally {
        setIsLoading(false);
        setIsTyping(false);
      }
    },
    [activeConversationId, isLoading, persona, setConversations, createNewChat]
  );

  const switchConversation = useCallback((conversationId: string) => {
    setConversations((prev) => prev.filter((c) => c.messages.length > 0 || c.id === conversationId));
    setActiveConversationId(conversationId);
  }, [setConversations]);

  const deleteConversation = useCallback(
    (conversationId: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== conversationId));
      if (activeConversationId === conversationId) {
        const remaining = conversations.filter((c) => c.id !== conversationId);
        setActiveConversationId(remaining.length > 0 ? remaining[0].id : null);
      }
    },
    [activeConversationId, conversations, setConversations]
  );

  const clearAllConversations = useCallback(() => {
    setConversations([]);
    setActiveConversationId(null);
  }, [setConversations]);

  return {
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
  };
}
