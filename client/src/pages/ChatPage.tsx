import { useState } from "react";
import { ChatSidebar } from "@/components/ChatSidebar";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Menu, Home } from "lucide-react";
import { useLocation } from "wouter";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm Claude, an AI assistant. How can I help you today?",
    },
  ]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };
    
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I received your message! In a full implementation, I would process your request using the Anthropic API and provide a helpful response.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 500);
  };

  const mockConversations = [
    {
      id: "1",
      title: "Current conversation",
      preview: "Hello! I'm Claude...",
    },
  ];

  return (
    <div className="flex h-screen">
      <div className={`${sidebarOpen ? "w-64" : "w-0"} transition-all duration-300 overflow-hidden`}>
        <ChatSidebar
          conversations={mockConversations}
          activeConversationId="1"
          onNewChat={() => setMessages([{
            id: Date.now().toString(),
            role: "assistant",
            content: "Hello! I'm Claude, an AI assistant. How can I help you today?",
          }])}
          onSelectConversation={(id) => console.log("Selected:", id)}
        />
      </div>

      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              data-testid="button-toggle-sidebar"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              data-testid="button-home"
            >
              <Home className="w-5 h-5" />
            </Button>
          </div>
          
          <ThemeToggle />
        </header>

        <ScrollArea className="flex-1">
          <div className="p-4">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
              />
            ))}
          </div>
        </ScrollArea>

        <ChatInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}
