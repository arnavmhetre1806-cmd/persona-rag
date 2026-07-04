export const APP_NAME = 'Persona';
export const APP_DESCRIPTION = 'Chat with AI personalities trained on real creators';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const KEYBOARD_SHORTCUTS = {
  send: 'Enter',
  newline: 'Shift + Enter',
  newChat: '\u2318 + Shift + O',
  toggleSidebar: '\u2318 + Shift + S',
} as const;
