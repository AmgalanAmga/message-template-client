import { Suspense } from "react";
import { Mail } from "lucide-react";
import { TemplateEditor } from "@/components/template-editor";
import { getTemplates } from "./actions";

const Templates = async () => {
  const result = await getTemplates();

  if (!result.data) return <p role="alert" className="text-sm text-destructive">{result.error}</p>;
  if (!result.data.templates.length) return <p className="text-sm text-muted-foreground">No templates available.</p>;

  return <TemplateEditor templates={result.data.templates} />;
};

const Home = () => (
  <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
    <header className="space-y-2">
      <h1 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
        <Mail className="size-6" aria-hidden="true" />
        Message templates
      </h1>
      <p className="text-sm text-muted-foreground">Choose a template, preview it, and send an email.</p>
    </header>
    <Suspense fallback={<p role="status" className="text-sm text-muted-foreground">Loading templates…</p>}>
      <Templates />
    </Suspense>
  </main>
);

export default Home;
