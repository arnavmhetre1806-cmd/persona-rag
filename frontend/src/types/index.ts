export interface Persona {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  slug: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  personaId: string;
}

export interface Conversation {
  id: string;
  personaId: string;
  personaName: string;
  messages: Message[];
  title: string;
  createdAt: number;
  updatedAt: number;
}

export interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  activePersona: Persona | null;
  isLoading: boolean;
  isTyping: boolean;
}
