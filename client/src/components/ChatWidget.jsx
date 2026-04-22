import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { askAssistant } from "../api";
import { useCurrency } from "../context/CurrencyContext";

const SUGGESTIONS = [
  "Which hospital is cheapest for knee replacement?",
  "Compare AIIMS vs Apollo for heart surgery",
  "Which city has the best success rates?",
  "What's the most affordable cancer treatment?",
];

export default function ChatWidget({ hospitals }) {
  const { currency } = useCurrency();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "👋 Hi! I'm your Rogvedic AI assistant. I can help you compare hospitals, find the best prices, and answer questions about medical tourism in India.\n\nTry asking me anything about the hospitals you see!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setHasNewMessage(false);
    }
  }, [open]);

  async function handleSubmit(e) {
    e?.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    const userMsg = { role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Build history for multi-turn (exclude first welcome message)
      const history = messages.slice(1).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const data = await askAssistant({
        question,
        hospitals,
        history,
        currency,
      });

      const assistantMsg = { role: "assistant", content: data.answer };
      setMessages((prev) => [...prev, assistantMsg]);

      if (!open) setHasNewMessage(true);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ ${err.message}`,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSuggestion(text) {
    setInput(text);
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} };
      setInput(text);
      // We need to submit with this text
      const userMsg = { role: "user", content: text };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      const history = messages.slice(1).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      askAssistant({ question: text, hospitals, history, currency })
        .then((data) => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: data.answer },
          ]);
        })
        .catch((err) => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: `⚠️ ${err.message}`, isError: true },
          ]);
        })
        .finally(() => {
          setLoading(false);
          setInput("");
        });
    }, 0);
  }

  // Render markdown-like formatting (bold, bullets, line breaks)
  function renderContent(text) {
    return text.split("\n").map((line, i) => {
      // Bold text
      const formatted = line.replace(
        /\*\*(.*?)\*\*/g,
        "<strong>$1</strong>"
      );

      // Bullet points
      if (line.match(/^[\-\*•]\s/)) {
        return (
          <div
            key={i}
            className="chat-bullet"
            dangerouslySetInnerHTML={{
              __html: "• " + formatted.replace(/^[\-\*•]\s/, ""),
            }}
          />
        );
      }

      if (line.trim() === "") return <br key={i} />;

      return (
        <span
          key={i}
          dangerouslySetInnerHTML={{ __html: formatted }}
          style={{ display: "block" }}
        />
      );
    });
  }

  return (
    <>
      {/* Floating button */}
      <button
        className={`chat-fab${open ? " chat-fab--hidden" : ""}${hasNewMessage ? " chat-fab--pulse" : ""}`}
        onClick={() => setOpen(true)}
        id="chat-fab"
        aria-label="Open AI Assistant"
      >
        <span className="chat-fab-sparkle"><Sparkles size={24} /></span>
        <span className="chat-fab-label">AI Assistant</span>
      </button>

      {/* Chat Panel */}
      <div className={`chat-panel${open ? " chat-panel--open" : ""}`} id="chat-panel">
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-left">
            <div className="chat-header-avatar">
              <Bot size={20} />
            </div>
            <div>
              <div className="chat-header-title">Rogvedic AI</div>
              <div className="chat-header-subtitle">
                {hospitals.length} hospitals in context
              </div>
            </div>
          </div>
          <button
            className="chat-close"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`chat-msg chat-msg--${msg.role}${msg.isError ? " chat-msg--error" : ""}`}
            >
              <div className="chat-msg-avatar">
                {msg.role === "assistant" ? (
                  msg.isError ? (
                    <AlertCircle size={16} />
                  ) : (
                    <Bot size={16} />
                  )
                ) : (
                  <User size={16} />
                )}
              </div>
              <div className="chat-msg-bubble">
                {renderContent(msg.content)}
              </div>
            </div>
          ))}

          {loading && (
            <div className="chat-msg chat-msg--assistant">
              <div className="chat-msg-avatar">
                <Bot size={16} />
              </div>
              <div className="chat-msg-bubble chat-typing">
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions (only show when few messages) */}
        {messages.length <= 2 && !loading && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                className="chat-suggestion-btn"
                onClick={() => handleSuggestion(s)}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form className="chat-input-bar" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Ask about hospitals, costs, procedures..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            id="chat-input"
          />
          <button
            type="submit"
            className="chat-send"
            disabled={!input.trim() || loading}
            aria-label="Send message"
          >
            {loading ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
          </button>
        </form>
      </div>
    </>
  );
}
