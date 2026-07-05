'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

interface PersonaAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showOnline?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

const dotSizeMap = {
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-3.5 w-3.5',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getGradient(name: string): string {
  const gradients: Record<string, string> = {
    HC: 'bg-gradient-to-br from-zinc-600 to-zinc-800',
    PG: 'bg-gradient-to-br from-zinc-500 to-zinc-700',
  };
  const initials = getInitials(name);
  return gradients[initials] || 'bg-gradient-to-br from-zinc-600 to-zinc-800';
}

const avatarMap: Record<string, string> = {
  HC: '/avatars/hitesh.png',
  PG: '/avatars/piyush.png',
};

export function PersonaAvatar({ name, size = 'md', showOnline = false, className }: PersonaAvatarProps) {
  const initials = getInitials(name);
  const avatarUrl = avatarMap[initials];
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn('relative inline-flex', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-full font-medium text-white overflow-hidden',
          sizeMap[size],
          avatarUrl && !hasError ? 'bg-zinc-900 border border-white/[0.08]' : getGradient(name)
        )}
      >
        {avatarUrl && !hasError ? (
          <img
            src={avatarUrl}
            alt={name}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      {showOnline && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-[#09090B] bg-emerald-500',
            dotSizeMap[size]
          )}
        />
      )}
    </div>
  );
}
