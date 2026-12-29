import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MessageTemplate } from "@/app/actions";

export const TemplateList = ({ templates }: { templates: MessageTemplate[] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {templates.map((template) => (
      <Link href={`/templates/${template.id}`} key={template.id} className="group min-w-0 overflow-hidden rounded-[20px] border bg-card p-2.5 shadow-[0_2px_8px_#18203b03] transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_12px_30px_-15px_#3454d140] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none">
        <div className="flex h-64 justify-center overflow-hidden rounded-xl bg-muted px-4 pt-7 transition-colors group-hover:bg-accent">
          <div aria-hidden="true" className="w-[600px] shrink-0 origin-top scale-[0.43] overflow-hidden rounded-xl bg-white shadow-[0_4px_25px_#18203b14] transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none">
            <iframe title={`${template.name} preview`} srcDoc={template.html} sandbox="" referrerPolicy="no-referrer" tabIndex={-1} loading="lazy" className="pointer-events-none h-[700px] w-[600px] border-0" />
          </div>
        </div>
        <div className="px-3 pb-4 pt-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="pt-1 text-[15px] font-semibold leading-6 tracking-[-0.35px]">{template.name}</h2>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span>
          </div>
          <p className="mt-2 min-h-10 text-[13px] leading-5 text-muted-foreground">{template.subject}</p>
        </div>
      </Link>
    ))}
    {!templates.length && <p className="py-10 text-sm text-muted-foreground">No templates available.</p>}
  </div>
);
