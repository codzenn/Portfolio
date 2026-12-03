"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { validateContactPayload, type ContactValidationResult } from "@/lib/contact";

export function NoteForm() {
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [errors,setErrors] = useState<ContactValidationResult["fieldErrors"]>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key:string) => String(data.get(key) ?? "");
    const payload = {name:value("name"), email:value("email"), message:value("message"), company:value("company")};
    const checked = validateContactPayload(payload);
    setErrors(checked.fieldErrors);
    if (!checked.ok) { setMessage("Please check the highlighted fields."); form.querySelector<HTMLElement>(`[name="${Object.keys(checked.fieldErrors)[0]}"]`)?.focus(); return; }
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const result = await response.json();
      setMessage(result.message || "Delivery failed. Please email me directly.");
      if (result.fieldErrors) setErrors(result.fieldErrors);
      if (response.ok && result.ok) form.reset();
    } catch { setMessage("Unable to connect. Please try again or email me directly."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} noValidate>
    <div className="fields">{(["name","email","message"] as const).map(k=><label key={k}>{k === "message" ? "Your note" : `Your ${k}`}
      {k === "message" ? <textarea rows={4} name={k} required aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-error` : undefined}/> : <input name={k} type={k==="email"?"email":"text"} autoComplete={k} required aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-error` : undefined}/>}
      {errors[k] && <small id={`${k}-error`}>{errors[k]}</small>}
    </label>)}</div>
    <input name="company" hidden tabIndex={-1} autoComplete="off" aria-label="Company"/>
    <button className="button ink" disabled={busy}>{busy ? "Sending..." : "Send note"} <Send size={16}/></button>
    <p role="status">{message}</p>
  </form>;
}
