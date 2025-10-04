import { ChatSidebar } from "../ChatSidebar";
import { useState } from "react";

const mockConversations = [
  {
    id: "1",
    title: "Neural Networks Explained",
    preview: "Can you help me understand...",
  },
  {
    id: "2",
    title: "Python Data Analysis",
    preview: "I need to analyze this dataset...",
  },
  {
    id: "3",
    title: "Website Design Ideas",
    preview: "What are some modern design...",
  },
];

export default function ChatSidebarExample() {
  const [activeId, setActiveId] = useState("1");

  return (
    <div className="h-[600px]">
      <ChatSidebar
        conversations={mockConversations}
        activeConversationId={activeId}
        onNewChat={() => console.log("New chat clicked")}
        onSelectConversation={setActiveId}
      />
    </div>
  );
}
