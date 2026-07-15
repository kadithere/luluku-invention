"use client";

import { useEffect, useRef, useState } from "react";
import { botAnswer, type BotTopic } from "@/src/lib/data";

interface Msg {
  from: "bot" | "user";
  text: string;
}

const GREETING: Msg = {
  from: "bot",
  text: "Halo! Aku Luku Bot 🌱 Tanya apa saja soal pilah, setor, atau daur ulang sampah. Aku juga mengingat obrolan kita, jadi boleh tanya lanjutan seperti “kalau kaca?”.",
};

const START_CHIPS = ["Cara memilah sampah?", "Berapa nilai botol plastik?", "Kapan truk lewat?", "Apa itu Luku Coin?"];

export default function BotPage() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [chips, setChips] = useState<string[]>(START_CHIPS);
  const [typing, setTyping] = useState(false);
  const lastTopic = useRef<BotTopic>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  useEffect(() => () => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
  }, []);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    // Compute the reply now (against the current topic), reveal it after a short
    // "typing" pause so the exchange feels conversational.
    const r = botAnswer(t, lastTopic.current);
    setMsgs((m) => [...m, { from: "user", text: t }]);
    setInput("");
    setChips([]);
    setTyping(true);
    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      lastTopic.current = r.topic;
      setMsgs((m) => [...m, { from: "bot", text: r.text }]);
      setChips(r.chips);
      setTyping(false);
    }, 650);
  };

  return (
    <div className="animate-fade mx-auto max-w-[640px]">
      <div className="flex items-center gap-3">
        <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-[13px] bg-deep text-[23px] text-mint">
          <i className="ti ti-robot" />
        </span>
        <div>
          <div className="text-[clamp(20px,3vw,26px)] font-extrabold tracking-[-.02em] text-deep">Luku Bot AI</div>
          <div className="text-[13px] text-muted">Tanya apa saja soal pilah, setor &amp; daur ulang sampah.</div>
        </div>
      </div>

      <div className="mt-5 flex h-[min(520px,60vh)] flex-col overflow-hidden rounded-[18px] border border-line bg-white">
        <div ref={scrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-[18px]">
          {msgs.map((m, i) => {
            const bot = m.from === "bot";
            return (
              <div key={i} className={`flex gap-[9px] ${bot ? "justify-start" : "justify-end"}`}>
                {bot && (
                  <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-[9px] bg-deep text-[16px] text-mint">
                    <i className="ti ti-robot" />
                  </span>
                )}
                <div className={`max-w-[82%] whitespace-pre-line px-3.5 py-[11px] text-[13.5px] leading-[1.5] ${bot ? "rounded-[4px_14px_14px_14px] bg-[#F1F6F3] text-ink" : "rounded-[14px_4px_14px_14px] bg-primary text-white"}`}>
                  {m.text}
                </div>
              </div>
            );
          })}

          {typing && (
            <div className="flex gap-[9px] justify-start">
              <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-[9px] bg-deep text-[16px] text-mint">
                <i className="ti ti-robot" />
              </span>
              <div className="flex items-center gap-1 rounded-[4px_14px_14px_14px] bg-[#F1F6F3] px-3.5 py-[13px]">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-soft" style={{ animationDelay: `${d * 0.2}s` }} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-none border-t border-[#EEF3F0] p-3">
          {chips.length > 0 && (
            <div className="no-scrollbar flex gap-[7px] overflow-x-auto pb-2.5">
              {chips.map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  disabled={typing}
                  className="flex-none cursor-pointer whitespace-nowrap rounded-full border border-line2 bg-leaf px-3 py-[7px] text-[12.5px] font-semibold text-primary disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  ask(input);
                }
              }}
              placeholder="Tulis pertanyaanmu…"
              className="min-w-0 flex-1 rounded-[11px] border border-line2 p-3 text-[14px] text-ink"
            />
            <button onClick={() => ask(input)} disabled={typing} aria-label="Kirim pesan" className="grid w-[46px] flex-none cursor-pointer place-items-center rounded-[11px] border-none bg-primary text-[19px] text-white disabled:opacity-50">
              <i className="ti ti-send" />
            </button>
          </div>
        </div>
      </div>
      <div className="mt-2.5 text-center text-[11.5px] text-soft">Asisten simulasi — jawaban berbasis basis pengetahuan LULUKU, bukan AI live.</div>
    </div>
  );
}
