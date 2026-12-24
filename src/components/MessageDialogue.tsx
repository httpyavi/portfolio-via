import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactEmail, web3formsKey } from "../data/contact";
import { ViaPortrait } from "./Via";

type Status = "idle" | "sending" | "sent" | "failed" | "off";
type Draft = { name: string; email: string; message: string };

const empty: Draft = { name: "", email: "", message: "" };
const QUICKEST = 3000; // nobody fills in three fields faster than this

/** A message form dressed as a dialogue box. It sends an email through Web3Forms; nobody answers live. */
export function MessageDialogue() {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState(empty);
  const opened = useRef(0);
  const reply = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent") reply.current?.focus({ preventScroll: true });
  }, [status]);

  const field = (key: keyof Draft) => ({
    id: `dialogue-${key}`,
    name: key,
    value: draft[key],
    required: true,
    onChange: (e: { target: HTMLInputElement | HTMLTextAreaElement }) => {
      e.target.setCustomValidity("");
      setDraft((d) => ({ ...d, [key]: e.target.value }));
    },
  });

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (!draft.message.trim()) {
      message.setCustomValidity("Please write a message.");
      message.reportValidity();
      return;
    }
    if (!web3formsKey) return setStatus("off");
    // spam checks: a box people can't see, and a form filled faster than a person could
    if (new FormData(form).has("botcheck") || Date.now() - opened.current < QUICKEST) return setStatus("failed");

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: web3formsKey, subject: `Portfolio message from ${draft.name.trim()}`, ...draft }),
        signal: AbortSignal.timeout(15000),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("not sent");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(`Portfolio message from ${draft.name.trim()}`)}&body=${encodeURIComponent(draft.message)}`;
  const sending = status === "sending";

  return (
    <div className="dialogue">
      <div className="dialogue-say">
        {status === "sent" ? (
          <p className="dialogue-line" ref={reply} tabIndex={-1}>Thanks, {draft.name.trim()}! Your message is on its way.</p>
        ) : (
          <p className="dialogue-line">Hey! Leave me a message.</p>
        )}
        <p className="dialogue-aside">
          {status === "sent" ? "It goes to my email inbox, so I’ll see it there." : "I’d love to hear about UI/UX, front-end and data work."}
        </p>
      </div>

      <div className="dialogue-face" aria-hidden="true">
        <ViaPortrait happy={status === "sent"} />
        <span>Via</span>
      </div>

      {status === "sent" ? (
        <div className="dialogue-form">
          <button type="button" className="btn small-btn" onClick={() => { setDraft(empty); setStatus("idle"); opened.current = Date.now(); }}>
            Write another
          </button>
        </div>
      ) : (
        <form className="dialogue-form" onSubmit={send} aria-label="Send Via a message" aria-busy={sending}>
          <div className="dialogue-field">
            <label htmlFor="dialogue-name">Name</label>
            <input {...field("name")} autoComplete="name" maxLength={80} pattern=".*\S.*" readOnly={sending} />
          </div>
          <div className="dialogue-field">
            <label htmlFor="dialogue-email">Email</label>
            <input {...field("email")} type="email" autoComplete="email" maxLength={120} spellCheck={false} readOnly={sending} />
          </div>
          <div className="dialogue-field wide">
            <label htmlFor="dialogue-message">Message</label>
            <textarea {...field("message")} rows={2} maxLength={1500} readOnly={sending} />
          </div>
          <input type="checkbox" name="botcheck" className="dialogue-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="dialogue-send wide">
            <button type="submit" className="btn small-btn" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
            <p role="status">
              {sending && "Carrying your message over…"}
              {status === "failed" && <>That didn’t go through. Your words are still here, so try again or <a href={mailto}>email me instead</a>.</>}
              {status === "off" && <>Sending isn’t switched on yet. <a href={mailto}>Email me instead</a>.</>}
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
