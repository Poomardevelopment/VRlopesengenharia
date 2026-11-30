import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/schema";
import { createPageMetadata } from "@/lib/seo";
import { formatPhone } from "@/lib/site-settings";
import { readSiteSettings } from "@/lib/site-settings-server";

export const metadata = createPageMetadata({
  title: "Contato e Orçamento de Obras em Manaus",
  description:
    "Solicite orçamento ou visita técnica com a VR Lopes Engenharia em Manaus e no Amazonas. Obras públicas, residenciais, condomínios e reformas.",
  path: "/contato",
  keywords: [
    "orçamento obra Manaus",
    "contato construtora Amazonas",
    "visita técnica engenharia Manaus",
    "VR Lopes Engenharia contato",
  ],
});

export default async function ContatoPage() {
  const settings = await readSiteSettings();

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contato", path: "/contato" }]} />
      <PageHeader
        title="Entre em contato"
        subtitle="Conte o que você precisa construir, reformar ou cuidar."
        breadcrumbs={[{ label: "Contato" }]}
        bgClass="bg-secondary"
      />

      <section className="bg-background py-20">
        <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Atendimento técnico
            </p>
            <h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">
              Vamos entender sua demanda.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Nossa equipe avalia as necessidades do serviço, a localização, os
              materiais, a mão de obra, a logística e o prazo para orientar os
              próximos passos.
            </p>

            <div className="mt-8 space-y-5 text-sm text-muted-foreground">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-primary" size={18} />
                Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo, Manaus – AM
              </p>
              <p className="flex items-center gap-3">
                <Phone className="shrink-0 text-primary" size={18} />
                {formatPhone(settings.whatsapp)}
              </p>
              {settings.email ? (
                <p className="flex items-center gap-3">
                  <Mail className="shrink-0 text-primary" size={18} />
                  {settings.email}
                </p>
              ) : null}
            </div>

            <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
              <div className="mb-2 flex items-center gap-2 text-primary">
                <ShieldCheck size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Dados protegidos
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                As informações são usadas somente para responder à solicitação,
                conforme a nossa política de privacidade.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm sm:p-10">
            <h3 className="text-3xl font-display font-bold text-foreground">
              Envie sua mensagem
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Preencha os dados abaixo e nossa equipe entrará em contato.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
