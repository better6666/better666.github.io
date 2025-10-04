import { ChatMessage } from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="p-4 space-y-4">
      <ChatMessage 
        role="user" 
        content="Can you help me understand how neural networks work?" 
      />
      <ChatMessage 
        role="assistant" 
        content="I'd be happy to explain neural networks! Neural networks are computing systems inspired by biological neural networks in animal brains. They consist of interconnected nodes (neurons) organized in layers that process information and learn patterns from data." 
      />
      <ChatMessage 
        role="assistant" 
        content="Thinking about your question..." 
        isStreaming 
      />
    </div>
  );
}
