"use client";

import { useState, useCallback } from "react";
import { ChatHeader } from "./chat-header";
import { ChatMessages, type Message } from "./chat-messages";
import { ChatInput } from "./chat-input";
import { v4 as uuidv4 } from "uuid";
import { API_BASE } from "@/lib/api";

/**
 * Uploaded PDF metadata
*/
interface UploadedPdf {
  id: string;
  name: string;
  size: number;
  uploadedAt: Date;
}

/**
 * Chat mode
 * - general → normal AI + web
 * - document → RAG (PDF only)
*/
type ChatMode = "general" | "document";

export function ChatLayout() {
  console.log(API_BASE)
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedPdf, setUploadedPdf] = useState<UploadedPdf | null>(null);
  const [chatMode, setChatMode] = useState<ChatMode>("general");

  // create a userID:-

  const [userId] = useState(() => {
    if (typeof window === "undefined") return null;

    let id = localStorage.getItem("userId");
    if (!id) {
      id = uuidv4();
      localStorage.setItem("userId", id);
    }
    return id;
  });

  /* ----------------------------------------
   * PDF Upload Handler
   * --------------------------------------*/
  const handlePdfUpload = useCallback(async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const response = await fetch(`${API_BASE}/rag/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload PDF");
      }

      const data = await response.json();

      // Save PDF state
      setUploadedPdf({
        id: data.documentId || file.name,
        name: file.name,
        size: file.size,
        uploadedAt: new Date(),
      });

      // Switch to document mode
      setChatMode("document");

      // Add assistant confirmation message
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: `📄"${file.name}" uploaded successfully.  
I will now answer questions only from this document.`,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content:
            error instanceof Error ? error.message : "Failed to upload PDF",
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  /* ----------------------------------------
   * Clear PDF & switch back to general chat
   * --------------------------------------*/
  const clearPdf = useCallback(() => {
    setUploadedPdf(null);
    setChatMode("general");

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "🧹 PDF context cleared. You are now back to general chat mode.",
        timestamp: new Date(),
      },
    ]);
  }, []);

  /* ----------------------------------------
   * Send Message Handler
   * --------------------------------------*/
  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        // Decide endpoint based on chat mode
        const endpoint =
          chatMode === "document"
            ? `${API_BASE}/chat/rag`
            : `${API_BASE}/chat/general`;

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            userId: userId,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to get response");
        }

        const data = await response.json();

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: "assistant",
            content:
              error instanceof Error
                ? error.message
                : "Something went wrong. Please try again.",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [chatMode],
  );

  /* ----------------------------------------
   * Render
   * --------------------------------------*/
  return (
    <div className="flex flex-col h-screen w-full bg-background">
      <ChatHeader uploadedPdfName={uploadedPdf?.name} />

      <ChatMessages messages={messages} isLoading={isLoading} />

      <ChatInput
        onSend={handleSendMessage}
        onPdfUpload={handlePdfUpload}
        onClearPdf={clearPdf}
        disabled={isLoading}
        uploadedPdfName={uploadedPdf?.name}
        placeholder={chatMode === "document" ? "Ask PDF" : "Ask AI"}
      />
    </div>
  );
}
