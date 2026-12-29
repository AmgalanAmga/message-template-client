# Message templates

A small Next.js frontend for learning backend integration. Pages fetch template data and pass it to display components. The send form submits through a Server Action.

| Page or component | Server Action | Service endpoint |
| --- | --- | --- |
| Home page → `TemplateList` | `getTemplates()` | `GET /templates` |
| Template page → `TemplateDetails` | `getTemplate(templateId)` | `GET /templates/:templateId` |
| `SendMessage` | `sendMessage(previous, formData)` | `POST /messages/send` |

The home page lists templates. Clicking **View template** opens its details and email form. The form sends `{ email, templateId }` as JSON and displays the service response.

Each action in `app/actions.ts` makes a direct `fetch` request. The service provides the template content and validates the send request. Styling uses Tailwind utilities and shadcn/ui components.

## Run locally

Start the existing service on port 8787, then run the client:

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). Set `MESSAGE_TEMPLATE_SERVICE_URL` in `.env.local` to connect to a different service URL. Email provider credentials stay in the service.

## Checks

```sh
npm run lint
npm run build
```
