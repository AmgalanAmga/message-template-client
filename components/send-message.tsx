"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendMessage } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const SendMessage = ({ templateId }: { templateId: string }) => {
  const [result, action, pending] = useActionState(sendMessage, null);

  return (
    <form action={action} className="space-y-4 rounded-lg border p-4">
      <h2 className="font-semibold">Send this template</h2>
      <input type="hidden" name="templateId" value={templateId} />
      <div className="space-y-2">
        <Label htmlFor="email">Recipient email</Label>
        <Input id="email" name="email" type="email" placeholder="someone@example.com" required />
      </div>
      <Button type="submit" disabled={pending}>
        <Send aria-hidden="true" />
        {pending ? "Sending…" : "Send email"}
      </Button>
      {result?.error && (
        <p role="alert" className="text-sm text-destructive">
          {result.error}
        </p>
      )}
      {result?.id && (
        <p role="status" className="break-words text-sm">
          Email accepted for {result.email}. Message ID: {result.id}
        </p>
      )}
    </form>
  );
};
