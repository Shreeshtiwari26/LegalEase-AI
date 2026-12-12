import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, MessageSquare, Loader2 } from "lucide-react";
import MessageBubble from "./MessageBubble.jsx";
import * as documentService from "../../services/documentService.js";
import toast from "react-hot-toast";

const ChatWindow = ({ documentId, initialHistory = [] }) => {
  const [messages, setMessages] = useState(initialHistory);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { role: "user", content: text, createdAt: new Date() }]);
    setInput("");
    setSending(true);

    try {
      const { data } = await documentService.sendChatMessage(documentId, text);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply, createdAt: new Date() }]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to get a response");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex h-[520px] flex-col rounded-2xl border border-surface-border bg-surface-card/40">
      <div className="flex items-center gap-2 border-b border-surface-border px-4 py-3">
        <MessageSquare className="h-4 w-4 text-brand-400" />
        <h3 className="text-sm font-semibold text-slate-100">Ask about this document</h3>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="mt-8 text-center text-sm text-slate-500">
            Ask a question like "What happens if I miss a payment?" or "Can I cancel this early?"
          </p>
        )}
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} />
        ))}
        {sending && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Thinking...
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-surface-border p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="input-field flex-1"
          disabled={sending}
        />
        <button type="submit" disabled={sending || !input.trim()} className="btn-primary px-3">
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
