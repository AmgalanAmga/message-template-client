# Message templates

A minimal Next.js frontend for `message-template-service`. Select a template, preview its HTML or plain text, enter a recipient, and send an email.

## Development

Start the existing service on port 8787, then run the client:

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). Set `MESSAGE_TEMPLATE_SERVICE_URL` in `.env.local` to use a different service URL. Keep email provider credentials in the service.

## Implementation

- Server Actions call `GET /templates`, `GET /templates/:templateId`, and `POST /messages/send`.
- The service supplies template content and validates requests.
- The UI uses shadcn/ui components, Lucide icons, and Tailwind utilities. Global CSS contains only Tailwind imports and the shadcn theme.
- A successful send means the email provider accepted the message.

Add shadcn components with `npx shadcn@latest add <component>`.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
```
