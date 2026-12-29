"use client";

import { useActionState, useState, useTransition } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { getTemplate, sendMessage, type MessageTemplate } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export const TemplateEditor = ({ templates }: { templates: MessageTemplate[] }) => {
  const [template, setTemplate] = useState(templates[0]);
  const [previewError, setPreviewError] = useState("");
  const [loading, startTransition] = useTransition();
  const [result, send, sending] = useActionState(sendMessage, null);

  const selectTemplate = (id: string) => {
    startTransition(async () => {
      const result = await getTemplate(id);
      if (!result.data) {
        setPreviewError(result.error);
        return;
      }
      setTemplate(result.data.template);
      setPreviewError("");
    });
  };

  return (
    <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
      <form action={send} className="space-y-5 rounded-lg border bg-card p-5">
        <div className="space-y-2">
          <Label htmlFor="template">Template</Label>
          <div className="[&>div]:w-full">
            <NativeSelect
              id="template"
              name="templateId"
              value={template.id}
              onChange={(event) => selectTemplate(event.target.value)}
              disabled={loading || sending}
              required
            >
              {templates.map((item) => (
                <NativeSelectOption key={item.id} value={item.id}>{item.name}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Recipient email</Label>
          <Input id="email" name="email" type="email" placeholder="someone@example.com" autoComplete="email" required disabled={sending} />
        </div>
        <Button type="submit" className="w-full" disabled={loading || sending}>
          {sending ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {sending ? "Sending…" : "Send email"}
        </Button>
        {previewError && <p role="alert" className="text-sm text-destructive">{previewError}</p>}
        {result?.error && <p role="alert" className="text-sm text-destructive">{result.error}</p>}
        {result?.data && (
          <p role="status" className="break-words text-sm text-muted-foreground">
            Email accepted for {result.data.email}. Message ID: {result.data.id}
          </p>
        )}
      </form>
      <section className="min-w-0 overflow-hidden rounded-lg border bg-card" aria-label="Template preview" aria-busy={loading}>
        <div className="border-b p-5">
          <h2 className="font-medium">{template.subject}</h2>
          <p role="status" className="mt-1 text-sm text-muted-foreground">{loading ? "Loading preview…" : template.name}</p>
        </div>
        <iframe title={template.name} srcDoc={template.html} sandbox="" referrerPolicy="no-referrer" className="h-[600px] w-full border-0 bg-white" />
        <details className="border-t p-5">
          <summary className="cursor-pointer text-sm font-medium">Plain text</summary>
          <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-sm text-muted-foreground">{template.text}</pre>
        </details>
      </section>
    </div>
  );
};
