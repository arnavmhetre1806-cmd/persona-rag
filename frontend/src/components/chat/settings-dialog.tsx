'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trash2, AlertTriangle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClearAllConversations: () => void;
}

export function SettingsDialog({ open, onOpenChange, onClearAllConversations }: SettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/[0.08] bg-[#111113] text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Settings</DialogTitle>
          <DialogDescription className="text-sm text-zinc-500">
            Manage your chat preferences
          </DialogDescription>
        </DialogHeader>

        <Separator className="bg-white/[0.06]" />

        <div className="flex flex-col gap-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-red-500/10">
                <AlertTriangle size={16} className="text-red-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Clear all conversations</p>
                <p className="text-[13px] text-zinc-500">This action cannot be undone</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onClearAllConversations();
                onOpenChange(false);
              }}
              className="border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-300"
            >
              <Trash2 size={14} className="mr-1.5" />
              Clear
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
