import { getTemplates } from "@/app/actions";
import { TemplateList } from "@/components/template-list";

const Home = async () => {
  const templates = await getTemplates();

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      <header className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[44px] font-semibold leading-[1.08] tracking-[-2px] sm:text-[64px] sm:tracking-[-3px]">Great emails,<br /><span className="text-primary">ready to send.</span></h1>
          <p className="mt-5 text-sm leading-6 text-muted-foreground sm:text-base">Choose a template. Add a recipient. Send.</p>
        </div>
        <span className="w-fit rounded-full border bg-card px-4 py-2 text-xs text-muted-foreground">{templates.length} templates</span>
      </header>
      <TemplateList templates={templates} />
    </main>
  );
};

export default Home;
