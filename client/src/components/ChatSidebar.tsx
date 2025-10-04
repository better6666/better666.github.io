import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquarePlus, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Conversation {
  id: string;
  title: string;
  preview: string;
}

interface ChatSidebarProps {
  conversations?: Conversation[];
  activeConversationId?: string;
  onNewChat?: () => void;
  onSelectConversation?: (id: string) => void;
}

export function ChatSidebar({
  conversations = [],
  activeConversationId,
  onNewChat,
  onSelectConversation,
}: ChatSidebarProps) {
  return (
    <div className="h-full flex flex-col border-r bg-sidebar">
      <div className="p-3 border-b">
        <Button
          className="w-full justify-start gap-2"
          variant="default"
          onClick={onNewChat}
          data-testid="button-new-chat"
        >
          <MessageSquarePlus className="w-4 h-4" />
          New chat
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelectConversation?.(conv.id)}
              className={cn(
                "w-full text-left p-3 rounded-md transition-colors hover-elevate",
                activeConversationId === conv.id
                  ? "bg-sidebar-accent"
                  : ""
              )}
              data-testid={`button-conversation-${conv.id}`}
            >
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{conv.title}</p>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {conv.preview}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
