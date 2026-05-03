import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

type Message = { from: "bot" | "user"; text: string };

const initialMessages: Message[] = [
  { from: "bot", text: "Hi there! I'm here to help. Ask me about pricing, timelines, our tech stack, or anything else." },
];

const autoResponses: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["price", "pricing", "cost", "budget", "how much"],
    reply: "Our projects typically start from ₹4L for smaller websites and scale up based on complexity. We offer free estimates — use the Project Estimator on our Contact page for a quick quote!",
  },
  {
    keywords: ["timeline", "time", "long", "deadline", "when"],
    reply: "Project timelines vary: a standard website takes 4-6 weeks, a web app 8-16 weeks, and complex platforms 3-6 months. We'll give you a precise estimate after our discovery call.",
  },
  {
    keywords: ["tech", "stack", "technology", "react", "next", "node"],
    reply: "We work with modern stacks: React/Next.js, Node.js, TypeScript, PostgreSQL, and cloud platforms like AWS and Vercel. We choose the right tool for your specific needs.",
  },
  {
    keywords: ["contact", "call", "meeting", "schedule", "talk"],
    reply: "You can book a discovery call directly on our Contact page — we have a simple meeting scheduler there. We'd love to hear about your project!",
  },
  {
    keywords: ["portfolio", "work", "examples", "projects"],
    reply: "Check out our Portfolio page for case studies and past work. We've built everything from SaaS platforms to e-commerce sites and mobile apps.",
  },
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    reply: "Hey! Great to hear from you. What can I help you with today?",
  },
];

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  for (const { keywords, reply } of autoResponses) {
    if (keywords.some((kw) => lower.includes(kw))) return reply;
  }
  return "Thanks for reaching out! Our team will follow up shortly. In the meantime, feel free to explore our services or book a call on the Contact page.";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { from: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: getBotReply(text) }]);
    }, 700);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" as const }}
            className="w-80 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
            data-testid="chat-panel"
          >
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-foreground/70 animate-pulse" />
                <span className="text-primary-foreground text-sm font-semibold">Forge Studio Chat</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-primary-foreground/70 hover:text-primary-foreground" data-testid="button-close-chat" aria-label="Close chat">
                <X size={16} />
              </button>
            </div>

            <div className="h-64 overflow-y-auto px-4 py-3 flex flex-col gap-2 bg-background">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                      msg.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-secondary text-secondary-foreground rounded-bl-sm"
                    }`}
                    data-testid={`chat-message-${i}`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="px-3 py-3 border-t border-border bg-card flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type a message..."
                className="flex-1 text-xs bg-secondary rounded-lg px-3 py-2 outline-none placeholder:text-muted-foreground text-foreground"
                data-testid="input-chat-message"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={sendMessage}
                className="p-2 rounded-lg bg-primary text-primary-foreground"
                data-testid="button-send-chat"
              >
                <Send size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center"
        data-testid="button-open-chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
