import { Star, Trophy, Radio, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#FAFAF7] magazine-grid-bg pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#15803D]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#EAB308]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CA8A04]/45 bg-[#FEFCE8] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#854D0E] shadow-xs">
              <Trophy className="size-3.5 text-[#CA8A04]" aria-hidden="true" />
              Série A, Série B e Copa do Brasil em 4K
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0B2545] sm:text-5xl xl:text-[3.5rem]">
              IPTV Brasileirão:{" "}
              <span className="text-[#15803D]">cada rodada ao vivo em 4K</span> sem travar no lance do gol
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Assista às 38 rodadas do Campeonato Brasileiro, Série B, Copa do Brasil, Libertadores e mais de{" "}
              <strong className="font-semibold text-[#0B2545]">35.000 canais, filmes e séries</strong> em uma única grade
              com sinal H265 de baixa latência. Ativação em minutos e planos a partir de{" "}
              <strong className="font-semibold text-[#15803D]">R$35</strong>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Brasileirão"
                label="Fazer Teste Grátis"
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

            {/* Prova Social Editorial */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
              <div>
                <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-[#EAB308] text-[#CA8A04]" aria-hidden="true" />
                  ))}
                  <span className="ml-1.5 font-display text-sm font-bold text-[#0B2545]">4,9/5</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                  Mais de <strong className="text-[#0B2545]">10.600 apaixonados por futebol</strong> conectados
                </p>
              </div>

              <div className="hidden h-9 w-px bg-slate-200 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
                <ShieldCheck className="size-4 text-[#15803D]" aria-hidden="true" />
                <span>Sem fidelidade • Suporte diário</span>
              </div>
            </div>
          </div>

          {/* Coluna Visual Matchday Direita */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border-2 border-white bg-[#0B2545] shadow-[0_24px_60px_-20px_rgba(11,37,69,0.32)] ring-1 ring-slate-200">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={heroBg}
                    alt="IPTV Brasileirão — transmissão ao vivo do futebol brasileiro em 4K na Smart TV em dia de jogo"
                    title="IPTV Brasileirão em 4K sem travamentos"
                    width={1920}
                    height={1080}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Card Flutuante Navy & Gold Matchday */}
              <div className="relative -mt-8 mx-4 sm:mx-6 rounded-2xl border border-[#EAB308]/50 bg-[#0B2545] p-4 sm:p-5 text-white shadow-[0_18px_40px_-14px_rgba(11,37,69,0.55)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#15803D] text-white">
                      <Radio className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-[#4ADE80] animate-pulse" aria-hidden="true" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FACC15]">
                          Dia de Jogo • Cobertura Nacional
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                        38 Rodadas ao Vivo • Sinal Antitravamento 60fps
                      </p>
                    </div>
                  </div>
                  <span className="rounded-lg border border-[#FACC15]/40 bg-[#FACC15]/15 px-3 py-1 font-display text-xs font-bold text-[#FACC15]">
                    4K • H265
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
