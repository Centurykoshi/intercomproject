"use client";

import { useEffect, useState, type FormEvent } from "react";

const samples = [
  { id: "demo-1", title: "Where do I find my receipt?", message: "I’m testing a sample order. Where would I find its receipt?" },
  { id: "demo-2", title: "Make text larger", message: "I’m testing the reading screen. Is there a larger text option?" },
  { id: "demo-3", title: "Update notification settings", message: "I’m trying the demo. Can I turn weekly reminders off?" },
];
type TicketState = { resolved?: boolean; notes?: string[] };
const storageKey = "intercomprototype.sample-inbox.v1";

export default function SampleInbox() {
  const [selected, select] = useState(samples[0].id);
  const [filter, setFilter] = useState<"all" | "open" | "resolved">("all");
  const [states, setStates] = useState<Record<string, TicketState>>({});
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw Error("Invalid state");
        const restored: Record<string, TicketState> = {};
        for (const { id } of samples) {
          const value = parsed[id];
          if (!value || typeof value !== "object") continue;
          restored[id] = {
            resolved: value.resolved === true,
            notes: Array.isArray(value.notes) ? value.notes.filter((x: unknown) => typeof x === "string").slice(0, 100) : [],
          };
        }
        setStates(restored);
      }
      setReady(true);
    } catch {
      setFeedback("This browser couldn't read sample activity. No saved data was overwritten.");
    }
  }, []);

  const filtered = samples.filter(({ id }) => filter === "all" || Boolean(states[id]?.resolved) === (filter === "resolved"));
  const active = filtered.find(({ id }) => id === selected) ?? filtered[0];
  const state = active ? states[active.id] : undefined;
  const persist = (id: string, update: TicketState, status: string) => {
    const next = { ...states, [id]: { ...states[id], ...update } };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setStates(next);
      setFeedback(status);
      return true;
    } catch {
      setFeedback("This browser couldn't save the change. Try again.");
      return false;
    }
  };
  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !active || !note.trim()) return;
    if (persist(active.id, { notes: [...(state?.notes ?? []), note.trim()].slice(-100) }, "Private note saved in this browser.")) setNote("");
  }
  return (
    <section className="w-full max-w-5xl p-4 sm:p-8" aria-labelledby="sample-inbox-title">
      <header className="mb-4">
        <h1 id="sample-inbox-title" className="text-3xl font-semibold">Practice inbox</h1>
        <p className="mt-2 text-sm text-gray-600">Fictional conversations only. Notes and status are stored in this browser. Nothing is sent.</p>
      </header>
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Conversation status">
        {(["all","open","resolved"] as const).map((status) => <button type="button" aria-pressed={filter === status} key={status} onClick={() => { setFilter(status); setNote(""); }} className={"rounded-md border px-3 py-1.5 text-sm capitalize " + (filter === status ? "bg-gray-900 text-white" : "bg-white text-gray-800")}>{status}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <ul aria-label="Sample conversations" className="space-y-2">
          {filtered.map((item) => <li key={item.id}><button type="button" aria-pressed={active?.id === item.id} onClick={() => { select(item.id); setNote(""); }} className={"w-full rounded-lg border p-3 text-left " + (active?.id === item.id ? "bg-gray-100" : "bg-white")}><span className="block font-medium">{item.title}</span><span className="text-sm text-gray-600">{states[item.id]?.resolved ? "Resolved" : "Open"}</span></button></li>)}
          {!filtered.length && <li className="rounded-md border border-dashed p-3 text-sm">No sample conversations match this filter.</li>}
        </ul>
        {active && <article className="rounded-lg border bg-white p-4 text-gray-900">
          <h2 className="text-xl font-semibold">{active.title}</h2>
          <p className="my-3 rounded-lg bg-gray-100 p-3">{active.message}</p>
          <button disabled={!ready} type="button" className="mb-4 rounded-md border px-3 py-2 text-sm disabled:opacity-50" onClick={() => { if (persist(active.id, { resolved: !state?.resolved }, state?.resolved ? "Conversation reopened." : "Conversation resolved.")) setNote(""); }}>{state?.resolved ? "Reopen conversation" : "Resolve conversation"}</button>
          <h3 className="font-semibold">Private practice notes</h3>
          {state?.notes?.length ? <ul className="mb-3 mt-2 list-disc space-y-1 pl-5">{state.notes.map((item, index) => <li key={index} className="whitespace-pre-wrap break-words">{item}</li>)}</ul> : <p className="mb-3 mt-2 text-sm text-gray-600">No notes yet.</p>}
          <form onSubmit={saveNote}>
            <label htmlFor="practice-note" className="text-sm font-medium">Add a local note</label>
            <textarea id="practice-note" className="mt-1 block w-full rounded-md border p-2" rows={3} value={note} maxLength={2000} onChange={(e) => setNote(e.target.value)} />
            <button className="mt-2 rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50" disabled={!ready || !note.trim()}>Save note</button>
          </form>
        </article>}
      </div>
      <p role="status" className="mt-3 text-sm text-gray-700">{feedback}</p>
    </section>
  );
}
