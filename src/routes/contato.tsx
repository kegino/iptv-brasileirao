import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Brasileirão — Atendimento humano todos os dias no WhatsApp";
const DESCRIPTION =
  "Fale com a equipe do IPTV Brasileirão pelo WhatsApp para solicitar teste grátis, assinar, renovar seu plano ou receber suporte técnico de instalação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Brasileirão",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe{" "}
              <span className="text-[#15803D]">IPTV Brasileirão</span>
            </>
          }
          description="Suporte humano todos os dias no WhatsApp — inclusive em domingos de rodada, feriados e noites de clássico."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis e Assinatura",
              d: "Quer testar a estabilidade antes do jogo ou escolher seu plano? Ativamos em minutos.",
              k: "Assinatura e Teste IPTV Brasileirão",
            },
            {
              icon: Clock,
              t: "Renovação Sem Queda",
              d: "Seu período está vencendo? Renove rápido mantendo seus canais favoritos e lista intactos.",
              k: "Renovação IPTV Brasileirão",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa escolher o player para Smart TV, TV Box ou Fire Stick? Configuramos junto com você.",
              k: "Suporte Técnico IPTV Brasileirão",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#15803D] bg-white p-7 shadow-xs"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#15803D]/10 text-[#15803D]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0B2545]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0B2545] p-10 text-center text-white border border-[#EAB308]/35 shadow-navy">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FACC15]">
            Canal Direto • Atendimento Humano Todos os Dias
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
