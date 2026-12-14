import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-[0_6px_24px_-12px_rgba(11,37,69,0.14)]",
      )}
    >
      <div
        className="h-1 w-full bg-gradient-to-r from-[#15803D] via-[#EAB308] to-[#0B2545]"
        aria-hidden="true"
      />
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold text-[#0B2545] sm:text-xl"
          aria-label="IPTV Brasileirão — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logotipo IPTV Brasileirão BR"
            title="IPTV Brasileirão"
            width={38}
            height={38}
            decoding="async"
            className="size-9 rounded-xl shadow-xs /25 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="flex flex-col leading-none">
            <span className="tracking-tight text-[#0B2545]">
              IPTV <span className="text-[#15803D]">Brasileirão</span>
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A16207]">
              Temporada 4K ao Vivo
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0B2545]"
              activeProps={{
                className: "bg-[#15803D]/10 text-[#15803D] font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Brasileirão"
            label="Assinar Agora"
            variant="navy"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B2545] hover:bg-slate-100"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B2545]"
                activeProps={{ className: "bg-[#15803D]/10 text-[#15803D] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Brasileirão"
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Brasileirão"
                label="Assinar Agora"
                variant="navy"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
