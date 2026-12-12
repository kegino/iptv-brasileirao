import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Trophy,
  Shield,
  Flame,
  Globe2,
  Tv,
  Film,
  ArrowRight,
  Clock,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV Brasileirão — Série A, Série B e Copa do Brasil em 4K ao Vivo";
const DESCRIPTION =
  "IPTV Brasileirão ao vivo em 4K sem travamentos: todas as 38 rodadas da Série A, Série B, Copa do Brasil, Libertadores e 35.000+ canais, filmes e séries. Teste grátis no WhatsApp.";

const CHAMPIONSHIP_BENTO = [
  {
    icon: Trophy,
    badge: "38 Rodadas",
    accent: "green",
    title: "Brasileirão Série A",
    desc: "Todos os clássicos, rodadas de domingo às 16h e jogos de meio de semana em 4K e 60fps com rotas brasileiras.",
  },
  {
    icon: Shield,
    badge: "Acesso Nacional",
    accent: "gold",
    title: "Brasileirão Série B",
    desc: "Acompanhe cada ponto da disputa pelo acesso sem trocar de aplicativo nem perder transmissões fora de casa.",
  },
  {
    icon: Flame,
    badge: "Mata-Mata",
    accent: "green",
    title: "Copa do Brasil",
    desc: "Emoção do apito inicial aos pênaltis decisivos com sinal H265 de baixa latência para comemorar o gol na hora.",
  },
  {
    icon: Globe2,
    badge: "Continente & Europa",
    accent: "gold",
    title: "Libertadores & Esportes",
    desc: "Libertadores, Sul-Americana, Estaduais, Champions League, Premier League, NBA, UFC e Fórmula 1 incluídos.",
  },
  {
    icon: Tv,
    badge: "Grade Completa",
    accent: "green",
    title: "35.000+ Canais ao Vivo",
    desc: "Canais abertos, fechados, jornalismo, documentários e programação infantil em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    badge: "VOD Atualizado",
    accent: "gold",
    title: "Filmes, Séries & Mais",
    desc: "Catálogo sob demanda atualizado toda semana com áudio dublado e legendado, além de categoria Adulto (+18) opcional.",
  },
] as const;

const MATCHDAY_STEPS = [
  {
    n: "01",
    tag: "Escolha",
    title: "Defina seu plano ou peça teste grátis",
    desc: "Compare os planos Mensal, Trimestral, Semestral ou Anual — ou libere um teste grátis no WhatsApp antes de assinar.",
  },
  {
    n: "02",
    tag: "Ativação",
    title: "Receba os dados em minutos",
    desc: "Nossa equipe humana envia usuário, senha e link M3U/Xtream Codes com orientação sob medida para seu aparelho.",
  },
  {
    n: "03",
    tag: "Apito Inicial",
    title: "Assista em 4K na TV ou celular",
    desc: "Abra o player na Smart TV, TV Box, Fire Stick ou smartphone e curta cada rodada do Brasileirão sem travamentos.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Brasileirão — Assinatura Esportiva 4K",
          category: "Streaming IPTV Esportivo",
          brand: { "@type": "Brand", name: "IPTV Brasileirão" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "10620",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Brasileirão ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias editoriais do Blog IPTV Brasileirão",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Championship Bento Strip */}
      <section className="py-20 sm:py-24 bg-[#FAFAF7]">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Calendário Completo"
              title={
                <>
                  Todos os campeonatos e{" "}
                  <span className="text-[#15803D]">35.000+ canais</span> em uma única grade
                </>
              }
              description="Chega de assinar vários aplicativos separados para descobrir onde vai passar o jogo do seu time."
              center={false}
            />
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#15803D] hover:text-[#0B2545] transition-colors shrink-0"
            >
              Ver todos os diferenciais técnicos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHAMPIONSHIP_BENTO.map(({ icon: Icon, badge, accent, title, desc }) => (
              <article
                key={title}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  accent === "green" ? "border-t-4 border-t-[#15803D]" : "border-t-4 border-t-[#EAB308]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`grid size-11 place-items-center rounded-xl ${
                      accent === "green"
                        ? "bg-[#15803D]/10 text-[#15803D]"
                        : "bg-[#FEFCE8] text-[#A16207] ring-1 ring-[#EAB308]/30"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      accent === "green"
                        ? "bg-[#15803D]/10 text-[#15803D]"
                        : "bg-[#FEF9C3] text-[#854D0E]"
                    }`}
                  >
                    {badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0B2545]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planos" className="border-y border-slate-200 bg-white py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Brasileirão"
            title={
              <>
                Escolha seu plano e entre em campo{" "}
                <span className="text-[#15803D]">ainda hoje</span>
              </>
            }
            description="Todos os planos oferecem a mesma grade premium com 35.000+ canais, futebol brasileiro em 4K, filmes e séries. Quanto maior o período, maior a economia."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0B2545]">
              <CheckCircle2 className="size-4 text-[#15803D]" aria-hidden="true" />
              Pagamento seguro via Pix ou cartão
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0B2545]">
              <CheckCircle2 className="size-4 text-[#15803D]" aria-hidden="true" />
              Sem fidelidade nem renovação surpresa
            </span>
            <Link
              to="/planos"
              className="inline-flex items-center gap-1 font-semibold text-[#15803D] hover:underline"
            >
              Comparar planos completos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Horizontal Matchday Cards */}
      <section className="py-20 sm:py-24 bg-[#FAFAF7]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Escalação Rápida"
            title="Do contato ao apito inicial em 3 passos"
            description="Ativação descomplicada em Smart TV, TV Box, Fire Stick ou celular com acompanhamento passo a passo."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {MATCHDAY_STEPS.map((step) => (
              <article
                key={step.n}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-[#CA8A04]/60 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#EAB308] font-display text-xl font-extrabold text-[#0B2545] shadow-xs">
                    {step.n}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0B2545]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B2545] hover:text-[#15803D] transition-colors"
            >
              Ver guia completo de instalação por dispositivo
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Deep Royal Navy & Gold CTA Section */}
      <section className="py-12 sm:py-16 bg-[#FAFAF7]">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B2545] px-7 py-12 sm:px-14 sm:py-16 text-white shadow-[0_24px_60px_-20px_rgba(11,37,69,0.55)] border border-[#EAB308]/35">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#15803D]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#EAB308]/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FACC15]">
                <Zap className="size-3.5" aria-hidden="true" />
                Teste em Dia de Jogo Sem Compromisso
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Valide o sinal 4K na sua TV antes da próxima rodada
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Peça seu teste grátis pelo WhatsApp agora mesmo e comprove a estabilidade dos servidores H265, o atraso
                reduzido no lance do gol e o atendimento humano da equipe IPTV Brasileirão.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
                  variant="gold"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Blog Preview */}
      <section className="py-16 sm:py-20 bg-[#FAFAF7]">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Revista & Tutoriais"
              title="Guias práticos para o dia de jogo"
              description="Dicas técnicas para reduzir o delay do gol, escolher o melhor aparelho e tirar 100% da sua grade esportiva."
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#15803D] hover:text-[#0B2545] transition-colors shrink-0"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#15803D]/40 hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0B2545]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0B2545] group-hover:text-[#15803D] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">{post.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Clock className="size-3.5 text-[#CA8A04]" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Light-mode FAQ */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Tira-Dúvidas"
            title="Perguntas frequentes sobre o IPTV Brasileirão"
            description="Respostas diretas sobre cobertura das rodadas, qualidade 4K, aparelhos compatíveis e ativação."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-slate-600">
              Quer conferir mais respostas técnicas?{" "}
              <Link to="/faq" className="font-semibold text-[#15803D] hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#0B2545] hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
