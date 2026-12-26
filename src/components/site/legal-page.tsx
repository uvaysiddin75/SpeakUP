import { PageBody, PageHead } from "@/components/site/page-head";
import { CONTACT_EMAIL } from "@/data/site/links";

export type LegalText = { title: string; updated: string; sections: [heading: string, body: string][] };

/** A document in numbered points, with its contents at the side on a wide screen. */
export function LegalPage({ text }: { text: LegalText }) {
  return (
    <>
      <PageHead title={text.title}>
        <p className="mt-4 text-sm text-white/70">{text.updated}</p>
      </PageHead>
      <PageBody>
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav className="hidden lg:block" aria-label={text.title}>
            <ol className="sticky top-28 space-y-2 text-sm text-muted-foreground">
              {text.sections.map(([heading], index) => (
                <li key={heading}>
                  <a href={`#p${index + 1}`} className="hover:text-primary hover:underline">
                    {index + 1}. {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="max-w-3xl space-y-9">
            {text.sections.map(([heading, body], index) => (
              <section key={heading} id={`p${index + 1}`} className="scroll-mt-28 space-y-2">
                <h2 className="font-display text-xl font-bold">
                  {index + 1}. {heading}
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{body}</p>
              </section>
            ))}
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </article>
        </div>
      </PageBody>
    </>
  );
}
