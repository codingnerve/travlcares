import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { business } from "@/config/site";

export function LegalPage({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-paper">
        <div className="container-page py-12 lg:py-16">
          <Breadcrumbs items={[{ label: title, href: path }]} />
          <h1 className="h-section mt-6">{title}</h1>
          {business.legalEffectiveDate && (
            <p className="mt-3 text-muted">
              Effective date: {business.legalEffectiveDate}
            </p>
          )}
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-page">
          <div className="prose-copy">{children}</div>
        </div>
      </section>
    </>
  );
}
