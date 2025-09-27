"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthGate from "@/components/AuthGate";

export default function ChatPage() {
  const [messages, setMessages] = useState<{ from: "me" | "them"; text: string }[]>([
    { from: "them", text: "Welcome to ShopLens chat! (connected via WebSocket echo)" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    // Public echo server for demo purposes
    const ws = new WebSocket("wss://echo.websocket.events");
    wsRef.current = ws;
    ws.onmessage = (evt) => {
      if (typeof evt.data === "string" && evt.data.trim()) {
        setMessages((m) => [...m, { from: "them", text: evt.data }]);
      }
    };
    ws.onerror = () => {
      setMessages((m) => [...m, { from: "them", text: "Connection error. Using local mock." }]);
    };
    return () => {
      ws.close();
    };
  }, []);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "me", text }]);
    setInput("");
    // Try WebSocket send; echo server will respond with same text
    try {
      wsRef.current?.send(text);
    } catch {}
  }

  return (
    <AuthGate>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold mb-4">Buyer–Seller Chat</h1>
        <div className="border rounded-lg h-[60vh] flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[80%] rounded-md px-3 py-2 ${m.from === "me" ? "ml-auto bg-primary text-primary-foreground" : "bg-secondary"}`}>
                {m.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="p-3 border-t flex gap-2">
            <Input
              placeholder="Type a message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />
            <Button onClick={sendMessage}>Send</Button>
          </div>
        </div>
      </div>
    </AuthGate>
  );
}