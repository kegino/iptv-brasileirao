import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Brasileirão";
const DESCRIPTION =
  "Termos de Uso do IPTV Brasileirão: regras de contratação, ativação, renovação, uso individual das credenciais e atendimento técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-xs">
          <h1 className="font-display text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500">Última atualização: 12 de maio de 2026</p>

          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">1. Aceitação</h2>
              <p className="mt-2">
                Ao contratar qualquer plano ou solicitar teste grátis no IPTV Brasileirão, você declara ter lido e
                concordado com estes Termos de Uso e com a nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                2. Descrição do serviço
              </h2>
              <p className="mt-2">
                O serviço consiste no fornecimento de credenciais e listas de acesso (M3U/Xtream Codes/HLS/MPEGTS/RTMP)
                para streaming de canais e conteúdos sob demanda durante o período contratado (Mensal, Trimestral,
                Semestral ou Anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                3. Uso individual das credenciais
              </h2>
              <p className="mt-2">
                Cada acesso padrão é pessoal, intransferível e destinado a uma reprodução simultânea, salvo contratação
                de pontos adicionais. O compartilhamento indevido de credenciais pode gerar suspensão preventiva da
                conexão.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                4. Pagamento e renovação voluntária
              </h2>
              <p className="mt-2">
                A ativação ocorre após a confirmação do pagamento no gateway oficial. Não praticamos cobrança automática
                nem fidelidade contratual: ao término do ciclo, você decide livremente se deseja renovar pelo WhatsApp.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                5. Requisitos técnicos e suporte
              </h2>
              <p className="mt-2">
                A qualidade final depende também da conexão de internet e do dispositivo utilizado pelo cliente. Nosso
                atendimento humano no WhatsApp presta suporte diário para instalação e otimização do aplicativo.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                6. Atualizações destes termos
              </h2>
              <p className="mt-2">
                Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias operacionais, entrando
                em vigor imediatamente após sua publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
