import Link from "next/link";
import type { MessageTemplate } from "@/app/actions";
import { Button } from "@/components/ui/button";

export const TemplateList = ({ templates }: { templates: MessageTemplate[] }) => {
  return (
    <ul className="space-y-3">
      {templates.map((template) => (
        <li key={template.id} className="flex items-center justify-between gap-4 rounded-lg border p-4">
          <div>
            <h2 className="font-medium">{template.name}</h2>
            <p className="text-sm text-muted-foreground">{template.subject}</p>
          </div>
          <Button asChild variant="outline">
            <Link href={`/templates/${template.id}`}>View template</Link>
          </Button>
        </li>
      ))}
    </ul>
  );
};
