import { Persona } from '@/types';

export const PERSONAS: Persona[] = [
  {
    id: 'hitesh',
    name: 'Hitesh Choudhary',
    role: 'Coding Mentor & Tech Educator',
    description: 'A self-taught, business-minded coding mentor who blends personal vlogging with practical tech teaching. Known for his warm, mentor-like approach and the popular Chai aur Code channel.',
    avatar: '/avatars/hitesh.png',
    slug: 'hitesh',
  },
  {
    id: 'piyush',
    name: 'Piyush Garg',
    role: 'Technical Educator & Live Coder',
    description: 'A hands-on technical educator who teaches by live-coding in real time, using concrete physical analogies to make complex concepts tangible. Your friend who debugs in front of you.',
    avatar: '/avatars/piyush.png',
    slug: 'piyush',
  },
];

export function getPersonaBySlug(slug: string): Persona | undefined {
  return PERSONAS.find((p) => p.slug === slug);
}

export function getPersonaById(id: string): Persona | undefined {
  return PERSONAS.find((p) => p.id === id);
}
