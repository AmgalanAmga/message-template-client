import { ChevronDown } from "lucide-react";
import type { MessageTemplate } from "@/app/actions";
import { SendMessage } from "@/components/send-message";

export const TemplateDetails = ({ template }: { template: MessageTemplate }) => (
  <div>
    <h1 className="mb-8 text-3xl font-semibold leading-tight tracking-[-1px] sm:text-[40px]">{template.name}</h1>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="min-w-0 overflow-hidden rounded-[20px] border bg-card" aria-label="Email preview">
        <div className="border-b px-5 py-4">
          <span className="text-[11px] text-muted-foreground">Subject</span>
          <p className="mt-1 text-sm leading-6">{template.subject}</p>
        </div>
        <iframe title={template.name} srcDoc={template.html} sandbox="" referrerPolicy="no-referrer" className="h-[620px] w-full border-0 bg-white" />
        <details className="group border-t px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium [&::-webkit-details-marker]:hidden">Plain text<ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" /></summary>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-muted-foreground">{template.text}</pre>
        </details>
      </section>
      <aside className="lg:sticky lg:top-6"><SendMessage templateId={template.id} /></aside>
    </div>
  </div>
);
