// pages/chat.js
"use client"
import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Head from "next/head";

const ChatPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage]; // maintain chat history
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/hf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }), // ✅ send full messages
      });

      const data = await response.json();

      const aiMessage = { role: "assistant", content: data.response };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);
    } catch (error) {
      console.error("Failed to fetch from API:", error);
      const errorMessage = {
        role: "assistant",
        content: "Sorry, I'm having trouble connecting to Hugging Face right now.",
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>AI Assistant</title>
      </Head>
      <div className="flex h-screen flex-col bg-gray-50">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center space-x-3">
            <Image
              src="/logo.svg"
              alt="ai"
              width={32}
              height={32}
            />
            <h1 className="text-xl font-semibold text-gray-900">
              AI Assistant
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Image
              src={session?.user?.image || "/user-avatar.svg"}
              alt="User Avatar"
              width={32}
              height={32}
              className="rounded-full"
            />
            <span className="hidden text-sm text-gray-600 md:inline">
              {session?.user?.name}
            </span>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-3xl">
            {messages.length === 0 && (
              <div className="mt-20 flex flex-col items-center justify-center text-center">
                <Image
                  src="/logo.svg"
                  alt="ai"
                  width={96}
                  height={96}
                  className="opacity-70"
                />
                <h2 className="mt-6 text-2xl font-bold text-gray-700">
                  How can I help you today?
                </h2>
              </div>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`my-4 flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xl rounded-xl p-4 shadow-sm ${
                    msg.role === "user"
                      ? "rounded-br-none bg-blue-600 text-white"
                      : "rounded-bl-none bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="mb-1 flex items-center space-x-2 font-semibold">
                      <Image
                        src="/logo.svg"
                        alt="ai"
                        width={16}
                        height={16}
                      />
                      <span>Ai-assistant</span>
                    </div>
                  )}
                  <p className="text-sm md:text-base">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="my-4 flex justify-start">
                <div className="max-w-xl rounded-xl rounded-bl-none bg-gray-200 p-4 text-gray-800 shadow-sm">
                  <div className="dot-flashing"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Form */}
        <div className="border-t border-gray-200 bg-white p-4 shadow-inner">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSendMessage} className="relative flex">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message AI Assistant..."
                className="w-full rounded-full border border-gray-300 py-3 pl-5 pr-12 text-gray-700 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-indigo-600 p-2 text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
                disabled={isLoading}
                aria-label="Send message"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.917H13.5a.75.75 0 010 1.5H4.984l-2.432 7.917a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatPage;
