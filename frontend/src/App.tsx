import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { sendChatMessage } from "./services/chatService";
import type { Message } from "./types/chat";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text: string) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedMessage,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const answer = await sendChatMessage(trimmedMessage);

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: answer,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Unable to connect to the server. Please try again.",
      };

      setMessages((previous) => [...previous, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    handleSendMessage(input);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1020] text-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-10">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            Adrija Mitra
          </h1>
          <p className="text-xs text-slate-400">
            Software Engineer · AI Portfolio
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-300">AI Assistant</span>
        </div>
      </header>

      {/* Chat area */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden">
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSuggestionClick={handleSendMessage}
        />

        <div className="border-t border-white/10 px-4 py-5 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <ChatInput
              value={input}
              onChange={setInput}
              onSubmit={handleSubmit}
              disabled={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;