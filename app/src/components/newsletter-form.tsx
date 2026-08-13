"use client";

import { useState } from "react";

/**
 * ZENZ newsletter form. A client leaf so it can hold its own state without
 * touching the server-rendered shell. No backend is wired — the brand-forged
 * site presents the form and thanks the visitor (the platform owns any real
 * list integration later). Label above input, error below, tactile :active.
 */
export function NewsletterForm() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
  }

  return (
    <form className="mx-auto w-full max-w-md" onSubmit={onSubmit} noValidate>
      <label
        className="block text-[11px] uppercase tracking-[0.18em] text-mute"
        htmlFor="zenz-email"
      >
        Email
      </label>
      <div className="mt-3 flex items-center gap-3 border-b border-ink/20 pb-2">
        <input
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-mute/70"
          id="zenz-email"
          onChange={(event) => {
            setValue(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="you@example.com"
          type="email"
          value={value}
        />
        <button
          className="shrink-0 border border-ink px-5 py-2 text-[12px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-paper active:-translate-y-px"
          type="submit"
        >
          Join the list
        </button>
      </div>
      <div className="mt-2 min-h-4 text-sm">
        {status === "error" && (
          <p className="text-zenz">
            Enter a valid email and I will write to you properly.
          </p>
        )}
        {status === "done" && (
          <p className="text-ink">You are on the list. The first note is on its way.</p>
        )}
      </div>
    </form>
  );
}