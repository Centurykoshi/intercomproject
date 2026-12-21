# InterComClone

**[Open the live practice inbox](https://century-practice-inbox.vercel.app/)**

A help-desk practice interface built as an internship prototype. The **Inbox** contains three fictional conversations for exploring the workflow without an account or API key. It is not connected to Intercom, a live inbox, or any customer.

![Local production browser screenshot with callouts for the filters, fictional conversation, saved note, and note field.](docs/images/practice-guide.png)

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

Open [localhost:3000](http://localhost:3000). No API keys, database, account or environment file is required. The older chat integration is disabled for this offline prototype: its endpoint returns HTTP 410 and never calls an external provider.

See [SampleInbox](src/app/components/SampleInbox.tsx) for the sample content and local workflow.
