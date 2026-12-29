import Link from "next/link";
import { getTemplate } from "@/app/actions";
import { TemplateDetails } from "@/components/template-details";

const TemplatePage = async ({ params }: PageProps<"/templates/[templateId]">) => {
  const { templateId } = await params;
  const template = await getTemplate(templateId);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        Back to templates
      </Link>
      <TemplateDetails template={template} />
    </main>
  );
};

export default TemplatePage;
