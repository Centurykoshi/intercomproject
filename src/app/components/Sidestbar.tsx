"use client";

import { useState } from "react";
import { House, Inbox, MessageCircle } from "lucide-react";
import Chatbot from "./Chatbot";
import Sidebar from "./Sidebar";
import SampleInbox from "./SampleInbox";

export default function Sidestbar() {
  const [active, setActive] = useState<"home" | "inbox" | "chatbot">("home");
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav aria-label="Prototype navigation" className="sticky top-0 z-20 flex flex-wrap gap-2 border-b bg-white px-3 py-2">
        {([{ id: "home", label: "Home", Icon: House }, { id: "inbox", label: "Inbox", Icon: Inbox }, { id: "chatbot", label: "Chatbot", Icon: MessageCircle }] as const).map(({ id, label, Icon }) => (
          <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)} className={"inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium " + (active === id ? "bg-gray-900 text-white" : "text-gray-800 hover:bg-gray-100")}>
            <Icon size={16} aria-hidden="true" />{label}
          </button>
        ))}
      </nav>
      {active === "home" && <main className="mx-auto max-w-3xl px-5 py-12"><h1 className="text-3xl font-semibold">Help desk prototype</h1><p className="mt-3 text-gray-700">Explore the Inbox with fictional conversations, or open the separate Chatbot demo.</p></main>}
      {active === "inbox" && <div className="flex items-start"><aside className="hidden min-h-screen w-48 shrink-0 bg-gray-100 p-3 xl:block"><Sidebar isActive /></aside><SampleInbox /></div>}
      <div className="mx-auto w-full max-w-4xl px-4"><Chatbot isActive={active === "chatbot"} /></div>
    </div>
  );
}
