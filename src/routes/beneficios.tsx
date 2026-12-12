import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Radio,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV Brasileirão — Futebol em 4K 60fps sem travar";
const DESCRIPTION =
  "Conheça os diferenciais do IPTV Brasileirão: servidores H265 no Brasil, baixa latência no gol, 35.000+ canais, Série A, Série B, filmes, séries e suporte humano.";

const BENEFITS = [
  {
    icon: Trophy,
    t: "Cobertura total do futebol brasileiro",
    d: "Série A, Série B, Copa do Brasil, Estaduais, Libertadores e Sul-Americana organizados na mesma grade.",
  },
  {
    icon: Zap,
    t: "Servidores H265 antitravamento",
    d: "Compressão moderna com rotas otimizadas no Brasil para suportar picos de audiência em clássicos e finais.",
  },
  {
    icon: Radio,
    t: "Atraso reduzido no lance do gol",
    d: "Fluxos em MPEGTS e HLS ajustados para entregar menor latência e 60 quadros por segundo na sua tela.",
  },
  {
    icon: Tv,
    t: "Mais de 35.000 canais ao vivo",
    d: "Canais esportivos, abertos, fechados, infantis, notícias e variedades em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    t: "Filmes e séries sob demanda",
    d: "Biblioteca atualizada semanalmente com lançamentos dublados, legendados e categoria Adulto (+18) opcional.",
  },
  {
    icon: MonitorPlay,
    t: "Multiplataforma de verdade",
    d: "Assista na Smart TV Samsung, LG, Android TV, Roku, Fire Stick, TV Box, celular Android, iPhone, PC e MAG.",
  },
  {
    icon: Globe,
    t: "Protocolos M3U, HLS, MPEGTS e RTMP",
    d: "Compatível com TiviMate, XCIPTV Player, IPTV Smarters Pro, SmartOne, DuplexPlay e principais players.",
  },
  {
    icon: Wifi,
    t: "Múltiplas qualidades por canal",
    d: "Alterne facilmente entre 4K na fibra da sala e HD leve quando estiver assistindo no celular em 4G/5G.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Especialistas de verdade no WhatsApp para instalar, configurar e atender inclusive em domingos de rodada.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Engenharia de Transmissão"
          title={
            <>
              Por que torcedores escolhem o{" "}
              <span className="text-[#15803D]">IPTV Brasileirão</span>
            </>
          }
          description="Construído para aguentar rodada cheia de domingo às 16h, com qualidade de cinema para toda a família no restante da semana."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }, idx) => (
            <article
              key={t}
              className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md ${
                idx % 2 === 0 ? "border-t-4 border-t-[#15803D]" : "border-t-4 border-t-[#EAB308]"
              }`}
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#0B2545] text-[#FACC15]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0B2545]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#0B2545] p-8 sm:p-12 text-center text-white border border-[#EAB308]/35 shadow-navy">
          <ShieldCheck className="mx-auto size-9 text-[#FACC15]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
            Comprove a fluidez 60fps na sua própria TV
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Solicite um teste grátis no WhatsApp sem precisar cadastrar cartão e veja a qualidade antes de assinar.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV Brasileirão"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Brasileirão"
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
