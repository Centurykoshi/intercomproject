# InterComClone

A help-desk practice interface built as an internship prototype. The **Inbox** contains three fictional conversations for exploring the workflow without an account or API key. It is not connected to Intercom, a live inbox, or any customer.

![Local help desk prototype with callouts for status filters, a fictional conversation, saved practice notes, and the note field.](docs/images/practice-guide.png)

1. Start in **Inbox**, then choose **All**, **Open**, or **Resolved** to filter the sample list.
2. Pick a conversation to read the fictional request. **Resolve conversation** marks it resolved; open the **Resolved** filter and choose **Reopen conversation** to bring it back.
3. Saved practice notes appear in the conversation.
4. Type a note and choose **Save note**. Notes and status stay in this browser and survive a refresh. Nothing is sent to another person. Clearing site data resets the practice inbox.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The Inbox does not need a database, credentials, or external integration. The chat tab is separate: its [optional server endpoint](src/app/api/chatbot/route.ts) reads `GEMINI_API_KEY`. Keep that key server-side in a local environment file, never commit it, and do not put it in a `NEXT_PUBLIC_` variable. The endpoint currently targets the fixed `gemini-1.5-flash` model, which may require an update if not available. The practice inbox does not call it.

See [SampleInbox](src/app/components/SampleInbox.tsx) for the sample content and local workflow.
