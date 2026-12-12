import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV Brasileirão";
const DESCRIPTION =
  "Política de Privacidade do IPTV Brasileirão: saiba como tratamos e protegemos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24 bg-[#FAFAF7]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-xs">
          <h1 className="font-display text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500">Última atualização: 12 de maio de 2026</p>

          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                1. Informações que coletamos
              </h2>
              <p className="mt-2">
                Coletamos apenas os dados estritamente necessários para prestar e suportar o acesso ao IPTV Brasileirão:
                nome informado no atendimento, número de WhatsApp, e-mail (quando fornecido) e comprovante ou status de
                confirmação do pagamento processado pelo gateway externo. Não armazenamos dados de cartão de crédito em
                nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                2. Uso das informações
              </h2>
              <p className="mt-2">
                Utilizamos suas informações exclusivamente para ativação das credenciais, renovação solicitada por você,
                suporte técnico e comunicações operacionais relacionadas ao serviço IPTV Brasileirão. Nunca vendemos nem
                compartilhamos sua base de contato com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Empregamos cookies técnicos necessários ao funcionamento do site e métricas agregadas de navegação para
                melhorar o desempenho das páginas e a relevância dos nossos guias editoriais.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                4. Seus direitos conforme a LGPD
              </h2>
              <p className="mt-2">
                De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a confirmação,
                correção, portabilidade ou exclusão dos seus dados pessoais a qualquer momento através do nosso canal
                oficial no WhatsApp.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0B2545] sm:text-2xl">
                5. Contato do encarregado
              </h2>
              <p className="mt-2">
                Em caso de dúvidas sobre esta Política de Privacidade, fale diretamente com nossa equipe pelo WhatsApp{" "}
                <strong className="text-[#0B2545]">{WHATSAPP_DISPLAY}</strong>.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
