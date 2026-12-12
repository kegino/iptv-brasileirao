import { Check, Trophy } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  subtitle: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ canais ao vivo nacionais e internacionais",
  "Brasileirão Série A, Série B, Copa do Brasil e Esportes",
  "Filmes e séries atualizados toda semana",
  "Qualidade 4K, Full HD, HD e SD em 60fps",
  "Desenhos, programação infantil e Adulto (+18)",
  "Conteúdos dublados e legendados",
  "Servidores H265 antitravamento no Brasil",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano diário no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso",
    subtitle: "Ideal para testar a rodada",
    keyword: "Plano Mensal IPTV Brasileirão",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 meses de acesso",
    subtitle: "R$30/mês • Economia de R$15",
    keyword: "Plano Trimestral IPTV Brasileirão",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso",
    subtitle: "Um turno inteiro garantido",
    keyword: "Plano Semestral IPTV Brasileirão",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "12 meses de acesso",
    subtitle: "Menos de R$24/mês • Melhor valor",
    keyword: "Plano Anual IPTV Brasileirão",
    featured: true,
    badge: "Temporada Completa — 12 Meses",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1",
        isFeatured
          ? "bg-[#0B2545] text-white border-2 border-[#EAB308]/75 shadow-[0_24px_54px_-18px_rgba(11,37,69,0.55)]"
          : "bg-white text-[#0B2545] border border-slate-200 shadow-[0_8px_28px_-14px_rgba(11,37,69,0.12)] hover:border-[#15803D]/50 hover:shadow-[0_14px_34px_-14px_rgba(21,128,61,0.18)]",
      )}
    >
      {!isFeatured && (
        <div
          className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-gradient-to-r from-[#15803D] to-[#EAB308]"
          aria-hidden="true"
        />
      )}

      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EAB308] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#0B2545] shadow-md">
          <Trophy className="size-3.5 shrink-0" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className={cn("text-center pb-5 border-b", isFeatured ? "border-white/15 pt-2" : "border-slate-100")}>
        <h3 className={cn("font-display text-2xl font-bold", isFeatured ? "text-white" : "text-[#0B2545]")}>
          {plan.name}
        </h3>
        <p className={cn("mt-1 text-xs font-semibold uppercase tracking-wider", isFeatured ? "text-[#FACC15]" : "text-[#15803D]")}>
          {plan.subtitle}
        </p>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className={cn("font-display text-5xl font-extrabold tracking-tight", isFeatured ? "text-white" : "text-[#0B2545]")}>
            {plan.price}
          </span>
        </div>
        <p className={cn("mt-1.5 text-sm font-medium", isFeatured ? "text-slate-200" : "text-slate-600")}>
          {plan.period}
        </p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                isFeatured ? "text-[#FACC15]" : "text-[#15803D]",
              )}
              aria-hidden="true"
            />
            <span className={cn("leading-snug", isFeatured ? "text-slate-100" : "text-slate-700")}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={isFeatured ? "gold" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} IPTV Brasileirão`}
          label="Fazer Teste Grátis"
          variant={isFeatured ? "ghost-light" : "ghost"}
          size="sm"
        />
      </div>
    </article>
  );
}
