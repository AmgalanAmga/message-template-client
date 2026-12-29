"use server";

import { requestService, type ActionResult } from "@/lib/service";

export type MessageTemplate = {
  id: string;
  name: string;
  subject: string;
  text: string;
  html: string;
};

type SendResult = ActionResult<{
  id: string;
  email: string;
  templateId: string;
  status: "accepted";
}>;

export const getTemplates = async () => requestService<{ templates: MessageTemplate[] }>("/templates");

export const getTemplate = async (id: string) => requestService<{ template: MessageTemplate }>(`/templates/${encodeURIComponent(id)}`);

export const sendMessage = async (_previous: SendResult | null, formData: FormData): Promise<SendResult> =>
  requestService("/messages/send", {
    method: "POST",
    body: JSON.stringify({
      email: formData.get("email"),
      templateId: formData.get("templateId"),
    }),
  });
