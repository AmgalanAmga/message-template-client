import { getTemplates } from "@/app/actions";
import { TemplateList } from "@/components/template-list";

const Home = async () => {
  const templates = await getTemplates();

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Message templates</h1>
      <TemplateList templates={templates} />
    </main>
  );
};

export default Home;
