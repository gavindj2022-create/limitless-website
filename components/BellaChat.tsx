"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { BellaChip } from "@/lib/bella-faq-match";
import s from "./BellaChat.module.css";
import { contact } from "@/content/contact";
import { CONTACT } from "@/lib/site-content";

type ChatMessage = { role: "user" | "assistant"; text: string };
type ChatReply = { reply?: string; chips?: BellaChip[] };
const storageKey = "limitless-chat-v2";
const phoneHref = contact.phone.href;

const greeting: Record<string, string> = {
  "/": "Got a question? Tap one below or type your own.",
  "/reviews": "Questions about the Google Review Agent? Ask here.",
  "/faq": "Didn't see your question? Ask here.",
  "/book": "Questions about the free audit? Ask here.",
};

const starterChips: BellaChip[] = [
  { label: "What do you do?", action: "ask", value: "What do you do?" },
  { label: "How much does it cost?", action: "ask", value: "How much does it cost?" },
  { label: "How fast is setup?", action: "ask", value: "How fast is setup?" },
  { label: "Get my free audit", action: "book" },
];

function ChatIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12.5c0 4.1-3.6 7.2-8 7.2-1.2 0-2.4-.2-3.4-.7L4 20l1.2-3.6C4.4 15.2 4 13.9 4 12.5 4 8.4 7.6 5.3 12 5.3s8 3.1 8 7.2z" /><circle cx="8.6" cy="12.6" r=".9" fill="currentColor" stroke="none" /><circle cx="12" cy="12.6" r=".9" fill="currentColor" stroke="none" /><circle cx="15.4" cy="12.6" r=".9" fill="currentColor" stroke="none" /></svg>;
}

function Mark() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M8.2 8.6c-2-1.9-5.2-.5-5.2 3.4s3.2 5.3 5.2 3.4L15.8 8.6c2-1.9 5.2-.5 5.2 3.4s-3.2 5.3-5.2 3.4z" /></svg>;
}

export default function BellaChat() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [panelReady, setPanelReady] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chips, setChips] = useState<BellaChip[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [restored, setRestored] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const restoreTimer = window.setTimeout(() => {
      if (cancelled) return;
      try {
        const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
        if (saved && Array.isArray(saved.messages)) {
          setMessages(saved.messages.filter((m: ChatMessage) => (m.role === "user" || m.role === "assistant") && typeof m.text === "string").slice(-20));
        }
      } catch { /* Storage can be unavailable. */ }
      setRestored(true);
    }, 0);
    const id = window.requestIdleCallback?.(() => setPanelReady(true)) ?? window.setTimeout(() => setPanelReady(true), 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(restoreTimer);
      if (window.cancelIdleCallback && typeof id === "number") window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!restored) return;
    try { sessionStorage.setItem(storageKey, JSON.stringify({ messages: messages.slice(-20) })); } catch { /* Storage can be unavailable. */ }
  }, [messages, restored]);

  // Keep the newest message in view.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, busy, open]);

  useEffect(() => { if (open && panelReady) inputRef.current?.focus(); }, [open, panelReady]);

  const addMessage = useCallback((role: ChatMessage["role"], text: string) => {
    setMessages((current) => [...current, { role, text }].slice(-20));
  }, []);

  const chat = useCallback(async (body: Record<string, unknown>): Promise<ChatReply | null> => {
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!response.ok) return null;
      return await response.json();
    } catch { return null; }
  }, []);

  useEffect(() => {
    function onOpen(event: Event) {
      setPanelReady(true);
      setOpen(true);
      const detail = (event as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) setInput(detail.prompt);
    }
    window.addEventListener("chat:open", onOpen);
    return () => window.removeEventListener("chat:open", onOpen);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  function restart() {
    setMessages([]);
    setChips([]);
    setInput("");
    inputRef.current?.focus();
  }

  async function send(message: string) {
    if (!message || busyRef.current) return;
    busyRef.current = true;
    setInput("");
    addMessage("user", message);
    setBusy(true);
    setChips([]);
    const reply = await chat({ action: "ask", message, page: pathname });
    addMessage("assistant", reply?.reply || `I couldn't answer just now. Call ${contact.phone.display} or get your free audit.`);
    setChips(reply?.chips || [{ label: "Get my free audit", action: "book" }]);
    busyRef.current = false;
    setBusy(false);
  }

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input.trim());
  }

  function renderChip(chip: BellaChip) {
    if (chip.action === "book") return <a key={chip.label} href="/book" className={`${s.chip} ${s.chipPrimary}`}>{chip.label}</a>;
    if (chip.action === "call") return <a key={chip.label} href={phoneHref} className={s.chip}>{chip.label}</a>;
    return <button key={chip.label} type="button" className={s.chip} disabled={busy} onClick={() => void send(chip.value || chip.label)}>{chip.label}</button>;
  }

  const visibleChips = chips.length ? chips : messages.length === 0 ? starterChips : [];

  return (
    <div className={s.root}>
      {!open && (
        <button ref={launcherRef} type="button" className={s.launcher} onClick={() => { setPanelReady(true); setOpen(true); }} aria-label="Questions? Open the chat" aria-haspopup="dialog">
          <span className={s.avatar} aria-hidden="true"><ChatIcon /></span>
          <span className={s.launchText}><strong>Questions?</strong><small><span className={s.live} />Quick answers</small></span>
        </button>
      )}
      {open && panelReady && (
        <section className={s.panel} role="dialog" aria-modal="false" aria-labelledby="chat-title">
          <header className={s.head}>
            <span className={s.avatar} aria-hidden="true"><Mark /></span>
            <span className={s.headText}><strong id="chat-title">Questions?</strong><small><span className={s.live} />Quick answers</small></span>
            <button type="button" className={s.iconBtn} onClick={restart} aria-label="Start a new chat" title="Start over"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg></button>
            <button type="button" className={s.iconBtn} onClick={close} aria-label="Close chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          </header>
          <div ref={logRef} className={s.log} role="log" aria-live="polite" aria-relevant="additions">
            {messages.length === 0 && (
              <div className={s.row}><span className={`${s.avatar} ${s.avatarSm}`} aria-hidden="true"><Mark /></span><p className={`${s.bubble} ${s.bot}`}>{greeting[pathname] || greeting["/"]}</p></div>
            )}
            {messages.map((message, index) => message.role === "user"
              ? <div key={index} className={`${s.row} ${s.rowUser}`}><p className={`${s.bubble} ${s.user}`}>{message.text}</p></div>
              : <div key={index} className={s.row}><span className={`${s.avatar} ${s.avatarSm}`} aria-hidden="true"><Mark /></span><p className={`${s.bubble} ${s.bot}`}>{message.text}</p></div>)}
            {busy && <div className={s.row}><span className={`${s.avatar} ${s.avatarSm}`} aria-hidden="true"><Mark /></span><p className={`${s.bubble} ${s.bot} ${s.typing}`} aria-label="Typing"><i /><i /><i /></p></div>}
          </div>
          {visibleChips.length > 0 && <div className={s.chips}>{visibleChips.map(renderChip)}</div>}
          <form onSubmit={submitMessage} className={s.composer}>
            <label htmlFor="chat-message" className={s.srOnly}>Your question</label>
            <input ref={inputRef} id="chat-message" value={input} onChange={(event) => setInput(event.target.value)} maxLength={600} placeholder="Type your question..." autoComplete="off" />
            <button type="submit" className={s.send} disabled={busy || !input.trim()} aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </form>
          <div className={s.foot}>
            <a href="/privacy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>Your info stays private</a>
            <a href={CONTACT.calendarUrl} target="_blank" rel="noopener noreferrer">Open the calendar ↗</a>
          </div>
        </section>
      )}
    </div>
  );
}
