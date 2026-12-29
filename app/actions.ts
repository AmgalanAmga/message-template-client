"use server";

// const serviceUrl = process.env.MESSAGE_TEMPLATE_SERVICE_URL || "http://localhost:8787";
const serviceUrl = "https://message-template-service.amka-storm9812.workers.dev";

export type MessageTemplate = {
  id: string;
  name: string;
  subject: string;
  text: string;
  html: string;
};

type SendResult = {
  id?: string;
  email?: string;
  error?: string;
};

export const getTemplates = async (): Promise<MessageTemplate[]> => {
  const response = await fetch(`${serviceUrl}/templates`, { cache: "no-store" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data.templates;
};

export const getTemplate = async (templateId: string): Promise<MessageTemplate> => {
  const response = await fetch(`${serviceUrl}/templates/${encodeURIComponent(templateId)}`, { cache: "no-store" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data.template;
};

export const sendMessage = async (_previous: SendResult | null, formData: FormData): Promise<SendResult> => {
  try {
    const response = await fetch(`${serviceUrl}/messages/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        templateId: formData.get("templateId"),
      }),
    });
    return await response.json();
  } catch {
    return { error: "Could not send the email. Please try again." };
  }
};
