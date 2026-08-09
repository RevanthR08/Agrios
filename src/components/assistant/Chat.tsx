"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Mic, Leaf, Droplets, TrendingUp, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { FEATURED_FARM } from "@/lib/mock-data";

interface Msg {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const SUGGESTIONS = [
  { icon: Droplets, text: "Should I irrigate today?" },
  { icon: Leaf, text: "How is my crop health this week?" },
  { icon: TrendingUp, text: "When should I sell my tomatoes?" },
  { icon: ShieldAlert, text: "Any risks I should know about?" },
];

function answerFor(question: string): string {
  const q = question.toLowerCase();
  const farm = FEATURED_FARM;
  if (q.includes("irrigat") || q.includes("water")) {
    return `No — hold off today.\n\nRain probability is ${farm.weather.rainProbability}% in the next 12 hours, and your soil moisture is currently ${farm.soil.moisture}%, which is sufficient until tomorrow.\n\nNext recommended irrigation: tomorrow at 6:00 AM (≈1,900 L). Delaying saves an estimated 900 L.`;
  }
  if (q.includes("health") || q.includes("crop")) {
    return `Your crop health score is ${farm.healthScore}%, up 3 points this week.\n\nOne watch item: NDVI dropped 6% in the north-east block over the last 5 days — likely early nutrient stress. Worth a quick inspection, not urgent yet. Disease risk stays low at ${farm.diseaseRisk}%.`;
  }
  if (q.includes("sell") || q.includes("price") || q.includes("market")) {
    return `Tomato demand is forecast to rise ~9% before your harvest window on ${new Date(farm.expectedHarvestDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}.\n\nFreshCart Wholesale is offering ₹30/kg with a 94% match to your grade profile — the strongest offer nearby. I'd lock that in once your batch is graded.`;
  }
  if (q.includes("risk")) {
    return `Two things worth tracking:\n\n1. Heavy rain expected around Aug 14 (80% chance) — check drainage on low-lying plots.\n2. Humidity has stayed above 85% for 3 days, which raises fungal risk on nearby groundnut plots.\n\nNothing critical on your farm specifically right now.`;
  }
  return `Based on your farm's live data — health ${farm.healthScore}%, soil moisture ${farm.soil.moisture}%, and a ${farm.weather.rainProbability}% chance of rain — everything is tracking normally. Ask me about irrigation, crop health, market timing, or risk for specifics.`;
}

export function Chat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "welcome",
      role: "assistant",
      text: `Hi Revanth 👋 I'm AGRIOS. Ask me anything about ${FEATURED_FARM.name} — irrigation, crop health, market timing, or risk. I answer from live farm data, not guesswork.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    if (!text.trim() || thinking) return;
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", text: answerFor(text) }]);
      setThinking(false);
    }, 900);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-y-auto px-4 lg:px-8 py-6 space-y-4 max-w-3xl mx-auto w-full">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex gap-3", m.role === "user" && "justify-end")}>
            {m.role === "assistant" && (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-500)] text-white">
                <Sparkles size={15} />
              </span>
            )}
            <div
              className={cn(
                "max-w-[85%] rounded-[16px] px-4 py-3 text-[13.5px] leading-relaxed whitespace-pre-line",
                m.role === "user"
                  ? "bg-[var(--brand-600)] text-white rounded-tr-[4px]"
                  : "bg-[var(--surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)] rounded-tl-[4px] shadow-[var(--shadow-sm)]"
              )}
            >
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-500)] text-white">
              <Sparkles size={15} />
            </span>
            <div className="flex items-center gap-1.5 rounded-[16px] rounded-tl-[4px] border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3.5 shadow-[var(--shadow-sm)]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)] animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 1 && (
        <div className="max-w-3xl mx-auto w-full px-4 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-2 pb-3">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.text}
              onClick={() => send(s.text)}
              className="flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-3 text-left text-[13px] font-medium text-[var(--ink-secondary)] hover:border-[var(--brand-300)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <s.icon size={15} className="text-[var(--brand-500)] shrink-0" />
              {s.text}
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 lg:px-8 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-sunken)] pl-4 pr-2 py-2 focus-within:border-[var(--brand-400)] focus-within:bg-white transition-colors">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about irrigation, health, market, risk…"
              className="flex-1 bg-transparent outline-none text-[13.5px] placeholder:text-[var(--ink-muted)]"
            />
            <button className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink-secondary)] transition-colors" aria-label="Voice input">
              <Mic size={16} />
            </button>
          </div>
          <button
            onClick={() => send(input)}
            disabled={!input.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-600)] text-white disabled:opacity-40 hover:bg-[var(--brand-700)] transition-colors"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="max-w-3xl mx-auto text-[10.5px] text-[var(--ink-muted)] mt-2 text-center">
          Answers are generated by the Decision Engine &amp; ML models, explained in plain language — not a raw language model guess.
        </p>
      </div>
    </div>
  );
}
