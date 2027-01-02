
import { useEffect, useRef } from "react";
import type { Message } from "../types/chat";
import ChatMessage from "./ChatMessage";

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onSuggestionClick: (question: string) => void;
}

const suggestions = [
  "Tell me about your professional experience.",
  "What technologies do you work with?",
  "Tell me about your AI projects.",
  "Why should we hire you?",
];

export default function ChatWindow({
  messages,
  isLoading,
  onSuggestionClick,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:px-8">
      {messages.length === 0 ? (
        <div className="m-auto flex w-full max-w-2xl flex-col items-center py-10 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-2xl font-bold text-white shadow-lg shadow-violet-950/40">
            A
          </div>

          <p className="mb-3 text-sm font-medium tracking-widest text-violet-300 uppercase">
            AI Portfolio Assistant
          </p>

          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Hello! I'm Adrija's AI representative.
          </h2>

          <p className="mb-9 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            Ask me about Adrija's professional experience, technical
            skills, projects, and career journey.
          </p>

          <div className="grid w-full gap-3 sm:grid-cols-2">
            {suggestions.map((question) => (
              <button
                key={question}
                onClick={() => onSuggestionClick(question)}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-left text-sm text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                {question}
                <span className="ml-2 text-violet-300">→</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      )}

      {isLoading && (
        <div className="mx-auto mt-6 flex w-full max-w-3xl items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white">
            A
          </div>

          <div className="flex items-center gap-1 rounded-2xl bg-white/10 px-5 py-4">
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-300" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-300 [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-violet-300 [animation-delay:300ms]" />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
