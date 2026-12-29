import type { MessageTemplate } from "@/app/actions";
import { SendMessage } from "@/components/send-message";

export const TemplateDetails = ({ template }: { template: MessageTemplate }) => {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">{template.name}</h1>
        <p className="text-muted-foreground">{template.subject}</p>
      </header>
      <iframe title={template.name} srcDoc={template.html} sandbox="" className="h-[500px] w-full rounded-lg border bg-white" />
      <details className="rounded-lg border p-4">
        <summary className="cursor-pointer font-medium">Plain text</summary>
        <pre className="mt-3 whitespace-pre-wrap font-mono text-sm">{template.text}</pre>
      </details>
      <SendMessage templateId={template.id} />
    </div>
  );
};
