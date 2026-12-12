import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, Headphones } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV Brasileirão — Assinatura a partir de R$35/mês em 4K";
const DESCRIPTION =
  "Confira os planos do IPTV Brasileirão: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. Todas as rodadas da Série A, Série B, Copa do Brasil e 35.000+ canais.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Brasileirão",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Brasileirão ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos Oficiais"
          title={
            <>
              Escolha a duração ideal e{" "}
              <span className="text-[#15803D]">assista à temporada inteira</span>
            </>
          }
          description="O catálogo com 35.000+ canais, Brasileirão Série A e B, Copa do Brasil, filmes e séries em 4K é completo em todos os planos."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Zap,
              t: "Liberação em poucos minutos",
              d: "Confirmou o pagamento, nossa equipe já ativa suas credenciais M3U e Xtream Codes para o jogo de hoje.",
            },
            {
              icon: ShieldCheck,
              t: "Sem contrato de fidelidade",
              d: "Você paga apenas pelo período escolhido — sem cobranças recorrentes inesperadas no cartão.",
            },
            {
              icon: Headphones,
              t: "Instalação assistida",
              d: "Ajudamos você a configurar na Smart TV, Fire Stick, TV Box ou celular direto pelo WhatsApp.",
            },
          ].map(({ icon: Icon, t, d }) => (
            <article key={t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="grid size-10 place-items-center rounded-xl bg-[#15803D]/10 text-[#15803D]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0B2545]">{t}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0B2545] p-8 sm:p-12 text-center text-white border border-[#EAB308]/35 shadow-navy">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Quer testar a estabilidade antes de escolher o plano?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Solicite seu teste grátis pelo WhatsApp ou garanta agora mesmo sua vaga na temporada com desconto no plano anual.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Brasileirão"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Plano IPTV Brasileirão"
              label="Assinar Agora"
              variant="gold"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
