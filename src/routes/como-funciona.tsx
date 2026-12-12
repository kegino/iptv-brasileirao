import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o IPTV Brasileirão — Instalação passo a passo em 5 minutos";
const DESCRIPTION =
  "Aprenda como ativar o IPTV Brasileirão na Smart TV, TV Box, Fire Stick ou celular em 6 passos rápidos com suporte humano no WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou teste grátis",
    d: "Decida entre Mensal (R$35), Trimestral (R$90), Semestral (R$170), Anual (R$280) ou comece com o teste grátis.",
  },
  {
    n: "02",
    t: "Confirme pelo link oficial ou WhatsApp",
    d: "Pagamento rápido via Pix ou cartão em ambiente protegido, sem fidelidade nem burocracia.",
  },
  {
    n: "03",
    t: "Receba login e lista M3U/Xtream",
    d: "Nossa equipe envia suas credenciais em minutos junto com a indicação do melhor app para seu aparelho.",
  },
  {
    n: "04",
    t: "Instale o aplicativo na sua tela",
    d: "Compatível com Smart TV Samsung, LG, Roku, Android TV, Fire Stick, TV Box, celulares e receptores MAG.",
  },
  {
    n: "05",
    t: "Carregue a grade esportiva 4K",
    d: "Insira os dados no player e visualize instantaneamente os canais do Brasileirão, esportes, filmes e séries.",
  },
  {
    n: "06",
    t: "Conte com suporte todos os dias",
    d: "Precisa otimizar o buffer para o clássico ou adicionar favoritos? Nosso atendimento humano ajuda na hora.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar e assistir ao IPTV Brasileirão",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo"
          title={
            <>
              Instalação simples para{" "}
              <span className="text-[#15803D]">não perder o apito inicial</span>
            </>
          }
          description="Mesmo que você nunca tenha usado IPTV antes, nosso time orienta cada etapa em poucos minutos pelo WhatsApp."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-[#15803D]/40 hover:shadow-md"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#EAB308] font-display text-lg font-extrabold text-[#0B2545]">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#0B2545]">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ajuda para Instalar IPTV Brasileirão"
            label="Fazer Teste Grátis com Ajuda"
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
      </section>
    </div>
  );
}
