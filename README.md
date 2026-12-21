# InterComClone

A Next.js help-desk interface prototype built as an internship project. Its navigation shows two experiences: an inbox sidebar with sample categories and a chat panel with an optional Gemini-backed endpoint. It is not connected to an Intercom workspace or live ticket data.

## Tour the interface

![Local browser screenshot showing the sample Inbox and expanded Teams section, with callouts on the Inbox control, Teams toggle, and example category.](docs/images/intercom-inbox.png)

1. Hover the left rail and click **Inbox** to open the help desk. Clicking it again closes the panel.
2. Click **Teams**, **Views**, or **Inbox** to expand and collapse the section.
3. The categories and counts are sample values from the component. This prototype does not open a live ticket queue when you select a row.

![Local browser screenshot showing the Chatbot panel and an unsent example, with callouts on the Chatbot control, composer and send arrow.](docs/images/intercom-chat.png)

*These are real local Chromium captures. The inbox entries come from hardcoded sample data, and the fictional chat message was not sent.*

1. Open **Chatbot** from the same rail.
2. Type a message in the bottom composer. **Shift+Enter** adds a new line.
3. The send arrow or **Enter** submits the text to `/api/chatbot`. A successful response appears in the conversation. The UI holds the transcript in React state, so a full reload clears it. The route submits only the current message, not the visible conversation history.

## Run locally

Use Node.js 22 and npm. There is no database or sign-in step.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) at desktop width. The shell uses viewport-based widths, so this is not a polished mobile layout. The navigation icons load from [Lordicon](https://lordicon.com/); the shell’s typography uses Geist via `next/font`.

You can browse both panels and type without providing credentials. The optional [chat endpoint](src/app/api/chatbot/route.ts) requires a server-side `GEMINI_API_KEY` in a local environment file. The prototype targets the fixed `gemini-1.5-flash` model; a valid key alone will not help if that model is no longer available to your account. The local UI walkthrough did not send any messages or test the provider. Do not use real customer data for testing.

## Source map

- [Navigation and panel switching](src/app/components/Sidestbar.tsx)
- [Inbox categories and sample counts](src/app/components/Sidebar.tsx)
- [Chat composer and in-memory transcript](src/app/components/Chatbot.tsx)
- [Optional Gemini request](src/app/api/chatbot/route.ts)
