import React from "react";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isUser ? "bg-brand-600/20" : "bg-surface-border"}`}>
        {isUser ? <User className="h-3.5 w-3.5 text-brand-400" /> : <Bot className="h-3.5 w-3.5 text-slate-300" />}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser ? "bg-brand-600 text-white" : "bg-surface-border/60 text-slate-200"
        }`}
      >
        {message.content}
      </div>
    </motion.div>
  );
};

export default MessageBubble;
