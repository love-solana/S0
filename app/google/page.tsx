"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Page() {
      const [input, setInput] = useState("");
      const { messages, sendMessage, status } = useChat({
            transport: new DefaultChatTransport({
                  api: "/api/chat/google",
            }),
      });

      const isLoading = status === "submitted" || status === "streaming";

      const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (!input.trim()) return;
            sendMessage({ text: input });
            setInput("");
      };

      return (
            <div className="flex flex-col h-screen bg-[#f4f3ee]">
                  {/* Header */}
                  <header className="border-b border-[#e5e3dc] bg-white px-6 py-4">
                        <h1 className="text-lg font-semibold text-[#3d3929]">Gemini Chat</h1>
                  </header>

                  {/* Message thread */}
                  <div className="flex-1 overflow-y-auto px-4 py-6">
                        <div className="max-w-2xl mx-auto flex flex-col gap-6">
                              {messages.length === 0 && (
                                    <p className="text-center text-sm text-[#8a8677] mt-20">
                                          Ask me anything to get started.
                                    </p>
                              )}

                              {messages.map((message) => (
                                    <div
                                          key={message.id}
                                          className={`flex ${message.role === "user" ? "justify-end" : "justify-start"
                                                }`}
                                    >
                                          <div
                                                className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${message.role === "user"
                                                            ? "bg-[#c96442] text-white rounded-br-sm"
                                                            : "bg-white text-[#3d3929] rounded-bl-sm shadow-sm border border-[#e5e3dc]"
                                                      }`}
                                          >
                                                {message.parts.map((part, i) =>
                                                      part.type === "text" ? (
                                                            message.role === "assistant" ? (
                                                                  <div
                                                                        key={i}
                                                                        className="prose prose-sm max-w-none prose-p:my-2 prose-pre:bg-[#2d2a24] prose-pre:text-white"
                                                                  >
                                                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                                              {part.text}
                                                                        </ReactMarkdown>
                                                                  </div>
                                                            ) : (
                                                                  <span key={i} className="whitespace-pre-wrap">
                                                                        {part.text}
                                                                  </span>
                                                            )
                                                      ) : null
                                                )}
                                          </div>
                                    </div>
                              ))}

                              {isLoading && (
                                    <div className="flex justify-start">
                                          <div className="bg-white border border-[#e5e3dc] rounded-2xl rounded-bl-sm px-4 py-3">
                                                <span className="flex gap-1">
                                                      <span className="w-2 h-2 bg-[#c96442] rounded-full animate-bounce [animation-delay:-0.3s]" />
                                                      <span className="w-2 h-2 bg-[#c96442] rounded-full animate-bounce [animation-delay:-0.15s]" />
                                                      <span className="w-2 h-2 bg-[#c96442] rounded-full animate-bounce" />
                                                </span>
                                          </div>
                                    </div>
                              )}
                        </div>
                  </div>

                  {/* Input box */}
                  <form
                        onSubmit={handleSubmit}
                        className="border-t border-[#e5e3dc] bg-white px-4 py-4"
                  >
                        <div className="max-w-2xl mx-auto flex gap-2 items-end">
                              <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => {
                                          if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSubmit(e);
                                          }
                                    }}
                                    rows={1}
                                    placeholder="Message Gemini..."
                                    className="flex-1 resize-none border border-[#e5e3dc] rounded-xl px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#c96442] max-h-40"
                              />
                              <button
                                    type="submit"
                                    disabled={isLoading || !input.trim()}
                                    className="bg-[#c96442] disabled:opacity-40 text-white rounded-xl px-4 py-3 font-medium"
                              >
                                    Send
                              </button>
                        </div>
                  </form>
            </div>
      );
}


