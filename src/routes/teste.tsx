import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Trophy } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Brasileirão — Liberação imediata no WhatsApp";
const DESCRIPTION =
  "Peça seu teste grátis do IPTV Brasileirão sem cartão de crédito. Teste Série A, Série B, Copa do Brasil e 35.000+ canais em 4K direto na sua TV.";

const INCLUDES = [
  "Acesso liberado em poucos minutos pelo WhatsApp",
  "Canais esportivos do Brasileirão Série A, Série B e Copa do Brasil",
  "Grade completa com 35.000+ canais ao vivo, filmes e séries",
  "Sinal H265 em 4K, Full HD, HD e SD para testar sua conexão",
  "Compatível com Smart TV, TV Box, Fire Stick, Android e iPhone",
  "Zero cobrança automática e zero necessidade de cartão de crédito",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Sem Compromisso"
              title={
                <>
                  Experimente o IPTV Brasileirão{" "}
                  <span className="text-[#15803D]">antes de assinar</span>
                </>
              }
              description="Nada melhor do que conferir a imagem 4K e a estabilidade antitravamento rodando na sua própria TV antes de escolher seu plano."
              center={false}
            />

            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Brasileirão"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Brasileirão"
                label="Assinar Agora"
                variant="navy"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#0B2545] p-8 sm:p-10 text-white border-2 border-[#EAB308]/60 shadow-navy">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAB308]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FACC15]">
              <Trophy className="size-3.5" aria-hidden="true" />
              Liberação Rápida
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              3 passos para testar agora mesmo
            </h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-slate-200">
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#EAB308] font-display font-extrabold text-[#0B2545]">
                  1
                </span>
                <span>
                  Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para abrir nosso WhatsApp
                  oficial com a mensagem preenchida.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#EAB308] font-display font-extrabold text-[#0B2545]">
                  2
                </span>
                <span>
                  Informe qual aparelho você vai usar (Smart TV, TV Box, Fire Stick ou celular) e receba o acesso de
                  teste.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#EAB308] font-display font-extrabold text-[#0B2545]">
                  3
                </span>
                <span>
                  Valide os canais esportivos em 4K, a velocidade de troca de canais e o catálogo de filmes e séries.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
