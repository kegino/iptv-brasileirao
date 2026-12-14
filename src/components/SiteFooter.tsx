import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-[#0B2545] text-slate-200">
      <div
        className="h-1.5 w-full bg-gradient-to-r from-[#15803D] via-[#EAB308] to-[#15803D]"
        aria-hidden="true"
      />
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 font-display text-xl font-bold text-white">
            <img
              src="/logo.webp"
              alt="Logotipo IPTV Brasileirão"
              title="IPTV Brasileirão"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10 rounded-xl /40 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <div>
              <span className="block leading-none text-white">IPTV Brasileirão</span>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FACC15]">
                Futebol Brasileiro & 35.000+ Canais em 4K
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
            Cobertura completa das 38 rodadas da Série A, Série B, Copa do Brasil e Libertadores, além de filmes, séries
            e canais ao vivo com rotas brasileiras H265 e atendimento humano diário no WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <WhatsAppButton
              keyword="IPTV Brasileirão"
              label="Atendimento no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
            <span className="text-xs font-medium text-slate-300">{WHATSAPP_DISPLAY}</span>
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold tracking-wider text-[#FACC15] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li><Link to="/planos" className="hover:text-white transition-colors">Planos IPTV Brasileirão</Link></li>
            <li><Link to="/beneficios" className="hover:text-white transition-colors">Benefícios em Dia de Jogo</Link></li>
            <li><Link to="/como-funciona" className="hover:text-white transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-white transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog Esportivo & Guias</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold tracking-wider text-[#FACC15] uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li><Link to="/contato" className="hover:text-white transition-colors">Contato & Suporte</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-white transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>© {year} IPTV Brasileirão. Todos os direitos reservados.</p>
          <p>Qualidade 4K • H265 • M3U • HLS • MPEGTS • RTMP</p>
        </div>
      </div>
    </footer>
  );
}
